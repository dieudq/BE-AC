import React, { useState } from 'react'
import '../styles/pages/projects.css'
import { mockProjects } from '../data/mockData'
import ProjectDetail from './ProjectDetail'

function Projects() {
  const [projects, setProjects] = useState(mockProjects)
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [viewMode, setViewMode] = useState('grid')
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedProjectId, setSelectedProjectId] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    category: 'Infrastructure',
    budget: '',
    progress: 0,
    status: 'on-track'
  })

  const handleOpenModal = (project = null) => {
    if (project) {
      setEditingId(project.id)
      setFormData({
        name: project.name,
        category: project.category,
        budget: project.budget / 1e9,
        progress: project.progress,
        status: project.status
      })
    } else {
      setEditingId(null)
      setFormData({
        name: '',
        category: 'Infrastructure',
        budget: '',
        progress: 0,
        status: 'on-track'
      })
    }
    setShowModal(true)
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setEditingId(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (editingId) {
      setProjects(projects.map(p =>
        p.id === editingId
          ? {
              ...p,
              name: formData.name,
              category: formData.category,
              budget: parseInt(formData.budget) * 1e9,
              progress: parseInt(formData.progress),
              status: formData.status
            }
          : p
      ))
    } else {
      const newProject = {
        id: Math.max(...projects.map(p => p.id), 0) + 1,
        name: formData.name,
        category: formData.category,
        budget: parseInt(formData.budget) * 1e9,
        spent: 0,
        progress: parseInt(formData.progress),
        status: formData.status,
        timeline: '12 months',
        riskLevel: 'low'
      }
      setProjects([...projects, newProject])
    }
    
    handleCloseModal()
  }

  const handleDelete = (id) => {
    if (window.confirm('Delete this project?')) {
      setProjects(projects.filter(p => p.id !== id))
    }
  }

  // Filter & Search
  const filtered = projects.filter(p => {
    const nameMatch = p.name.toLowerCase().includes(searchTerm.toLowerCase())
    const categoryMatch = categoryFilter === 'all' || p.category === categoryFilter
    const statusMatch = statusFilter === 'all' || p.status === statusFilter
    return nameMatch && categoryMatch && statusMatch
  })

  // If viewing detail, show ProjectDetail component
  if (selectedProjectId) {
    return <ProjectDetail projectId={selectedProjectId} onBack={() => setSelectedProjectId(null)} />
  }

  return (
    <div className="projects-page">
      <div className="page-header">
        <div>
          <h1>🏢 Projects</h1>
          <p className="subtitle">Manage all your investment projects</p>
        </div>
        <button className="btn-primary-lg" onClick={() => handleOpenModal()}>
          ➕ New Project
        </button>
      </div>

      {/* Search & Filters */}
      <div className="controls-bar">
        <div className="search-section">
          <input
            type="text"
            placeholder="🔍 Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-group">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Categories</option>
            <option value="Infrastructure">Infrastructure</option>
            <option value="Technology">Technology</option>
            <option value="Real Estate">Real Estate</option>
            <option value="Telecom">Telecom</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Status</option>
            <option value="on-track">✅ On Track</option>
            <option value="at-risk">⚠️ At Risk</option>
          </select>
        </div>

        <div className="view-toggle">
          <button
            className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            ⊞ Grid
          </button>
          <button
            className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            ☰ List
          </button>
        </div>

        <div className="result-count">
          {filtered.length} project{filtered.length !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="projects-grid">
          {filtered.map(project => (
            <div key={project.id} className={`project-card ${project.status}`}>
              <div className="card-header">
                <div className="card-title">
                  <h3>{project.name}</h3>
                  <span className="category-badge">{project.category}</span>
                </div>
                <span className={`status-badge ${project.status}`}>
                  {project.status === 'at-risk' ? '⚠️ At Risk' : '✅ On Track'}
                </span>
              </div>

              <div className="card-stats">
                <div className="stat">
                  <span className="label">Budget</span>
                  <span className="value">₫{(project.budget / 1e9).toFixed(1)}B</span>
                </div>
                <div className="stat">
                  <span className="label">Spent</span>
                  <span className="value spent">₫{(project.spent / 1e9).toFixed(1)}B</span>
                </div>
                <div className="stat">
                  <span className="label">Remaining</span>
                  <span className="value remaining">₫{((project.budget - project.spent) / 1e9).toFixed(1)}B</span>
                </div>
              </div>

              <div className="card-progress">
                <div className="progress-header">
                  <span>Progress</span>
                  <span className="progress-pct">{project.progress}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${project.progress}%` }}></div>
                </div>
              </div>

              <div className="card-actions">
                <button 
                  className="btn-view" 
                  title="View Details"
                  onClick={() => setSelectedProjectId(project.id)}
                >
                  👁️ View
                </button>
                <button className="btn-edit" onClick={() => handleOpenModal(project)} title="Edit">
                  ✏️ Edit
                </button>
                <button
                  className="btn-delete"
                  onClick={() => handleDelete(project.id)}
                  title="Delete"
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <div className="projects-table-wrapper">
          <table className="projects-table">
            <thead>
              <tr>
                <th>Project Name</th>
                <th>Category</th>
                <th>Budget</th>
                <th>Spent</th>
                <th>Progress</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(project => (
                <tr key={project.id}>
                  <td className="name-cell">
                    <strong>{project.name}</strong>
                  </td>
                  <td>{project.category}</td>
                  <td>₫{(project.budget / 1e9).toFixed(1)}B</td>
                  <td>₫{(project.spent / 1e9).toFixed(1)}B</td>
                  <td>
                    <div className="progress-inline">
                      <div className="progress-bar-small">
                        <div className="progress-fill" style={{ width: `${project.progress}%` }}></div>
                      </div>
                      <span>{project.progress}%</span>
                    </div>
                  </td>
                  <td>
                    <span className={`badge ${project.status}`}>
                      {project.status === 'at-risk' ? '⚠️ At Risk' : '✅ On Track'}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="btn-action-sm view" 
                        title="View"
                        onClick={() => setSelectedProjectId(project.id)}
                      >
                        👁️
                      </button>
                      <button
                        className="btn-action-sm edit"
                        onClick={() => handleOpenModal(project)}
                        title="Edit"
                      >
                        ✏️
                      </button>
                      <button
                        className="btn-action-sm delete"
                        onClick={() => handleDelete(project.id)}
                        title="Delete"
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {filtered.length === 0 && (
        <div className="empty-state">
          <p>📭 No projects found</p>
          <p className="empty-desc">Try adjusting your filters or create a new project</p>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingId ? '✏️ Edit Project' : '➕ Create New Project'}</h2>
              <button className="modal-close" onClick={handleCloseModal}>✕</button>
            </div>

            <form onSubmit={handleSubmit} className="project-form">
              <div className="form-group">
                <label>Project Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Infrastructure Phase 2"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    required
                  >
                    <option>Infrastructure</option>
                    <option>Technology</option>
                    <option>Real Estate</option>
                    <option>Telecom</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Budget (₫B) *</label>
                  <input
                    type="number"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    placeholder="e.g., 50"
                    min="0"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Progress (%)</label>
                  <div className="progress-input">
                    <input
                      type="range"
                      value={formData.progress}
                      onChange={(e) => setFormData({ ...formData, progress: e.target.value })}
                      min="0"
                      max="100"
                      className="progress-slider"
                    />
                    <span className="progress-value">{formData.progress}%</span>
                  </div>
                </div>

                <div className="form-group">
                  <label>Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  >
                    <option value="on-track">✅ On Track</option>
                    <option value="at-risk">⚠️ At Risk</option>
                  </select>
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={handleCloseModal}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  {editingId ? 'Update Project' : 'Create Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Projects
