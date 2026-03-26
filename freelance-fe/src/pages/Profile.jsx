import React from 'react';
import '../styles/pages/profile.css';

export default function Profile({ user }) {
  return (
    <div className="profile-page">
      {/* PROFILE HEADER - FULL WIDTH */}
      <div className="profile-header">
        <div className="header-content">
          <div className="header-avatar">{user.avatar || '👤'}</div>
          <div className="header-info">
            <h1>{user.name}</h1>
            <p className="header-subtitle">{user.email}</p>
            <div className="header-meta">
              <span className="meta-item">
                {user.isClient && user.isFreelancer ? '👔 Client & Freelancer' : user.isClient ? '👔 Client' : '🎨 Freelancer'}
              </span>
              <span className={`status-badge status-${user.kycStatus.toLowerCase()}`}>
                {user.kycStatus}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="container">
        <div className="profile-main">
          {/* SIDEBAR - LEFT */}
          <div className="profile-sidebar">
            {/* Wallet Card */}
            <div className="sidebar-card">
              <h4>💼 Wallet</h4>
              <div className="wallet-display">
                <code>{user.wallet.slice(0, 10)}...{user.wallet.slice(-8)}</code>
                <button className="copy-btn">📋 Copy</button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="sidebar-card">
              <h4>📊 Stats</h4>
              <div className="stats-list">
                <div className="stat-row">
                  <span className="stat-label">User ID</span>
                  <span className="stat-value">{user.id}</span>
                </div>
                <div className="stat-row">
                  <span className="stat-label">Type</span>
                  <span className="stat-value">
                    {user.isClient && user.isFreelancer ? 'Dual' : user.isClient ? 'Client' : 'Freelancer'}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="sidebar-card action-card">
              <h4>⚡ Quick Actions</h4>
              <div className="action-list">
                <button className="action-item">
                  <span>✏️</span>
                  <span>Edit Profile</span>
                </button>
                <button className="action-item">
                  <span>💳</span>
                  <span>Withdraw</span>
                </button>
                <button className="action-item">
                  <span>🔔</span>
                  <span>Notifications</span>
                </button>
              </div>
            </div>
          </div>

          {/* MAIN CONTENT - RIGHT */}
          <div className="profile-content">
            {/* Ratings Section */}
            <div className="content-card">
              <div className="card-header">
                <h3>⭐ Your Ratings</h3>
              </div>
              <div className="card-body">
                {user.isClient && (
                  <div className="rating-item">
                    <div className="rating-left">
                      <p className="rating-type">Client Rating</p>
                      <p className="rating-text">Based on your activity as a client</p>
                    </div>
                    <div className="rating-right">
                      <div className="rating-score">{user.clientRating}</div>
                      <div className="rating-stars">{'⭐'.repeat(Math.round(user.clientRating))}</div>
                    </div>
                  </div>
                )}
                {user.isFreelancer && (
                  <div className="rating-item">
                    <div className="rating-left">
                      <p className="rating-type">Freelancer Rating</p>
                      <p className="rating-text">Based on your freelance work</p>
                    </div>
                    <div className="rating-right">
                      <div className="rating-score">{user.freelancerRating}</div>
                      <div className="rating-stars">{'⭐'.repeat(Math.round(user.freelancerRating))}</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Account Info Section */}
            <div className="content-card">
              <div className="card-header">
                <h3>🔐 Account Details</h3>
              </div>
              <div className="card-body">
                <div className="detail-grid">
                  <div className="detail-item">
                    <label>Account Type</label>
                    <p>{user.isClient && user.isFreelancer ? 'Dual Account (Client + Freelancer)' : user.isClient ? 'Client Account' : 'Freelancer Account'}</p>
                  </div>
                  <div className="detail-item">
                    <label>Verification Status</label>
                    <p className={`verification-status verification-${user.kycStatus.toLowerCase()}`}>
                      ● {user.kycStatus}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
