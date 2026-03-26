import React from 'react'
import '../../styles/pages/portfolio.css'

function PortfolioDetail({ user, portfolio, projects }) {
  const totalInvested = portfolio.reduce((sum, p) => sum + p.investmentAmount, 0)
  const totalCurrentValue = portfolio.reduce((sum, p) => sum + p.currentValue, 0)
  const totalGain = totalCurrentValue - totalInvested

  return (
    <div className="portfolio-detail">
      <h1>💼 Chi Tiết Danh Mục</h1>

      {/* Summary Stats */}
      <div className="summary-cards">
        <div className="summary-card">
          <h4>Tổng Đầu Tư</h4>
          <p className="big-value">₫ {(totalInvested / 1e9).toFixed(2)}B</p>
        </div>
        <div className="summary-card">
          <h4>Giá Trị Hiện Tại</h4>
          <p className="big-value">₫ {(totalCurrentValue / 1e9).toFixed(2)}B</p>
        </div>
        <div className="summary-card gain">
          <h4>Lợi Nhuận</h4>
          <p className="big-value">+₫ {(totalGain / 1e9).toFixed(2)}B</p>
          <p className="small-value">+{((totalGain / totalInvested) * 100).toFixed(2)}%</p>
        </div>
      </div>

      {/* Detailed Table */}
      <div className="table-section">
        <table className="portfolio-table">
          <thead>
            <tr>
              <th>Dự Án</th>
              <th>Ngày Đầu Tư</th>
              <th>Số Tiền Đầu Tư</th>
              <th>Giá Trị Hiện Tại</th>
              <th>Lợi Nhuận</th>
              <th>Lợi Suất</th>
              <th>Trạng Thái</th>
            </tr>
          </thead>
          <tbody>
            {portfolio.map(inv => (
              <tr key={inv.id}>
                <td className="project-col">{inv.projectName}</td>
                <td>{inv.investmentDate}</td>
                <td className="amount">₫ {(inv.investmentAmount / 1e9).toFixed(2)}B</td>
                <td className="amount">₫ {(inv.currentValue / 1e9).toFixed(2)}B</td>
                <td className={`amount ${inv.gain >= 0 ? 'positive' : 'negative'}`}>
                  {inv.gain >= 0 ? '+' : '-'}₫ {(Math.abs(inv.gain) / 1e9).toFixed(2)}B
                </td>
                <td className={inv.gainPercent >= 0 ? 'positive' : 'negative'}>
                  {inv.gainPercent >= 0 ? '+' : '-'}{Math.abs(inv.gainPercent).toFixed(2)}%
                </td>
                <td>
                  <span className={`status ${inv.status.toLowerCase()}`}>
                    {inv.status === 'ACTIVE' ? '✓ Hoạt Động' : 'Tạm Dừng'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Dividend Schedule */}
      <div className="dividend-section">
        <h2>📊 Lịch Cổ Tức</h2>
        <div className="dividend-cards">
          {portfolio.map(inv => (
            <div key={`div-${inv.id}`} className="dividend-card">
              <h4>{inv.projectName}</h4>
              <div className="dividend-info">
                <div className="info-row">
                  <span className="label">Cổ Tức Sắp Tới:</span>
                  <span className="value">₫ {(inv.dividendAmount / 1e9).toFixed(2)}B</span>
                </div>
                <div className="info-row">
                  <span className="label">Ngày Nhận:</span>
                  <span className="value">{inv.nextDividend}</span>
                </div>
                <div className="info-row">
                  <span className="label">Tổng KỲ Vọng:</span>
                  <span className="value">₫ {(inv.expectedReturn / 1e9).toFixed(2)}B</span>
                </div>
              </div>
              <button className="btn-claim">Yêu Cầu Nhận Cổ Tức</button>
            </div>
          ))}
        </div>
      </div>

      {/* KYC & Documents */}
      <div className="documents-section">
        <h2>📄 Tài Liệu & Hợp Đồng</h2>
        <div className="document-list">
          {portfolio.map(inv => (
            <div key={`doc-${inv.id}`} className="document-item">
              <div className="doc-icon">📄</div>
              <div className="doc-info">
                <h4>Hợp Đồng Đầu Tư - {inv.projectName}</h4>
                <p>Ngày ký: {inv.investmentDate}</p>
              </div>
              <button className="btn-download">Tải Xuống</button>
            </div>
          ))}
        </div>
      </div>

      {/* Wallet Info */}
      <div className="wallet-section">
        <h2>🔗 Thông Tin Ví Blockchain</h2>
        <div className="wallet-card">
          <div className="wallet-info">
            <label>Địa Chỉ Ví:</label>
            <p className="wallet-address">{user.wallet}</p>
            <button className="btn-copy">📋 Copy</button>
          </div>
          <div className="wallet-status">
            <label>Trạng Thái KYC:</label>
            <p className="status-approved">✓ {user.kycStatus === 'APPROVED' ? 'Đã Xác Thực' : 'Chờ Xác Thực'}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PortfolioDetail
