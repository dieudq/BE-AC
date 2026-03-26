import React from 'react'
import '../../styles/pages/dashboard.css'

function Dashboard({ user, portfolio, projects }) {
  const totalInvested = portfolio.reduce((sum, p) => sum + p.investmentAmount, 0)
  const totalCurrentValue = portfolio.reduce((sum, p) => sum + p.currentValue, 0)
  const totalGain = totalCurrentValue - totalInvested
  const totalGainPercent = ((totalGain / totalInvested) * 100).toFixed(2)
  const nextDividends = portfolio.reduce((sum, p) => sum + p.dividendAmount, 0)

  return (
    <div className="dashboard">
      <h1>📊 Tổng Quan Danh Mục</h1>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Tổng Đầu Tư</div>
          <div className="stat-value">₫ {(totalInvested / 1e9).toFixed(2)}B</div>
          <div className="stat-small">{portfolio.length} dự án</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Giá Trị Hiện Tại</div>
          <div className="stat-value">₫ {(totalCurrentValue / 1e9).toFixed(2)}B</div>
          <div className="stat-small">{portfolio.length} dự án đang có</div>
        </div>

        <div className="stat-card gain">
          <div className="stat-label">Lợi Nhuận</div>
          <div className="stat-value">+₫ {(totalGain / 1e9).toFixed(2)}B</div>
          <div className="stat-small">+{totalGainPercent}%</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Cổ Tức Dự Kiến</div>
          <div className="stat-value">₫ {(nextDividends / 1e9).toFixed(2)}B</div>
          <div className="stat-small">Kỳ tiếp theo</div>
        </div>
      </div>

      {/* Portfolio Chart */}
      <div className="chart-section">
        <h2>📈 Phân Bổ Danh Mục</h2>
        <div className="portfolio-breakdown">
          {portfolio.map((item, idx) => {
            const percentage = (item.investmentAmount / totalInvested * 100).toFixed(1)
            return (
              <div key={item.id} className="breakdown-item">
                <div className="breakdown-header">
                  <span className="project-name">{item.projectName}</span>
                  <span className="percentage">{percentage}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${percentage}%` }}></div>
                </div>
                <div className="breakdown-details">
                  <span>₫ {(item.investmentAmount / 1e9).toFixed(2)}B</span>
                  <span className={item.gain >= 0 ? 'positive' : 'negative'}>
                    {item.gain >= 0 ? '+' : '-'}₫ {(Math.abs(item.gain) / 1e9).toFixed(2)}B ({item.gainPercent}%)
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Recent Investments */}
      <div className="recent-section">
        <h2>📍 Các Dự Án Đang Tham Gia</h2>
        <div className="investment-cards">
          {portfolio.map(inv => {
            const project = projects.find(p => p.id === inv.projectId)
            return (
              <div key={inv.id} className="investment-card">
                <div className="card-header">
                  <div className="project-icon">{project.thumbnail}</div>
                  <div className="project-info">
                    <h3>{inv.projectName}</h3>
                    <p>{project.location}</p>
                  </div>
                  <span className={`status-badge ${inv.status.toLowerCase()}`}>
                    {inv.status === 'ACTIVE' ? '✓ Đang Hoạt Động' : 'Tạm Dừng'}
                  </span>
                </div>

                <div className="card-body">
                  <div className="investment-detail">
                    <span className="label">Số Tiền Đầu Tư</span>
                    <span className="value">₫ {(inv.investmentAmount / 1e9).toFixed(2)}B</span>
                  </div>
                  <div className="investment-detail">
                    <span className="label">Giá Trị Hiện Tại</span>
                    <span className="value">₫ {(inv.currentValue / 1e9).toFixed(2)}B</span>
                  </div>
                  <div className="investment-detail">
                    <span className="label">Lợi Nhuận</span>
                    <span className={`value ${inv.gain >= 0 ? 'positive' : 'negative'}`}>
                      {inv.gain >= 0 ? '+' : '-'}₫ {(Math.abs(inv.gain) / 1e9).toFixed(2)}B
                    </span>
                  </div>
                  <div className="investment-detail">
                    <span className="label">Cổ Tức Sắp Tới</span>
                    <span className="value">₫ {(inv.dividendAmount / 1e9).toFixed(2)}B</span>
                  </div>
                </div>

                <div className="card-footer">
                  <small>Ngày Đầu Tư: {inv.investmentDate}</small>
                  <small>Cổ Tức Tiếp: {inv.nextDividend}</small>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* KYC & Wallet Info */}
      <div className="info-section">
        <div className="info-card">
          <h3>✓ Trạng Thái KYC</h3>
          <p className="status-approved">{user.kycStatus === 'APPROVED' ? '✓ Đã Xác Thực' : 'Chờ Xác Thực'}</p>
        </div>
        <div className="info-card">
          <h3>🔗 Ví Blockchain</h3>
          <p className="wallet-address">{user.wallet.substring(0, 10)}...{user.wallet.substring(user.wallet.length - 8)}</p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
