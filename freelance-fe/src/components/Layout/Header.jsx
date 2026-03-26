import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

export default function Header({ user }) {
  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">
          🚀 Freelance Platform
        </Link>

        <nav className="nav">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/browse-jobs" className="nav-link">Browse Jobs</Link>
          <Link to="/my-jobs" className="nav-link">My Jobs</Link>
          <Link to="/orders" className="nav-link">Orders</Link>
          <Link to="/disputes" className="nav-link">Disputes</Link>
        </nav>

        <div className="header-right">
          <div className="user-info">
            <span className="user-name">{user.name}</span>
            <span className="wallet">
              {user.wallet.slice(0, 6)}...{user.wallet.slice(-4)}
            </span>
          </div>
          <Link to="/profile" className="profile-link">
            👤
          </Link>
        </div>
      </div>
    </header>
  );
}
