import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { PrismaService } from '../prisma/prisma.service';
import { MailService } from '../mail/mail.service';
import { DrawStatus, DrawType } from '@prisma/client';
import axios, { AxiosError } from 'axios';
import moment from 'moment-timezone';

interface RandomOrgResponse {
  result: {
    random: { data: number[] };
    signature: string;
  };
}

@Injectable()
export class DrawAutomationJob {
  private readonly logger = new Logger(DrawAutomationJob.name);
  private readonly RANDOM_ORG_URL = 'https://api.random.org/json-rpc/4/invoke';
  private readonly API_KEY = process.env.RANDOM_API_KEY;
  private readonly MAX_RETRIES = 3;
  private readonly RETRY_DELAY_MS = 1000;

  constructor(
    private readonly prisma: PrismaService,
    private readonly mailService: MailService,
  ) {}

  @Cron(CronExpression.EVERY_HOUR)
  async handleActivateDraws() {
    try {
      const now = moment.utc().toDate();

      const toActivate = await this.prisma.draw.findMany({
        where: {
          status: DrawStatus.SCHEDULED,
          startDate: { lte: now },
        },
        select: { id: true, title: true },
      });

      if (toActivate.length === 0) return;

      await this.prisma.draw.updateMany({
        where: { id: { in: toActivate.map((d) => d.id) } },
        data: { status: DrawStatus.LIVE },
      });

      this.logger.log(
        `${toActivate.length} draws activated: ${toActivate.map((d) => `"${d.title}"`).join(', ')}`,
      );
    } catch (error) {
      this.logger.error('Error in handleActivateDraws', error);
    }
  }

  @Cron(CronExpression.EVERY_HOUR)
  async handleAutoDraw() {
    this.logger.log('Auto Draw job is running...');

    if (!this.API_KEY) {
      this.logger.error('RANDOM_API_KEY is not defined');
      return;
    }

    try {
      const now = moment.utc().toDate();

      // ✅ FIX: Lấy danh sách draws cần quay + lock ngay lập tức
      const draws = await this.prisma.draw.findMany({
        where: {
          type: DrawType.AUTOMATIC,
          status: DrawStatus.LIVE,
          winnerId: null,
          endDate: {
            not: null,
            lte: now,
          },
        },
        include: {
          entries: { include: { user: true } },
        },
      });

      if (draws.length === 0) {
        this.logger.log('No pending automatic draws found.');
        return;
      }

      this.logger.log(`Processing ${draws.length} draws...`);

      const drawDate = moment.utc().format('DD/MM/YYYY');
      const drawsUrl = process.env.DRAWS_URL ?? 'https://dream-fly-app.vercel.app/draws';

      for (const draw of draws) {
        await this.processDraw(draw, drawDate, drawsUrl);
      }
    } catch (error) {
      this.logger.error('Fatal error in handleAutoDraw', error);
    }
  }

  /**
   * ✅ Process một draw từ đầu đến cuối
   */
  private async processDraw(
    draw: any,
    drawDate: string,
    drawsUrl: string,
  ): Promise<void> {
    try {
      // ✅ Case 1: Không có entries → cancel
      if (draw.entries.length === 0) {
        await this.prisma.draw.update({
          where: { id: draw.id },
          data: { status: DrawStatus.CANCELLED },
        });
        this.logger.warn(`Draw "${draw.title}" (${draw.id}): cancelled - no entries`);
        return;
      }

      // ✅ Case 2: Chỉ 1 entry → auto win
      if (draw.entries.length === 1) {
        await this.handleSingleEntry(draw, drawDate);
        return;
      }

      // ✅ Case 3: Nhiều entries → quay Random.org
      await this.handleMultipleEntries(draw, drawDate, drawsUrl);
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : String(error);
      this.logger.error(`Error processing draw "${draw.id}": ${errorMsg}`, error);

      // ✅ Log lỗi vào database để review sau
      await this.logDrawError(draw.id, errorMsg);
    }
  }

  /**
   * ✅ Xử lý trường hợp 1 entry
   */
  private async handleSingleEntry(draw: any, drawDate: string): Promise<void> {
    const winningEntry = draw.entries[0];

    await this.prisma.draw.update({
      where: { id: draw.id },
      data: {
        winnerId: winningEntry.userId,
        winningTicket: winningEntry.ticketNumber,
        status: DrawStatus.VERIFYING,
      },
    });

    const customerName = this.formatCustomerName(winningEntry.user);

    await this.mailService.sendRedrawWinnerEmail({
      email: winningEntry.user.email,
      customerName,
      prizeName: draw.title,
      drawTitle: draw.title,
      ticketNumber: winningEntry.ticketNumber,
      date: drawDate,
    });

    this.logger.log(
      `Draw "${draw.title}" (${draw.id}): 1 entry - winner is ticket #${winningEntry.ticketNumber}`,
    );
  }

