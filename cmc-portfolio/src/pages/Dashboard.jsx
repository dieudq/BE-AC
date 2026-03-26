import React, { useState, useEffect } from 'react'
import '../styles/pages/dashboard.css'
import { mockProjects, mockAlerts, calculateStats } from '../data/mockData'
import ProjectDetail from './ProjectDetail'

function Dashboard() {
  const [projects, setProjects] = useState(mockProjects)
  const [stats, setStats] = useState(null)
  const [alerts, setAlerts] = useState(mockAlerts)
  const [selectedProjectId, setSelectedProjectId] = useState(null)

  useEffect(() => {
    setStats(calculateStats(projects))
  }, [projects])

  if (!stats) return <div className="loading">Loading...</div>

  // If viewing project detail, show ProjectDetail component
  if (selectedProjectId) {
    return <ProjectDetail projectId={selectedProjectId} onBack={() => setSelectedProjectId(null)} />
  }

  const atRiskCount = projects.filter(p => p.status === 'at-risk').length
  const onTrackCount = projects.filter(p => p.status === 'on-track').length
  const portfolioHealth = Math.round((onTrackCount / projects.length) * 100)
  const avgProgress = Math.round(projects.reduce((sum, p) => sum + p.progress, 0) / projects.length)

  return (
    <div className="dashboard">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1>Portfolio Dashboard</h1>
          <p className="subtitle">Real-time overview of all projects</p>
        </div>
      </div>

      {/* Stats Summary Cards - 6 Cards */}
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
          <div className="stat-desc">Available budget</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Portfolio Health</div>
          <div className="stat-value">{portfolioHealth}%</div>
          <div className="stat-desc">System performance</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Avg Progress</div>
          <div className="stat-value">{avgProgress}%</div>
          <div className="stat-desc">Across all projects</div>
        </div>

        <div className="stat-card danger">
          <div className="stat-label">At Risk</div>
          <div className="stat-value">{atRiskCount}</div>
          <div className="stat-desc">Projects needing attention</div>
        </div>
      </div>

      {/* Budget Overview Section */}
      <div className="overview-section">
        <div className="section-header">
          <h2>Budget Overview</h2>
          <div className="header-buttons">
            <button className="btn-light">Export</button>
            <button className="btn-light">Refresh</button>
          </div>
        </div>

        <div className="budget-bar-wrapper">
          <div className="budget-bar">
            <div
              className="budget-spent"
              style={{ width: `${(stats.totalSpent / stats.totalBudget) * 100}%` }}
            >
              <span className="budget-label">Spent: ₫{(stats.totalSpent / 1e9).toFixed(0)}B</span>
            </div>
            <div
              className="budget-remaining"
              style={{ width: `${((stats.totalBudget - stats.totalSpent) / stats.totalBudget) * 100}%` }}
            >
              <span className="budget-label">Remaining: ₫{(stats.totalRemaining / 1e9).toFixed(0)}B</span>
            </div>
          </div>
          <div className="budget-total">
            Total: ₫{(stats.totalBudget / 1e9).toFixed(0)}B
          </div>
        </div>
      </div>

      {/* Active Projects Section */}
      <div className="projects-section">
        <div className="projects-header">
          <h2>Active Projects</h2>
        </div>

        <div className="projects-grid">
          {projects.slice(0, 4).map(project => (
            <div key={project.id} className={`project-card ${project.status}`}>
              <div className="card-top">
                <div>
                  <h3>{project.name}</h3>
                  <p className="category">{project.category}</p>
                </div>
                <span className={`badge ${project.status}`}>
                  {project.status === 'at-risk' ? '⚠️ At Risk' : '✅ On Track'}
                </span>
              </div>

              <div className="card-budget">
                <div className="budget-item">
                  <span>Budget</span>
                  <span className="amount">₫{(project.budget / 1e9).toFixed(0)}B</span>
                </div>
                <div className="budget-item">
                  <span>Spent</span>
                  <span className="amount spent">-₫{(project.spent / 1e9).toFixed(0)}B</span>
                </div>
                <div className="budget-item">
                  <span>Remaining</span>
                  <span className="amount remaining">₫{((project.budget - project.spent) / 1e9).toFixed(0)}B</span>
                </div>
              </div>

              <div className="card-progress">
                <div className="progress-row">
                  <span>Progress</span>
                  <span className="percent">{project.progress}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${project.progress}%` }}></div>
                </div>
              </div>

              <div className="card-actions">
                <button 
                  className="btn-view-details"
                  onClick={() => setSelectedProjectId(project.id)}
                >
                  View Details →
                </button>
              </div>
            </div>
          ))}
        </div>

        {projects.length > 4 && (
          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <p style={{ color: '#6b7280', fontSize: '13px' }}>
              Showing 4 of {projects.length} projects. <a href="/projects" style={{ color: '#3b82f6', fontWeight: '600' }}>View all →</a>
            </p>
          </div>
        )}
      </div>

      {/* Alerts Section */}
      {alerts.length > 0 && (
        <div className="alerts-section">
          <div className="alerts-header">
            <h2>Critical Alerts</h2>
            <button className="btn-view-all">View all →</button>
          </div>
          <div className="alerts-grid">
            {alerts.map((alert, idx) => (
              <div key={idx} className={`alert-card ${alert.type}`}>
                <div className="alert-header-row">
                  <div className="alert-icon">
                    {alert.type === 'danger' ? '❌' : '⚠️'}
                  </div>
                  <div className="alert-content">
                    <h4>{alert.project}</h4>
                    <p className="alert-issue">{alert.issue}</p>
                    <p className="alert-action">{alert.action}</p>
                  </div>
                </div>
                <div className="alert-footer">
                  <span className="alert-time">{alert.time}</span>
                  <div className="alert-actions-buttons">
                    <button className="btn-alert-action">Review</button>
                    <button className="btn-alert-dismiss">Dismiss</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty Placeholder Sections */}
      <div className="empty-sections">
        {/* Recent Updates Section */}
        <div className="section-placeholder">
          <h3>Recent Updates</h3>
          <div className="placeholder-content">
            <p>No recent updates</p>
          </div>
        </div>

        {/* Pending Approvals Section */}
        <div className="section-placeholder">
          <h3>Pending Approvals</h3>
          <div className="placeholder-content">
            <p>No pending approvals</p>
          </div>
        </div>

        {/* Open Directives Section */}
        <div className="section-placeholder">
          <h3>Open Directives</h3>
          <div className="placeholder-content">
            <p>No open directives</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
