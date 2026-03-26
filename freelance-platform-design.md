# 🚀 Freelance Platform Web3 - Architecture & Code Structure

## 1️⃣ KIẾN TRÚC TỔNG QUAN

```
├── Backend (NestJS)
│   ├── auth/
│   ├── users/ (Client + Freelancer profiles)
│   ├── kyc/
│   ├── jobs/
│   ├── orders/
│   ├── payments/ (Crypto integration)
│   ├── disputes/
│   ├── ratings/
│   └── admin/
│
├── Smart Contracts (Solidity)
│   ├── Escrow.sol (quản lý tiền)
│   ├── DisputeResolver.sol
│   └── PlatformFee.sol
│
└── Frontend (React + Web3)
    ├── auth
    ├── job marketplace
    ├── order management
    ├── dispute center
    └── wallet integration
```

---

## 2️⃣ DATABASE SCHEMA (Prisma)

```prisma
// ==================== USER ====================
model User {
  id              String    @id @default(cuid())
  walletAddress   String    @unique
  email           String?   @unique
  name            String?
  
  // Roles: cùng 1 account có thể vừa Client vừa Freelancer
  isClient        Boolean   @default(true)
  isFreelancer    Boolean   @default(false)
  
  // KYC
  kycStatus       KYCStatus @default(PENDING) // PENDING, APPROVED, REJECTED
  kycDocument     String?   // IPFS hash
  
  // Profile
  avatar          String?
  bio             String?
  skills          String[]
  
  // Stats
  clientRating    Float     @default(0)
  freelancerRating Float    @default(0)
  totalJobs       Int       @default(0)
  
  // Relations
  createdJobs     Job[]     @relation("ClientJobs")
  appliedJobs     Order[]   @relation("FreelancerOrders")
  ratingAsClient  Rating[]  @relation("ClientRatings")
  ratingAsFreelancer Rating[] @relation("FreelancerRatings")
  disputes        Dispute[] @relation("DisputeInitiator")
  
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt
}

enum KYCStatus {
  PENDING
  APPROVED
  REJECTED
  EXPIRED
}

// ==================== JOB ====================
model Job {
  id              String    @id @default(cuid())
  clientId        String
  client          User      @relation("ClientJobs", fields: [clientId], references: [id], onDelete: Cascade)
  
  title           String
  description     String
  category        String
  budget          Float     // USD or crypto amount
  currency        String    @default("USDC") // USDC, USDT, ETH
  
  // Fiverr-like tiers
  tier            JobTier   @default(STANDARD) // STANDARD, PREMIUM, DELUXE
  estimatedTime   String    // "1-3 days", "1-7 days"
  
  status          JobStatus @default(OPEN) // OPEN, ASSIGNED, IN_PROGRESS, COMPLETED, CANCELLED
  
  // Relations
  orders          Order[]
  
  createdAt       DateTime  @default(now())
  expiresAt       DateTime? // auto-close nếu không có bid
}

enum JobStatus {
  OPEN
  ASSIGNED
  IN_PROGRESS
  COMPLETED
  CANCELLED
  DISPUTED
}

enum JobTier {
  STANDARD
  PREMIUM
  DELUXE
}

// ==================== ORDER (Payment + Job Execution) ====================
model Order {
  id              String    @id @default(cuid())
  jobId           String
  job             Job       @relation(fields: [jobId], references: [id], onDelete: Cascade)
  
  freelancerId    String
  freelancer      User      @relation("FreelancerOrders", fields: [freelancerId], references: [id], onDelete: Cascade)
  
  // Pricing & Fees
  jobPrice        Float
  platformFee     Float     // 5% for Client, calculated
  freelancerFee   Float     // 20% charged to freelancer
  finalAmountToFreelancer Float // jobPrice - freelancerFee
  
  // Smart Contract
  escrowAddress   String?   // Smart contract address
  escrowTxHash    String?   // Transaction hash
  
  status          OrderStatus @default(PENDING_PAYMENT)
  paymentMethod   String    @default("crypto") // crypto, card
  
  // Execution
  startDate       DateTime?
  completionDate  DateTime?
  
  // Client approval
  clientApproved  Boolean   @default(false)
  approvalDate    DateTime?
  
  // Dispute
  hasDispute      Boolean   @default(false)
  dispute         Dispute?
  
  // Relations
  messages        Message[]
  revisions       Revision[]
  ratings         Rating[]
  
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt
}

enum OrderStatus {
  PENDING_PAYMENT     // Chờ client thanh toán
  PAYMENT_CONFIRMED   // Tiền lock trong escrow
  IN_PROGRESS         // Freelancer đang làm
  SUBMITTED           // Freelancer submit kết quả
  REVISION_REQUESTED  // Client yêu cầu chỉnh sửa
  COMPLETED           // Client confirm, tiền release
  CANCELLED           // Hủy, hoàn tiền
  DISPUTED            // Đang tranh chấp
}

// ==================== PAYMENT (Escrow) ====================
model Payment {
  id              String    @id @default(cuid())
  orderId         String    @unique
  
  amount          Float
  currency        String
  
  // Blockchain
  txHash          String?   @unique
  blockNumber     Int?
  
  // Status
  status          PaymentStatus @default(PENDING)
  
  // Escrow state
  escrowBalance   Float     @default(0)
  releasedAmount  Float     @default(0)
  refundedAmount  Float     @default(0)
  
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt
}

enum PaymentStatus {
  PENDING
  CONFIRMED
  LOCKED_IN_ESCROW
  RELEASED
  REFUNDED
  FAILED
}

// ==================== RATING (2-way) ====================
model Rating {
  id              String    @id @default(cuid())
  orderId         String
  order           Order     @relation(fields: [orderId], references: [id], onDelete: Cascade)
  
  // 2-way rating
  fromUserId      String
  fromUser        User      @relation("ClientRatings", fields: [fromUserId], references: [id], onDelete: Cascade)
  
  toUserId        String
  toUser          User      @relation("FreelancerRatings", fields: [toUserId], references: [id], onDelete: Cascade)
  
  // Rating
  score           Int       // 1-5 stars
  feedback        String?
  
  // Onchain: OPTIONAL - store rating hash onchain
  onchainHash     String?
  
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt
}

// ==================== DISPUTE ====================
model Dispute {
  id              String    @id @default(cuid())
  orderId         String    @unique
  order           Order     @relation(fields: [orderId], references: [id], onDelete: Cascade)
  
  initiatedBy     String
  initiator       User      @relation("DisputeInitiator", fields: [initiatedBy], references: [id])
  
  reason          String    // QUALITY_ISSUE, NON_DELIVERY, etc.
  description     String
  
  status          DisputeStatus @default(OPEN) // OPEN, RESOLVED, ADMIN_REVIEW
  
  // Resolution
  decision        String?   // "REFUND_CLIENT" | "RELEASE_FREELANCER" | "SPLIT"
  resolvedAt      DateTime?
  resolvedBy      String?   // Admin ID
  
  // Timeline
  autoResolvesAt  DateTime  // Auto-complete after 7 days if no response
  
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt
}

enum DisputeStatus {
  OPEN
  UNDER_REVIEW
  RESOLVED
  APPEALED
  CLOSED
}

// ==================== MESSAGE (Order chat) ====================
model Message {
  id              String    @id @default(cuid())
  orderId         String
  order           Order     @relation(fields: [orderId], references: [id], onDelete: Cascade)
  
  senderId        String
  content         String
  
  createdAt       DateTime  @default(now())
}

// ==================== REVISION ====================
model Revision {
  id              String    @id @default(cuid())
  orderId         String
  order           Order     @relation(fields: [orderId], references: [id], onDelete: Cascade)
  
  reason          String
  requestedAt     DateTime  @default(now())
  completedAt     DateTime?
  
  createdAt       DateTime  @default(now())
}

// ==================== KYC ====================
model KYC {
  id              String    @id @default(cuid())
  userId          String    @unique
  
  status          KYCStatus
  documentType    String    // PASSPORT, DRIVER_LICENSE, ID_CARD
  documentHash    String    // IPFS hash
  
  // Verification
  verifiedAt      DateTime?
  verifiedBy      String?   // Admin ID
  rejectionReason String?
  
  expiresAt       DateTime?
  
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt
}
```

