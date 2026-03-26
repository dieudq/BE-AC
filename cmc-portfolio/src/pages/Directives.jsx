import React, { useState } from 'react'
import '../styles/pages/directives.css'
import { mockDirectives } from '../data/mockData'

function Directives() {
  const [directives, setDirectives] = useState(mockDirectives)

  const handleComplete = (id) => {
    setDirectives(directives.map(d => d.id === id ? { ...d, status: 'completed' } : d))
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Directives</h1>
        <p className="subtitle">Manage executive directives and tasks</p>
      </div>

      <div className="directives-list">
        {directives.map(directive => (
          <div key={directive.id} className={`directive-card ${directive.status}`}>
            <div className="directive-header">
              <div>
                <h3>{directive.title}</h3>
                <p>Deadline: {directive.deadline}</p>
              </div>
              <div className="directive-badges">
                <span className={`badge priority-${directive.priority}`}>
                  {directive.priority === 'high' && '🔴 High'}
                  {directive.priority === 'medium' && '🟡 Medium'}
                  {directive.priority === 'low' && '🟢 Low'}
                </span>
                <span className={`badge status-${directive.status}`}>
                  {directive.status === 'open' && '🔵 Open'}
                  {directive.status === 'in-progress' && '🟠 In Progress'}
                  {directive.status === 'completed' && '✅ Completed'}
                </span>
              </div>
            </div>

            <div className="directive-body">
              <p>{directive.description}</p>
              <p className="assigned">Assigned to: {directive.assignedTo}</p>
            </div>

            {directive.status !== 'completed' && (
              <div className="directive-actions">
                <button className="btn-complete" onClick={() => handleComplete(directive.id)}>
                  ✅ Mark Completed
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Directives
