import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { getMockJobs } from '../utils/mock-data';
import '../styles/pages/jobs-list.css';

const CATEGORIES = ['All', 'Design', 'Development', 'Writing', 'Marketing'];
const TIERS = ['All', 'STANDARD', 'PREMIUM', 'DELUXE'];

export default function JobsList() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTier, setSelectedTier] = useState('All');
  const jobs = getMockJobs();

  const filtered = jobs.filter(job => {
    const catMatch = selectedCategory === 'All' || job.category === selectedCategory;
    const tierMatch = selectedTier === 'All' || job.tier === selectedTier;
    return catMatch && tierMatch;
  });

  return (
    <div className="jobs-list-page">
      <div className="container">
        <h1>📋 Available Jobs</h1>

        {/* FILTERS */}
        <div className="filters">
          <div className="filter-group">
            <label>Category</label>
            <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div className="filter-group">
            <label>Tier</label>
            <select value={selectedTier} onChange={(e) => setSelectedTier(e.target.value)}>
              {TIERS.map(tier => (
                <option key={tier} value={tier}>{tier}</option>
              ))}
            </select>
          </div>
        </div>

        {/* JOBS GRID */}
        {filtered.length > 0 ? (
          <div className="jobs-grid">
            {filtered.map(job => (
              <div key={job.id} className="job-card">
                <div className="job-header">
                  <h3>{job.title}</h3>
                  <span className="tier-badge">{job.tier}</span>
                </div>
                <p className="job-description">{job.description}</p>
                <div className="job-meta">
                  <span className="category-badge">{job.category}</span>
                  <span className="time-badge">⏱️ {job.timeline}</span>
                </div>
                <div className="job-footer">
                  <span className="price">${job.budget}</span>
                  <Link to={`/jobs/${job.id}`} className="btn-primary">
                    View & Bid
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state card">
            <p>No jobs found matching your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