---

## 3️⃣ SMART CONTRACT FLOW (Solidity)

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

/**
 * ✅ Escrow Smart Contract
 * - Client thanh toán => tiền lock
 * - Client approve => release cho Freelancer
 * - Dispute => Admin decide
 */
contract FreelanceEscrow is ReentrancyGuard {
    IERC20 public token; // USDC, USDT
    address public platformOwner;
    
    uint256 public platformFeeBps = 500; // 5% = 500 bps
    uint256 public freelancerFeeBps = 2000; // 20% = 2000 bps
    
    struct Order {
        address client;
        address freelancer;
        uint256 amount;
        uint256 deadline;
        bool isCompleted;
        bool isRefunded;
    }
    
    mapping(bytes32 => Order) public orders;
    mapping(bytes32 => uint256) public escrowBalance;
    
    event OrderCreated(bytes32 orderId, address client, address freelancer, uint256 amount);
    event PaymentLocked(bytes32 orderId, uint256 amount);
    event PaymentReleased(bytes32 orderId, uint256 freelancerAmount, uint256 platformFee);
    event PaymentRefunded(bytes32 orderId, uint256 amount);
    
    constructor(address _token, address _platformOwner) {
        token = IERC20(_token);
        platformOwner = _platformOwner;
    }
    
    /**
     * ✅ Client lock tiền vào escrow
     */
    function lockPayment(
        bytes32 orderId,
        address freelancer,
        uint256 amount
    ) external nonReentrant {
        require(amount > 0, "Amount must be > 0");
        require(
            token.transferFrom(msg.sender, address(this), amount),
            "Transfer failed"
        );
        
        orders[orderId] = Order({
            client: msg.sender,
            freelancer: freelancer,
            amount: amount,
            deadline: block.timestamp + 30 days,
            isCompleted: false,
            isRefunded: false
        });
        
        escrowBalance[orderId] = amount;
        
        emit PaymentLocked(orderId, amount);
    }
    
    /**
     * ✅ Client xác nhận → release tiền cho Freelancer
     */
    function releasePayment(bytes32 orderId) external nonReentrant {
        Order storage order = orders[orderId];
        require(msg.sender == order.client, "Only client can approve");
        require(!order.isCompleted, "Already completed");
        require(escrowBalance[orderId] > 0, "No balance");
        
        uint256 fullAmount = order.amount;
        uint256 platformFee = (fullAmount * platformFeeBps) / 10000;
        uint256 freelancerAmount = fullAmount - platformFee;
        
        order.isCompleted = true;
        escrowBalance[orderId] = 0;
        
        // Transfer to freelancer
        require(
            token.transfer(order.freelancer, freelancerAmount),
            "Freelancer payment failed"
        );
        
        // Transfer platform fee to owner
        require(
            token.transfer(platformOwner, platformFee),
            "Platform fee transfer failed"
        );
        
        emit PaymentReleased(orderId, freelancerAmount, platformFee);
    }
    
    /**
     * ✅ Client hủy hoặc Auto-refund sau deadline
     */
    function refundPayment(bytes32 orderId) external nonReentrant {
        Order storage order = orders[orderId];
        require(!order.isCompleted && !order.isRefunded, "Cannot refund");
        require(
            msg.sender == order.client || 
            (msg.sender == platformOwner && block.timestamp > order.deadline),
            "Not authorized"
        );
        
        uint256 refundAmount = escrowBalance[orderId];
        require(refundAmount > 0, "No balance to refund");
        
        order.isRefunded = true;
        escrowBalance[orderId] = 0;
        
        require(
            token.transfer(order.client, refundAmount),
            "Refund failed"
        );
        
        emit PaymentRefunded(orderId, refundAmount);
    }
    
    /**
     * ✅ Admin resolve dispute
     */
    function resolveDispute(
        bytes32 orderId,
        uint256 percentToFreelancer // 0-100
    ) external nonReentrant {
        require(msg.sender == platformOwner, "Only admin");
        Order storage order = orders[orderId];
        require(!order.isCompleted && !order.isRefunded, "Already resolved");
        
        uint256 fullAmount = order.amount;
        uint256 freelancerAmount = (fullAmount * percentToFreelancer) / 100;
        uint256 refundAmount = fullAmount - freelancerAmount;
        
        order.isCompleted = true;
        escrowBalance[orderId] = 0;
        
        // Send to freelancer
        if (freelancerAmount > 0) {
            require(
                token.transfer(order.freelancer, freelancerAmount),
                "Freelancer payment failed"
            );
        }
        
        // Refund to client
        if (refundAmount > 0) {
            require(
                token.transfer(order.client, refundAmount),
                "Refund failed"
            );
        }
    }
    
    function getEscrowBalance(bytes32 orderId) external view returns (uint256) {
        return escrowBalance[orderId];
    }
}
```

---

## 4️⃣ BACKEND API STRUCTURE

```typescript
// ==================== ORDERS CONTROLLER ====================

