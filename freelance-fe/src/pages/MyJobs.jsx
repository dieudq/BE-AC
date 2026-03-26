import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/pages/my-jobs.css';

export default function MyJobs({ user }) {
  const [jobs, setJobs] = useState([]);
  const [bidCounts, setBidCounts] = useState({});

  useEffect(() => {
    loadJobs();
  }, [user.id]);

  const loadJobs = () => {
    const savedJobs = localStorage.getItem('created_jobs');
    if (savedJobs) {
      const allJobs = JSON.parse(savedJobs);
      const userJobs = allJobs.filter(job => job.createdBy === user.id);
      setJobs(userJobs);

      // Count bids for each job
      const bids = JSON.parse(localStorage.getItem('bids') || '[]');
      const counts = {};
      userJobs.forEach(job => {
        counts[job.id] = bids.filter(b => b.jobId === job.id).length;
      });
      setBidCounts(counts);
    }
  };

  return (
    <div className="my-jobs-page">
      <div className="container">
        <div className="page-header">
          <h1>💼 My Jobs</h1>
          <Link to="/create-job" className="btn-primary">
            + Create New Job
          </Link>
        </div>

        {jobs.length > 0 ? (
          <div className="jobs-grid">
            {jobs.map(job => {
              const bidCount = bidCounts[job.id] || 0;
              return (
                <div key={job.id} className="job-card">
                  <div className="job-card-header">
                    <h3>{job.title}</h3>
                    <span className="status-badge" style={{ background: '#51cf66' }}>
                      {job.status}
                    </span>
                  </div>
                  <p className="job-desc">{job.description.substring(0, 100)}...</p>
                  <div className="job-meta">
                    <span className="badge">{job.category}</span>
                    <span className="badge">{job.tier}</span>
                  </div>

                  {/* BIDS SECTION */}
                  {bidCount > 0 && (
                    <div className="bids-notification">
                      <span className="bid-count-badge">{bidCount}</span>
                      <span>
                        {bidCount === 1 ? '1 freelancer applied' : `${bidCount} freelancers applied`}
                      </span>
                    </div>
                  )}

                  <div className="job-footer">
                    <div className="job-info">
                      <p><strong>Budget:</strong> ${job.budget}</p>
                      <p><strong>Timeline:</strong> {job.timeline}</p>
                    </div>
                    <Link to={`/job-bids/${job.id}`} className="btn-primary">
                      {bidCount > 0 ? `View Bids (${bidCount})` : 'View Bids'}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="card empty">
            <p>📭 No jobs created yet</p>
            <Link to="/create-job" className="btn-primary">
              Create Your First Job
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
