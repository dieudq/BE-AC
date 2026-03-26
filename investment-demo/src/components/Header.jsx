import React from 'react'
import '../styles/header.css'

function Header({ user, currentPage, setCurrentPage }) {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          💰 SonKim Investor
        </div>

        <nav className="nav">
          <button
            className={`nav-btn ${currentPage === 'dashboard' ? 'active' : ''}`}
            onClick={() => setCurrentPage('dashboard')}
          >
            📊 Dashboard
          </button>
          <button
            className={`nav-btn ${currentPage === 'projects' ? 'active' : ''}`}
            onClick={() => setCurrentPage('projects')}
          >
            🏢 Dự Án
          </button>
          <button
            className={`nav-btn ${currentPage === 'portfolio' ? 'active' : ''}`}
            onClick={() => setCurrentPage('portfolio')}
          >
            💼 Danh Mục
          </button>
        </nav>

        <div className="user-info">
          <div className="avatar">👤</div>
          <div className="user-details">
            <p className="username">{user.name}</p>
            <p className="email">{user.email}</p>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
