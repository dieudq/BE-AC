import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/pages/home.css';

export default function Home() {
  return (
    <div className="home-page">
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container">
          <h1>🚀 Welcome to Freelance Platform</h1>
          <p>A decentralized marketplace where freelancers and clients connect securely with Web3 escrow protection</p>
          <div className="hero-buttons">
            <Link to="/jobs" className="btn-primary">
              Browse Jobs
            </Link>
            <Link to="/profile" className="btn-secondary">
              View Profile
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="features">
        <div className="container">
          <h2>✨ Why Choose Us?</h2>
          <div className="feature-grid">
            <div className="feature-card">
              <span className="icon">🔒</span>
              <h3>Secure Escrow</h3>
              <p>Smart contract-based escrow ensures both parties are protected throughout the transaction</p>
            </div>
            <div className="feature-card">
              <span className="icon">⭐</span>
              <h3>Verified Freelancers</h3>
              <p>All freelancers are KYC verified with transparent ratings and work history</p>
            </div>
            <div className="feature-card">
              <span className="icon">💰</span>
              <h3>Fair Pricing</h3>
              <p>Three tier options with different commission rates for different quality levels</p>
            </div>
            <div className="feature-card">
              <span className="icon">⚡</span>
              <h3>Instant Payments</h3>
              <p>Crypto payments processed instantly without intermediaries or processing fees</p>
            </div>
            <div className="feature-card">
              <span className="icon">📋</span>
              <h3>Dispute Resolution</h3>
              <p>7-day dispute period with fair resolution mechanism for both parties</p>
            </div>
            <div className="feature-card">
              <span className="icon">🌍</span>
              <h3>Global Marketplace</h3>
              <p>Connect with top talent from around the world without geographical limitations</p>
            </div>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="stats">
        <div className="container">
          <div className="stat-item">
            <h3>10K+</h3>
            <p>Active Freelancers</p>
          </div>
          <div className="stat-item">
            <h3>50K+</h3>
            <p>Completed Jobs</p>
          </div>
          <div className="stat-item">
            <h3>$5M+</h3>
            <p>Total Value Locked</p>
          </div>
          <div className="stat-item">
            <h3>99.8%</h3>
            <p>Success Rate</p>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta">
        <div className="container">
          <h2>Ready to Get Started?</h2>
          <Link to="/jobs" className="btn-primary large">
            Start Hiring or Apply Now
          </Link>
        </div>
      </section>
    </div>
  );
}