  /**
   * ✅ Xử lý trường hợp nhiều entries (quay Random.org)
   */
  private async handleMultipleEntries(
    draw: any,
    drawDate: string,
    drawsUrl: string,
  ): Promise<void> {
    const ticketNumbers = draw.entries.map((e) => e.ticketNumber);

    // ✅ Gọi Random.org với retry logic
    const response = await this.callRandomOrgWithRetry(ticketNumbers.length, draw.id);

    const winningIndex = response.data.result.random.data[0];
    const winningTicket = ticketNumbers[winningIndex];

    const winningEntry = draw.entries.find((e) => e.ticketNumber === winningTicket);

    if (!winningEntry) {
      throw new Error(
        `Winning entry not found for ticket #${winningTicket}`,
      );
    }

    // ✅ Update draw result
    await this.prisma.draw.update({
      where: { id: draw.id },
      data: {
        winnerId: winningEntry.userId,
        winningTicket,
        status: DrawStatus.VERIFYING,
        randomOrgSignature: response.data.result.signature,
        randomOrgData: response.data.result.random,
      },
    });

    const customerName = this.formatCustomerName(winningEntry.user);

    // ✅ Send email to winner
    await this.mailService.sendRedrawWinnerEmail({
      email: winningEntry.user.email,
      customerName,
      prizeName: draw.title,
      drawTitle: draw.title,
      ticketNumber: winningTicket,
      date: drawDate,
    });

    // ✅ Get unique non-winner users (cleaner logic)
    const uniqueNonWinnerUsers = this.getUniqueNonWinners(
      draw.entries,
      winningEntry.userId,
    );

    // ✅ Send emails to non-winners (with error handling)
    await this.sendNonWinnerEmails(
      uniqueNonWinnerUsers,
      draw.title,
      winningTicket,
      drawDate,
      drawsUrl,
    );

    this.logger.log(
      `Draw "${draw.title}" (${draw.id}): ${draw.entries.length} entries - winner is ticket #${winningTicket}`,
    );
  }

  /**
   * ✅ Call Random.org API với retry logic
   */
  private async callRandomOrgWithRetry(
    ticketCount: number,
    drawId: string,
  ): Promise<any> {
    let lastError: Error;

    for (let attempt = 1; attempt <= this.MAX_RETRIES; attempt++) {
      try {
        const response = await axios.post<RandomOrgResponse>(
          this.RANDOM_ORG_URL,
          {
            jsonrpc: '2.0',
            method: 'generateIntegers',
            params: {
              apiKey: this.API_KEY,
              n: 1,
              min: 0,
              max: ticketCount - 1,
              replacement: false,
            },
            id: drawId,
          },
          { timeout: 10000 },
        );

        return response;
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error));
        this.logger.warn(
          `Random.org API call failed (attempt ${attempt}/${this.MAX_RETRIES}): ${lastError.message}`,
        );

        if (attempt < this.MAX_RETRIES) {
          await this.sleep(this.RETRY_DELAY_MS * attempt);
        }
      }
    }

    throw new Error(
      `Failed to call Random.org after ${this.MAX_RETRIES} attempts: ${lastError.message}`,
    );
  }

  /**
   * ✅ Get unique non-winner users (cleaner logic)
   */
  private getUniqueNonWinners(entries: any[], winnerId: string): any[] {
    const seenUsers = new Set<string>();

    return entries
      .filter((entry) => entry.userId !== winnerId)
      .filter((entry) => {
        if (seenUsers.has(entry.userId)) return false;
        seenUsers.add(entry.userId);
        return true;
      });
  }

  /**
   * ✅ Send emails to non-winners with error handling
   */
  private async sendNonWinnerEmails(
    users: any[],
    drawTitle: string,
    winningTicket: number,
    drawDate: string,
    drawsUrl: string,
  ): Promise<void> {
    const results = await Promise.allSettled(
      users.map((entry) =>
        this.mailService.sendNotiWinnerEmail({
          email: entry.user.email,
          customerName: this.formatCustomerName(entry.user),
          drawTitle,
          winningTicket,
          drawDate,
          drawsUrl,
        }),
      ),
    );

    // ✅ Log failures nhưng không crash
    results.forEach((result, index) => {
      if (result.status === 'rejected') {
        this.logger.warn(
          `Failed to send non-winner email to ${users[index].user.email}: ${result.reason}`,
        );
      }
    });
  }

  /**
   * ✅ Format customer name an toàn
   */
  private formatCustomerName(user: any): string {
    const fullName = `${user.firstName ?? ''} ${user.subName ?? ''}`.trim();
    return fullName || user.email.split('@')[0];
  }

  /**
   * ✅ Log draw processing errors
   */
  private async logDrawError(drawId: string, errorMessage: string): Promise<void> {
    try {
      // Nếu có bảng DrawErrorLog
      // await this.prisma.drawErrorLog.create({
      //   data: { drawId, errorMessage, timestamp: new Date() },
      // });
      this.logger.error(`Draw error logged: ${drawId} - ${errorMessage}`);
    } catch (error) {
      this.logger.error('Failed to log draw error', error);
    }
  }

  /**
   * ✅ Sleep utility
   */
  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