@Controller('orders')
export class OrdersController {
  
  @Post('create')
  @UseGuards(AuthGuard)
  async createOrder(
    @Body() dto: CreateOrderDto,
    @CurrentUser() user: User,
  ) {
    // Client tạo order sau khi chọn freelancer
    // Returns: order with escrow address
  }

  @Post(':orderId/payment')
  @UseGuards(AuthGuard)
  async initiatePayment(
    @Param('orderId') orderId: string,
    @Body() dto: PaymentDto,
  ) {
    // Client lock tiền vào escrow
    // Call smart contract: lockPayment()
    // Save transaction hash
  }

  @Post(':orderId/approve')
  @UseGuards(AuthGuard)
  async approveOrder(
    @Param('orderId') orderId: string,
    @CurrentUser() user: User,
  ) {
    // Client xác nhận công việc xong
    // Call smart contract: releasePayment()
  }

  @Post(':orderId/request-revision')
  @UseGuards(AuthGuard)
  async requestRevision(
    @Param('orderId') orderId: string,
    @Body() dto: RevisionDto,
  ) {
    // Client yêu cầu chỉnh sửa
    // Create Revision record
  }

  @Post(':orderId/cancel')
  @UseGuards(AuthGuard)
  async cancelOrder(
    @Param('orderId') orderId: string,
  ) {
    // Cancel + refund tiền
    // Call smart contract: refundPayment()
  }

