import React, { useState } from 'react'
import '../styles/pages/budget-tracking.css'
import { mockProjects, calculateStats } from '../data/mockData'

function BudgetTracking() {
  const [projects] = useState(mockProjects)
  const [stats] = useState(calculateStats(projects))
  const [sortBy, setSortBy] = useState('name')

  const sorted = [...projects].sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name)
    if (sortBy === 'spent') return b.spent - a.spent
    if (sortBy === 'variance') {
      const varA = ((a.spent / a.budget) * 100)
      const varB = ((b.spent / b.budget) * 100)
      return varB - varA
    }
    return 0
  })

  return (
    <div className="page">
      <div className="page-header">
        <h1>Budget Tracking</h1>
        <p className="subtitle">Monitor spending across all projects</p>
      </div>

      {/* Summary Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Budget</div>
          <div className="stat-value">₫{(stats.totalBudget / 1e9).toFixed(0)}B</div>
          <div className="stat-desc">{projects.length} projects</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Total Spent</div>
          <div className="stat-value">₫{(stats.totalSpent / 1e9).toFixed(0)}B</div>
          <div className="stat-desc">{((stats.totalSpent / stats.totalBudget) * 100).toFixed(1)}% of budget</div>
        </div>

        <div className="stat-card warning">
          <div className="stat-label">Remaining</div>
          <div className="stat-value">₫{(stats.totalRemaining / 1e9).toFixed(0)}B</div>
          <div className="stat-desc">Available</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Avg Spend Rate</div>
          <div className="stat-value">{((stats.totalSpent / stats.totalBudget) * 100).toFixed(0)}%</div>
          <div className="stat-desc">Portfolio average</div>
        </div>
      </div>

      {/* Sort Control */}
      <div className="controls-section">
        <label>Sort by:</label>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="sort-select">
          <option value="name">Project Name (A-Z)</option>
          <option value="spent">Spending (High to Low)</option>
          <option value="variance">Variance (High to Low)</option>
        </select>
      </div>

      {/* Table */}
      <div className="table-section">
        <table>
          <thead>
            <tr>
              <th>Project</th>
              <th>Category</th>
              <th>Budget</th>
              <th>Spent</th>
              <th>Remaining</th>
              <th>Variance %</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map(project => {
              const spent = (project.spent / project.budget) * 100
              const remaining = project.budget - project.spent
              return (
                <tr key={project.id} className={spent > 80 ? 'alert-row' : ''}>
                  <td><strong>{project.name}</strong></td>
                  <td>{project.category}</td>
                  <td>₫{(project.budget / 1e9).toFixed(1)}B</td>
                  <td>₫{(project.spent / 1e9).toFixed(1)}B</td>
                  <td>₫{(remaining / 1e9).toFixed(1)}B</td>
                  <td>
                    <span className={`variance-badge ${spent > 80 ? 'danger' : 'ok'}`}>
                      {spent.toFixed(1)}%
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${project.status}`}>
                      {project.status === 'at-risk' ? '⚠️ At Risk' : '✅ On Track'}
                    </span>
                  </td>
                </tr>
              )
            })}
            <tr className="totals">
              <td colSpan="2"><strong>TOTAL</strong></td>
              <td><strong>₫{(stats.totalBudget / 1e9).toFixed(1)}B</strong></td>
              <td><strong>₫{(stats.totalSpent / 1e9).toFixed(1)}B</strong></td>
              <td><strong>₫{(stats.totalRemaining / 1e9).toFixed(1)}B</strong></td>
              <td><strong>{((stats.totalSpent / stats.totalBudget) * 100).toFixed(1)}%</strong></td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default BudgetTracking
