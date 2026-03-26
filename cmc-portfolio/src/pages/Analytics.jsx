import React, { useState } from 'react'
import '../styles/pages/analytics.css'
import { mockProjects, calculateStats } from '../data/mockData'

function Analytics() {
  const [projects] = useState(mockProjects)
  const [stats] = useState(calculateStats(projects))

  const categoryStats = projects.reduce((acc, p) => {
    const existing = acc.find(c => c.category === p.category)
    if (existing) {
      existing.budget += p.budget
      existing.spent += p.spent
      existing.count += 1
      existing.atRisk += p.status === 'at-risk' ? 1 : 0
    } else {
      acc.push({
        category: p.category,
        budget: p.budget,
        spent: p.spent,
        count: 1,
        atRisk: p.status === 'at-risk' ? 1 : 0
      })
    }
    return acc
  }, [])

  const avgBurnRate = stats.totalSpent / projects.length
  const portfolioHealth = ((projects.length - projects.filter(p => p.status === 'at-risk').length) / projects.length) * 100

  return (
    <div className="page">
      <div className="page-header">
        <h1>Analytics</h1>
        <p className="subtitle">Portfolio performance and insights</p>
      </div>

      {/* KPI Cards */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-label">Total Budget</div>
          <div className="kpi-value">₫{(stats.totalBudget / 1e9).toFixed(0)}B</div>
          <div className="kpi-desc">{projects.length} projects</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-label">Total Spent</div>
          <div className="kpi-value">₫{(stats.totalSpent / 1e9).toFixed(0)}B</div>
          <div className="kpi-desc">{((stats.totalSpent / stats.totalBudget) * 100).toFixed(1)}% of budget</div>
          <div className="kpi-trend">↑ {((stats.totalSpent / stats.totalBudget) * 100 > 50 ? 'High' : 'Moderate')} burn rate</div>
        </div>

        <div className="kpi-card warning">
          <div className="kpi-label">Remaining</div>
          <div className="kpi-value">₫{(stats.totalRemaining / 1e9).toFixed(0)}B</div>
          <div className="kpi-desc">Available budget</div>
          <div className="kpi-trend">{((stats.totalRemaining / stats.totalBudget) * 100).toFixed(0)}% remaining</div>
        </div>

        <div className="kpi-card danger">
          <div className="kpi-label">At Risk</div>
          <div className="kpi-value">{projects.filter(p => p.status === 'at-risk').length}</div>
          <div className="kpi-desc">Projects ({((projects.filter(p => p.status === 'at-risk').length / projects.length) * 100).toFixed(0)}%)</div>
          <div className="kpi-trend">Portfolio health: {portfolioHealth.toFixed(0)}%</div>
        </div>
      </div>

      {/* Performance Section */}
      <div className="section">
        <h2>Performance by Category</h2>
        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Projects</th>
              <th>Budget</th>
              <th>Spent</th>
              <th>Burn Rate</th>
              <th>At Risk</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {categoryStats.map((cat, idx) => {
              const progress = (cat.spent / cat.budget) * 100
              const status = progress > 80 ? 'alert' : 'ok'
              return (
                <tr key={idx}>
                  <td><strong>{cat.category}</strong></td>
                  <td>{cat.count}</td>
                  <td>₫{(cat.budget / 1e9).toFixed(1)}B</td>
                  <td>₫{(cat.spent / 1e9).toFixed(1)}B</td>
                  <td>
                    <div className="mini-bar">
                      <div className="mini-fill" style={{ width: `${progress}%` }}></div>
                    </div>
                    <span className="mini-percent">{progress.toFixed(0)}%</span>
                  </td>
                  <td>{cat.atRisk} {cat.atRisk > 0 ? '⚠️' : '✅'}</td>
                  <td>
                    <span className={`badge ${status}`}>
                      {status === 'alert' ? '⚠️ Alert' : '✅ Good'}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Export Section */}
      <div className="section">
        <h2>Export & Reports</h2>
        <div className="export-buttons">
          <button className="btn-export">📄 Export PDF</button>
          <button className="btn-export">📊 Export Excel</button>
          <button className="btn-export">📧 Email Report</button>
          <button className="btn-export">⏰ Schedule Report</button>
        </div>
      </div>
    </div>
  )
}

export default Analytics
