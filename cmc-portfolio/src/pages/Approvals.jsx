import React, { useState } from 'react'
import '../styles/pages/approvals.css'
import { mockApprovals } from '../data/mockData'

function Approvals() {
  const [approvals, setApprovals] = useState(mockApprovals)
  const [statusFilter, setStatusFilter] = useState('all')

  const handleApprove = (id) => {
    setApprovals(approvals.map(a => a.id === id ? { ...a, status: 'approved' } : a))
  }

  const handleReject = (id) => {
    setApprovals(approvals.map(a => a.id === id ? { ...a, status: 'rejected' } : a))
  }

  const filtered = statusFilter === 'all' 
    ? approvals 
    : approvals.filter(a => a.status === statusFilter)

  const counts = {
    all: approvals.length,
    pending: approvals.filter(a => a.status === 'pending').length,
    approved: approvals.filter(a => a.status === 'approved').length,
    rejected: approvals.filter(a => a.status === 'rejected').length
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Approvals</h1>
        <p className="subtitle">Review and approve budget requests</p>
      </div>

      {/* Status Filter */}
      <div className="filter-section">
        <button
          className={`filter-btn ${statusFilter === 'all' ? 'active' : ''}`}
          onClick={() => setStatusFilter('all')}
        >
          All ({counts.all})
        </button>
        <button
          className={`filter-btn ${statusFilter === 'pending' ? 'active' : ''}`}
          onClick={() => setStatusFilter('pending')}
        >
          ⏳ Pending ({counts.pending})
        </button>
        <button
          className={`filter-btn ${statusFilter === 'approved' ? 'active' : ''}`}
          onClick={() => setStatusFilter('approved')}
        >
          ✅ Approved ({counts.approved})
        </button>
        <button
          className={`filter-btn ${statusFilter === 'rejected' ? 'active' : ''}`}
          onClick={() => setStatusFilter('rejected')}
        >
          ❌ Rejected ({counts.rejected})
        </button>
      </div>

      <div className="approvals-list">
        {filtered.map(approval => (
          <div key={approval.id} className={`approval-card ${approval.status}`}>
            <div className="approval-header">
              <div>
                <h3>{approval.title}</h3>
                <p className="submitted-info">Submitted by {approval.submittedBy} • {approval.submittedDate}</p>
              </div>
              <span className={`badge ${approval.status}`}>
                {approval.status === 'pending' && '⏳ Pending'}
                {approval.status === 'approved' && '✅ Approved'}
                {approval.status === 'rejected' && '❌ Rejected'}
              </span>
            </div>

            <div className="approval-body">
              <div className="approval-detail">
                <label>What Changed:</label>
                <p>{approval.change}</p>
              </div>

              <div className="approval-detail">
                <label>Request:</label>
                <p>{approval.request}</p>
              </div>

              <div className="approval-detail">
                <label>Impact:</label>
                <p className="impact-text">{approval.impact}</p>
              </div>

              {approval.status !== 'pending' && (
                <div className="approval-detail">
                  <label>Decision Date:</label>
                  <p>{approval.approvedDate || approval.rejectedDate}</p>
                </div>
              )}
            </div>

            {approval.status === 'pending' && (
              <div className="approval-actions">
                <button className="btn-approve" onClick={() => handleApprove(approval.id)}>
                  ✅ Approve
                </button>
                <button className="btn-reject" onClick={() => handleReject(approval.id)}>
                  ❌ Reject
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty-state">
          <p>No approvals found</p>
        </div>
      )}
    </div>
  )
}

export default Approvals
