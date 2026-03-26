import React, { useState } from 'react'
import '../styles/pages/project-detail.css'
import { mockProjects } from '../data/mockData'

function ProjectDetail({ projectId = 1, onBack }) {
  const project = mockProjects.find(p => p.id === projectId) || mockProjects[0]
  const [activeTab, setActiveTab] = useState('overview')
  const [attachments, setAttachments] = useState([
    { id: 1, name: 'Project Charter.pdf', size: '2.4 MB', date: '2026-03-20', type: 'pdf' },
    { id: 2, name: 'Budget Proposal.xlsx', size: '1.1 MB', date: '2026-03-18', type: 'excel' }
  ])
  const [attachmentForm, setAttachmentForm] = useState({ name: '', size: '' })
  const [notes, setNotes] = useState([
    { id: 1, author: 'Tran Ninh', text: 'Project is proceeding as planned. No major issues at this moment.', date: '2026-03-24', time: '14:30' },
    { id: 2, author: 'Finance Team', text: 'Budget allocation approved for GĐ2 phase.', date: '2026-03-22', time: '10:15' }
  ])
  const [newNote, setNewNote] = useState('')
  const [teamMembers, setTeamMembers] = useState([
    { id: 1, name: 'Tran Ninh', role: 'Project Manager', email: 'tran.ninh@company.com', phone: '+84 123 456 789', lead: true },
    { id: 2, name: 'Tech Lead', role: 'Technical Lead', email: 'tech.lead@company.com', phone: '+84 234 567 890', lead: false },
    { id: 3, name: 'Finance Officer', role: 'Budget Controller', email: 'finance@company.com', phone: '+84 345 678 901', lead: false }
  ])

  const tabs = [
    { id: 'overview', label: '📋 Overview', icon: '📋' },
    { id: 'timeline', label: '📅 Timeline', icon: '📅' },
    { id: 'budget', label: '💰 Budget', icon: '💰' },
    { id: 'team', label: '👥 Team', icon: '👥' },
    { id: 'directives', label: '📌 Directives', icon: '📌' },
    { id: 'history', label: '📜 History', icon: '📜' }
  ]

  const handleAddAttachment = (e) => {
    e.preventDefault()
    if (!attachmentForm.name.trim()) return
    
    const newAttachment = {
      id: Math.max(...attachments.map(a => a.id), 0) + 1,
      name: attachmentForm.name,
      size: attachmentForm.size || '0 MB',
      date: new Date().toISOString().split('T')[0],
      type: attachmentForm.name.split('.').pop().toLowerCase()
    }
    
    setAttachments([...attachments, newAttachment])
    setAttachmentForm({ name: '', size: '' })
  }

  const handleDeleteAttachment = (id) => {
    setAttachments(attachments.filter(a => a.id !== id))
  }

  const handleAddNote = (e) => {
    e.preventDefault()
    if (!newNote.trim()) return

    const now = new Date()
    const noteObj = {
      id: Math.max(...notes.map(n => n.id), 0) + 1,
      author: 'You',
      text: newNote,
      date: now.toISOString().split('T')[0],
      time: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    }

    setNotes([noteObj, ...notes])
    setNewNote('')
  }

  const handleDeleteNote = (id) => {
    setNotes(notes.filter(n => n.id !== id))
  }

  const handleDeleteTeamMember = (id) => {
    setTeamMembers(teamMembers.filter(m => m.id !== id))
  }

  const [memberForm, setMemberForm] = useState({ name: '', role: '', email: '', phone: '' })

  const handleAddTeamMember = (e) => {
    e.preventDefault()
    if (!memberForm.name.trim() || !memberForm.role.trim()) return

    const newMember = {
      id: Math.max(...teamMembers.map(m => m.id), 0) + 1,
      name: memberForm.name,
      role: memberForm.role,
      email: memberForm.email || 'email@company.com',
      phone: memberForm.phone || '+84 xxx xxx xxx',
      lead: false
    }

    setTeamMembers([...teamMembers, newMember])
    setMemberForm({ name: '', role: '', email: '', phone: '' })
    setShowAddMemberModal(false)
  }

  const [showAddMemberModal, setShowAddMemberModal] = useState(false)

  return (
    <div className="project-detail">
      {/* Header with Back Button */}
      <div className="detail-header">
        <button className="btn-back" onClick={onBack}>
          ← Back to Projects
        </button>
        <div>
          <h1>{project.name}</h1>
          <p className="breadcrumb">{project.category}</p>
        </div>
        <div className="header-actions">
          <button className="btn-secondary-sm">📥 Export</button>
          <button className="btn-secondary-sm">🔔 Notify</button>
        </div>
      </div>

      {/* Quick Stats Bar */}
      <div className="quick-stats">
        <div className="quick-stat">
          <label>Budget</label>
          <div className="stat-content">
            <span className="stat-value">₫{(project.budget / 1e9).toFixed(1)}B</span>
            <span className="stat-icon">💰</span>
          </div>
        </div>
        <div className="quick-stat">
          <label>Spent</label>
          <div className="stat-content">
            <span className="stat-value danger">₫{(project.spent / 1e9).toFixed(1)}B</span>
            <span className="stat-icon">📊</span>
          </div>
        </div>
        <div className="quick-stat">
          <label>Remaining</label>
          <div className="stat-content">
            <span className="stat-value success">₫{((project.budget - project.spent) / 1e9).toFixed(1)}B</span>
            <span className="stat-icon">✓</span>
          </div>
        </div>
        <div className="quick-stat">
          <label>Progress</label>
          <div className="stat-content">
            <span className="stat-value">{project.progress}%</span>
            <span className="stat-icon">📈</span>
          </div>
        </div>
        <div className="quick-stat">
          <label>Status</label>
          <div className="stat-content">
            <span className={`badge-inline ${project.status}`}>
              {project.status === 'at-risk' ? '⚠️ At Risk' : '✅ On Track'}
            </span>
            <span className="stat-icon">🎯</span>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="tabs-container">
        <div className="tabs-nav">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`tab-link ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="tab-label">{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="tabs-content">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="tab-pane">
              <h2>Project Overview</h2>
              <p className="description">This is a comprehensive investment project designed to expand our portfolio across multiple sectors with strategic focus on growth and sustainability.</p>
              
              <div className="info-grid">
                <div className="info-card">
                  <h4>Project Manager</h4>
                  <p>Tran Ninh</p>
                  <small>📧 tran.ninh@company.com</small>
                </div>
                <div className="info-card">
                  <h4>Timeline</h4>
                  <p>{project.timeline}</p>
                  <small>🕐 Ongoing</small>
                </div>
                <div className="info-card">
                  <h4>Category</h4>
                  <p>{project.category}</p>
                  <small>🏷️ Primary Focus</small>
                </div>
                <div className="info-card">
                  <h4>Location</h4>
                  <p>Vietnam</p>
                  <small>📍 Southeast Asia</small>
                </div>
              </div>

              <div className="risk-assessment">
                <h3>Risk Assessment</h3>
                <div className="risk-item">
                  <span className="risk-label">Overall Risk Level</span>
                  <span className="risk-badge low">Low Risk</span>
                </div>
                <div className="risk-item">
                  <span className="risk-label">Budget Risk</span>
                  <span className="risk-badge {project.status === 'at-risk' ? 'high' : 'low'}">{project.status === 'at-risk' ? 'High' : 'Low'}</span>
                </div>
                <div className="risk-item">
                  <span className="risk-label">Timeline Risk</span>
                  <span className="risk-badge medium">Medium</span>
                </div>
              </div>

              <div className="attachments-section">
                <div className="attachments-header">
                  <h3>📎 Project Attachments ({attachments.length})</h3>
                </div>

                <form onSubmit={handleAddAttachment} className="attachment-form">
                  <div className="form-row-attach">
                    <input
                      type="text"
                      placeholder="Filename with extension (e.g., report.pdf)"
                      value={attachmentForm.name}
                      onChange={(e) => setAttachmentForm({ ...attachmentForm, name: e.target.value })}
                      className="input-attach"
                      required
                    />
                    <input
                      type="text"
                      placeholder="File size (e.g., 2.5 MB)"
                      value={attachmentForm.size}
                      onChange={(e) => setAttachmentForm({ ...attachmentForm, size: e.target.value })}
                      className="input-attach"
                    />
                    <button type="submit" className="btn-add-attachment">➕ Add</button>
                  </div>
                </form>

                <div className="attachments-list">
                  {attachments.length > 0 ? (
                    attachments.map(att => {
                      const getFileIcon = (type) => {
                        if (type === 'pdf') return '📄'
                        if (type === 'xlsx' || type === 'xls') return '📊'
                        if (type === 'docx' || type === 'doc') return '📝'
                        if (type === 'jpg' || type === 'png' || type === 'gif') return '🖼️'
                        return '📁'
                      }
                      
                      return (
                        <div key={att.id} className="attachment-item">
                          <span className="attachment-icon">{getFileIcon(att.type)}</span>
                          <div className="attachment-info">
                            <div className="attachment-name">{att.name}</div>
                            <div className="attachment-meta">{att.size} • {att.date}</div>
                          </div>
                          <button
                            type="button"
                            className="btn-delete-attachment"
                            onClick={() => handleDeleteAttachment(att.id)}
                            title="Delete"
                          >
                            🗑️
                          </button>
                        </div>
                      )
                    })
                  ) : (
                    <p className="empty-attachments">No attachments yet. Add your first file above.</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Timeline Tab */}
          {activeTab === 'timeline' && (
            <div className="tab-pane">
              <h2>Project Timeline</h2>
              <div className="timeline">
                <div className="timeline-item completed">
                  <div className="timeline-marker">✓</div>
                  <div className="timeline-content">
                    <h4>GĐ1: Planning & Approval</h4>
                    <p>Initial planning and stakeholder approval</p>
                    <small>✅ Completed - 3 months (Jan - Mar 2026)</small>
                  </div>
                </div>
                <div className="timeline-item active">
                  <div className="timeline-marker">●</div>
                  <div className="timeline-content">
                    <h4>GĐ2: Development & Implementation</h4>
                    <p>Main development and resource allocation</p>
                    <small>🔄 In Progress - 6 months (Apr - Sep 2026)</small>
                    <div className="timeline-progress">
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: '40%' }}></div>
                      </div>
                      <span>40% Complete</span>
                    </div>
                  </div>
                </div>
                <div className="timeline-item pending">
                  <div className="timeline-marker">○</div>
                  <div className="timeline-content">
                    <h4>GĐ3: Testing, Launch & Closure</h4>
                    <p>Final testing, deployment and project closure</p>
                    <small>⏳ Pending - 3 months (Oct - Dec 2026)</small>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Budget Tab */}
          {activeTab === 'budget' && (
            <div className="tab-pane">
              <h2>Budget Breakdown</h2>
              <table className="budget-table">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Allocation</th>
                    <th>Spent</th>
                    <th>Remaining</th>
                    <th>%</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Labor & Personnel</strong></td>
                    <td>₫{(project.budget * 0.4 / 1e9).toFixed(1)}B</td>
                    <td>₫{(project.spent * 0.5 / 1e9).toFixed(1)}B</td>
                    <td>₫{((project.budget * 0.4 - project.spent * 0.5) / 1e9).toFixed(1)}B</td>
                    <td>{((project.spent * 0.5) / (project.budget * 0.4) * 100).toFixed(0)}%</td>
                  </tr>
                  <tr>
                    <td><strong>Hardware & Equipment</strong></td>
                    <td>₫{(project.budget * 0.3 / 1e9).toFixed(1)}B</td>
                    <td>₫{(project.spent * 0.3 / 1e9).toFixed(1)}B</td>
                    <td>₫{((project.budget * 0.3 - project.spent * 0.3) / 1e9).toFixed(1)}B</td>
                    <td>{((project.spent * 0.3) / (project.budget * 0.3) * 100).toFixed(0)}%</td>
                  </tr>
                  <tr>
                    <td><strong>Services & Consultants</strong></td>
                    <td>₫{(project.budget * 0.2 / 1e9).toFixed(1)}B</td>
                    <td>₫{(project.spent * 0.2 / 1e9).toFixed(1)}B</td>
                    <td>₫{((project.budget * 0.2 - project.spent * 0.2) / 1e9).toFixed(1)}B</td>
                    <td>{((project.spent * 0.2) / (project.budget * 0.2) * 100).toFixed(0)}%</td>
                  </tr>
                  <tr className="total-row">
                    <td><strong>TOTAL</strong></td>
                    <td><strong>₫{(project.budget / 1e9).toFixed(1)}B</strong></td>
                    <td><strong>₫{(project.spent / 1e9).toFixed(1)}B</strong></td>
                    <td><strong>₫{((project.budget - project.spent) / 1e9).toFixed(1)}B</strong></td>
                    <td><strong>{((project.spent / project.budget) * 100).toFixed(0)}%</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {/* Team Tab */}
          {activeTab === 'team' && (
            <div className="tab-pane">
              <div className="tab-header-with-btn">
                <h2>Team & Responsibility</h2>
                <button 
                  className="btn-add-member"
                  onClick={() => setShowAddMemberModal(true)}
                >
                  👤 Add Member
                </button>
              </div>

              <div className="team-grid">
                {teamMembers.map(member => (
                  <div key={member.id} className={`team-card ${member.lead ? 'lead' : ''}`}>
                    <button
                      className="btn-remove-member"
                      onClick={() => handleDeleteTeamMember(member.id)}
                      title="Remove member"
                    >
                      ✕
                    </button>
                    <div className="avatar-lg">👤</div>
                    <h4>{member.name}</h4>
                    <p className="role">{member.role}</p>
                    <p className="contact">📧 {member.email}</p>
                    <p className="contact">📞 {member.phone}</p>
                    <div className="responsibilities">
                      <small>{member.role.includes('Manager') ? 'Overall project delivery' : 
                               member.role.includes('Technical') ? 'Technical implementation' : 
                               'Budget monitoring & control'}</small>
                    </div>
                    {member.lead && <span className="badge-lead">Lead</span>}
                  </div>
                ))}
              </div>

              <div className="approval-chain">
                <h3>Approval Chain</h3>
                <div className="chain-flow">
                  <div className="chain-step">
                    <span className="step-num">1</span>
                    <span className="step-name">Project Manager</span>
                  </div>
                  <span className="chain-arrow">→</span>
                  <div className="chain-step">
                    <span className="step-num">2</span>
                    <span className="step-name">Department Head</span>
                  </div>
                  <span className="chain-arrow">→</span>
                  <div className="chain-step">
                    <span className="step-num">3</span>
                    <span className="step-name">Finance Director</span>
                  </div>
                  <span className="chain-arrow">→</span>
                  <div className="chain-step approved">
                    <span className="step-num">✓</span>
                    <span className="step-name">Executive</span>
                  </div>
                </div>
              </div>

              <div className="notes-section">
                <h3>📝 Notes & Comments ({notes.length})</h3>
                
                <form onSubmit={handleAddNote} className="note-form">
                  <textarea
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    placeholder="Add a note or comment about this project..."
                    className="note-input"
                    rows="3"
                  />
                  <button type="submit" className="btn-add-note">💬 Post Note</button>
                </form>

                <div className="notes-list">
                  {notes.length > 0 ? (
                    notes.map(note => (
                      <div key={note.id} className="note-item">
                        <div className="note-header">
                          <div>
                            <strong className="note-author">{note.author}</strong>
                            <span className="note-time"> • {note.date} {note.time}</span>
                          </div>
                          <button
                            className="btn-delete-note"
                            onClick={() => handleDeleteNote(note.id)}
                            title="Delete"
                          >
                            ✕
                          </button>
                        </div>
                        <p className="note-text">{note.text}</p>
                      </div>
                    ))
                  ) : (
                    <p className="empty-notes">No notes yet. Add one to start collaborating.</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Directives Tab */}
          {activeTab === 'directives' && (
            <div className="tab-pane">
              <h2>Project Directives</h2>
              <div className="directives-list">
                <div className="directive open">
                  <div className="directive-icon">🔵</div>
                  <div className="directive-body">
                    <h4>Reduce operational costs by 10%</h4>
                    <p>Implement cost optimization strategies across all departments</p>
                    <div className="directive-meta">
                      <span className="priority high">🔴 High Priority</span>
                      <span className="deadline">⏰ Due: 2026-04-30</span>
                      <span className="assigned">👤 Assigned to: Finance Team</span>
                    </div>
                  </div>
                </div>
                <div className="directive in-progress">
                  <div className="directive-icon">🟠</div>
                  <div className="directive-body">
                    <h4>Accelerate GĐ2 timeline</h4>
                    <p>Speed up development phase by 2 weeks without compromising quality</p>
                    <div className="directive-meta">
                      <span className="priority medium">🟡 Medium Priority</span>
                      <span className="deadline">⏰ Due: 2026-05-15</span>
                      <span className="assigned">👤 Assigned to: Technical Lead</span>
                    </div>
                  </div>
                </div>
                <div className="directive completed">
                  <div className="directive-icon">✅</div>
                  <div className="directive-body">
                    <h4>Complete stakeholder alignment</h4>
                    <p>Finalize all stakeholder agreements and approvals</p>
                    <div className="directive-meta">
                      <span className="priority low">🟢 Low Priority</span>
                      <span className="completed-date">✓ Completed: 2026-03-20</span>
                      <span className="assigned">👤 By: Project Manager</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* History Tab */}
          {activeTab === 'history' && (
            <div className="tab-pane">
              <h2>Project History</h2>
              <div className="history-timeline">
                <div className="history-event">
                  <div className="event-date">2026-03-25</div>
                  <div className="event-badge update">📊</div>
                  <div className="event-content">
                    <h4>Progress Update</h4>
                    <p>Project progress updated to 45%</p>
                    <small>by Tran Ninh • 10:30 AM</small>
                  </div>
                </div>
                <div className="history-event">
                  <div className="event-date">2026-03-22</div>
                  <div className="event-badge budget">💰</div>
                  <div className="event-content">
                    <h4>Budget Adjustment</h4>
                    <p>Budget increased by ₫5B for additional resources</p>
                    <small>by Finance Officer • 2:45 PM</small>
                  </div>
                </div>
                <div className="history-event">
                  <div className="event-date">2026-03-20</div>
                  <div className="event-badge milestone">🎯</div>
                  <div className="event-content">
                    <h4>Milestone Reached</h4>
                    <p>GĐ1 (Planning Phase) successfully completed</p>
                    <small>by Project Manager • 11:00 AM</small>
                  </div>
                </div>
                <div className="history-event">
                  <div className="event-date">2026-03-15</div>
                  <div className="event-badge approval">✅</div>
                  <div className="event-content">
                    <h4>Project Approved</h4>
                    <p>Project received executive approval</p>
                    <small>by Executive • 4:20 PM</small>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add Member Modal */}
      {showAddMemberModal && (
        <div className="modal-overlay" onClick={() => setShowAddMemberModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>👤 Add Team Member</h2>
              <button className="modal-close" onClick={() => setShowAddMemberModal(false)}>✕</button>
            </div>

            <form onSubmit={handleAddTeamMember} className="member-modal-form">
              <div className="form-group">
                <label>Member Name *</label>
                <input
                  type="text"
                  value={memberForm.name}
                  onChange={(e) => setMemberForm({ ...memberForm, name: e.target.value })}
                  placeholder="e.g., John Doe"
                  required
                />
              </div>

              <div className="form-group">
                <label>Role *</label>
                <input
                  type="text"
                  value={memberForm.role}
                  onChange={(e) => setMemberForm({ ...memberForm, role: e.target.value })}
                  placeholder="e.g., Technical Lead, QA Engineer"
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  value={memberForm.email}
                  onChange={(e) => setMemberForm({ ...memberForm, email: e.target.value })}
                  placeholder="member@company.com"
                />
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  value={memberForm.phone}
                  onChange={(e) => setMemberForm({ ...memberForm, phone: e.target.value })}
                  placeholder="+84 xxx xxx xxx"
                />
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowAddMemberModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  ➕ Add Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProjectDetail
