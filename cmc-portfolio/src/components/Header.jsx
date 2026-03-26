import React from 'react'
import '../styles/header.css'

function Header({ currentPage, setCurrentPage }) {
  const pages = [
    { id: 'dashboard', label: '📊 Dashboard' },
    { id: 'projects', label: '🏢 Projects' },
    { id: 'budget', label: '💰 Budget' },
    { id: 'approvals', label: '✅ Approvals' },
    { id: 'directives', label: '📋 Directives' },
    { id: 'analytics', label: '📈 Analytics' },
  ]

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <span className="logo-icon">🌟</span>
          <span className="logo-text">twendee</span>
        </div>

        <nav className="nav">
          {pages.map(page => (
            <button
              key={page.id}
              className={`nav-btn ${currentPage === page.id ? 'active' : ''}`}
              onClick={() => setCurrentPage(page.id)}
            >
              {page.label}
            </button>
          ))}
        </nav>

        <div className="user-menu">
          <button className="user-btn">👤 Admin</button>
        </div>
      </div>
    </header>
  )
}

export default Header

