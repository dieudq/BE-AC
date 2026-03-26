import React, { useState } from 'react'
import '../../styles/pages/projects.css'

function ProjectList({ projects, setCurrentPage }) {
  const [selectedCategory, setSelectedCategory] = useState('ALL')

  const filteredProjects = selectedCategory === 'ALL' 
    ? projects 
    : projects.filter(p => p.status === selectedCategory)

  const getProgressPercent = (raised, total) => (raised / total * 100).toFixed(1)

  return (
    <div className="project-list">
      <h1>🏢 Dự Án Đầu Tư</h1>

      {/* Filters */}
      <div className="filter-section">
        <button
          className={`filter-btn ${selectedCategory === 'ALL' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('ALL')}
        >
          Tất Cả
        </button>
        <button
          className={`filter-btn ${selectedCategory === 'ACTIVE' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('ACTIVE')}
        >
          🟢 Đang Mở
        </button>
        <button
          className={`filter-btn ${selectedCategory === 'COMING_SOON' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('COMING_SOON')}
        >
          🔵 Sắp Ra Mắt
        </button>
      </div>

      {/* Projects Grid */}
      <div className="projects-grid">
        {filteredProjects.map(project => {
          const progressPercent = getProgressPercent(project.raised, project.totalFund)
          const remainingFund = project.totalFund - project.raised

          return (
            <div key={project.id} className="project-card">
              <div className="project-header">
                <div className="project-icon">{project.thumbnail}</div>
                <span className={`status-badge ${project.status.toLowerCase()}`}>
                  {project.status === 'ACTIVE' ? '🟢 Đang Mở' : '🔵 Sắp Ra'}
                </span>
              </div>

              <div className="project-content">
                <h3 className="project-name">{project.name}</h3>
                <p className="project-location">📍 {project.location}</p>
                <p className="project-desc">{project.description}</p>

                {/* Progress Bar */}
                <div className="progress-section">
                  <div className="progress-label">
                    <span>Đã G募Fund</span>
                    <span className="percentage">{progressPercent}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${progressPercent}%` }}></div>
                  </div>
                  <div className="progress-info">
                    <small>₫ {(project.raised / 1e9).toFixed(2)}B / ₫ {(project.totalFund / 1e9).toFixed(2)}B</small>
                    <small className="remaining">Còn lại: ₫ {(remainingFund / 1e9).toFixed(2)}B</small>
                  </div>
                </div>

                {/* Investment Info */}
                <div className="investment-info">
                  <div className="info-item">
                    <span className="info-label">Lợi Suất Kỳ Vọng</span>
                    <span className="info-value">{project.expectedReturn}% / năm</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Tối Thiểu Đầu Tư</span>
                    <span className="info-value">₫ {(project.minInvestment / 1e9).toFixed(1)}B</span>
                  </div>
                </div>
              </div>

              <div className="project-footer">
                <button className="btn-details">
                  Xem Chi Tiết →
                </button>
                {project.status === 'ACTIVE' && (
                  <button className="btn-invest">
                    Đầu Tư Ngay
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {filteredProjects.length === 0 && (
        <div className="empty-state">
          <p>Không có dự án nào phù hợp</p>
        </div>
      )}
    </div>
  )
}

export default ProjectList