  @Get(':orderId')
  async getOrder(@Param('orderId') orderId: string) {
    // Get order details + escrow status
  }
}

// ==================== DISPUTE CONTROLLER ====================

@Controller('disputes')
export class DisputesController {
  
  @Post(':orderId/create')
  @UseGuards(AuthGuard)
  async createDispute(
    @Param('orderId') orderId: string,
    @Body() dto: CreateDisputeDto,
    @CurrentUser() user: User,
  ) {
    // Create dispute
    // Set auto-resolve date (7 days)
  }

  @Post(':disputeId/resolve')
  @UseGuards(AdminGuard)
  async resolveDispute(
    @Param('disputeId') disputeId: string,
    @Body() dto: ResolveDisputeDto,
  ) {
    // Admin decide: REFUND_CLIENT | RELEASE_FREELANCER | SPLIT
    // Call smart contract: resolveDispute()
  }

  @Get(':orderId')
  async getDispute(@Param('orderId') orderId: string) {
    // Get dispute details
  }

  @Cron('0 */12 * * *') // Every 12 hours
  async autoResolveDisputes() {
    // Auto-resolve disputes nếu hết deadline + ko có response
    // Call smart contract để release tiền
  }
}

// ==================== RATINGS CONTROLLER ====================

@Controller('ratings')
export class RatingsController {
  
  @Post(':orderId/rate')
  @UseGuards(AuthGuard)
  async submitRating(
    @Param('orderId') orderId: string,
    @Body() dto: SubmitRatingDto,
    @CurrentUser() user: User,
  ) {
    // Submit 5-star rating + feedback
    // Save to database
    // OPTIONAL: Write rating hash onchain
    // Update user's average rating
  }

  @Get('user/:userId')
  async getUserRatings(@Param('userId') userId: string) {
    // Get all ratings for user
    // Calculate average score
  }
}

// ==================== KYC CONTROLLER ====================

@Controller('kyc')
export class KycController {
  
  @Post('submit')
  @UseGuards(AuthGuard)
  async submitKyc(
    @Body() dto: SubmitKycDto,
    @CurrentUser() user: User,
  ) {
    // Upload KYC document
    // Save to IPFS
    // Set status to PENDING
  }

  @Get('status')
  @UseGuards(AuthGuard)
  async getKycStatus(@CurrentUser() user: User) {
    // Get KYC status
  }

  @Post(':kycId/approve')
  @UseGuards(AdminGuard)
  async approveKyc(@Param('kycId') kycId: string) {
    // Admin approve KYC
    // Update user KYC status
  }
}

// ==================== JOBS CONTROLLER ====================

@Controller('jobs')
export class JobsController {
  
  @Post('create')
  @UseGuards(AuthGuard)
  async createJob(
    @Body() dto: CreateJobDto,
    @CurrentUser() user: User,
  ) {
    // Client create job listing
    // Set expiration date
  }

  @Get('search')
  async searchJobs(@Query() query: JobSearchDto) {
    // Search by category, budget, tier
  }

  @Get(':jobId')
  async getJob(@Param('jobId') jobId: string) {
    // Get job details + orders/bids
  }
}
```

---

## 5️⃣ PAYMENT & FEE CALCULATION

```typescript
/**
 * ✅ Fee Structure (giống Fiverr)
 * 
 * Fiverr:
 * - Freelancer: -20% commission
 * - Client: -5% service fee
 * 
 * Mình propose:
 * - Freelancer: -20% (để support tier-based discount)
 * - Client: -5% (standard, +1-2% cho payment method)
 */

interface OrderPricing {
  jobPrice: number; // Base price
  clientFee: number; // 5%
  freelancerFee: number; // 20%
  platformRevenue: number; // 5% + 20% = 25%
  finalFreelancerAmount: number; // jobPrice - freelancerFee
  totalClientPays: number; // jobPrice + clientFee
}

function calculatePricing(jobPrice: number, tier: JobTier): OrderPricing {
  // Dynamic fee by freelancer tier (OPTIONAL)
  const freelancerFeeRate = {
    'STANDARD': 0.20,    // 20%
    'PREMIUM': 0.15,     // 15% (discount)
    'DELUXE': 0.10,      // 10% (more discount)
  }[tier];

  const clientFeeRate = 0.05; // 5% (fixed)

  const freelancerFee = jobPrice * freelancerFeeRate;
  const clientFee = jobPrice * clientFeeRate;
  
  return {
    jobPrice,
    clientFee,
    freelancerFee,
    platformRevenue: clientFee + freelancerFee,
    finalFreelancerAmount: jobPrice - freelancerFee,
    totalClientPays: jobPrice + clientFee,
  };
}

// ==================== EXAMPLE ====================
// Job price: $100

// STANDARD tier:
// - Client pays: $100 + 5% = $105
// - Freelancer gets: $100 - 20% = $80
// - Platform: $5 + $20 = $25

// DELUXE tier:
// - Client pays: $100 + 5% = $105
// - Freelancer gets: $100 - 10% = $90
// - Platform: $5 + $10 = $15
```

---

## 6️⃣ KEY ANSWERS TO YOUR QUESTIONS

| Question | Answer |
|----------|--------|
| **KYC bắt buộc từ đầu?** | ❌ No, như Fiverr. Nhưng RECOMMEND KYC early. Bắt buộc khi: rút tiền, dispute xảy ra |
| **1 acc vừa Client vừa Freelancer?** | ✅ YES - `isClient` & `isFreelancer` boolean |
| **Rating onchain hay off-chain?** | 🎯 **Hybrid**: Off-chain chính (faster), Optional write onchain hash (gas cost) |
| **Dispute system like Fiverr?** | ✅ YES: auto-refund sau 7 days, có dispute fee, revision request |
| **2-side fees?** | ✅ YES: Client -5%, Freelancer -20%, Platform gets 25% total |
| **Dynamic fee by tier?** | ✅ YES: STANDARD 20%, PREMIUM 15%, DELUXE 10% |

---

## 7️⃣ SETUP STEPS

```bash
# 1. Setup
npm install @nestjs/common prisma ethers web3.js

# 2. Database
npx prisma migrate dev --name init

# 3. Smart Contracts
# Deploy Escrow.sol to testnet (Sepolia, Mumbai)

# 4. Environment
RANDOM_ORG_API_KEY=xxxxx
BLOCKCHAIN_RPC=https://sepolia.infura.io/...
ESCROW_CONTRACT_ADDRESS=0x...
PLATFORM_OWNER_ADDRESS=0x...

# 5. Run
npm start
```

---

## 8️⃣ NEXT STEPS

1. ✅ Confirm fee structure & tier pricing
2. ✅ Design Rating: onchain hay off-chain?
3. ✅ KYC requirement details
4. ✅ Implement Order workflow
5. ✅ Deploy + test smart contract
6. ✅ Integrate Stripe/Crypto payment gateway
