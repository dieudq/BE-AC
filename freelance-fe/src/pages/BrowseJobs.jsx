import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMockJobs } from '../utils/mock-data';
import '../styles/pages/jobs-list.css';

const CATEGORIES = ['All', 'Design', 'Development', 'Writing', 'Marketing'];
const TIERS = ['All', 'STANDARD', 'PREMIUM', 'DELUXE'];

export default function BrowseJobs({ user }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTier, setSelectedTier] = useState('All');
  const [myBids, setMyBids] = useState([]);
  const [showProposalForm, setShowProposalForm] = useState(null);
  const [proposalData, setProposalData] = useState({ amount: 0, message: '' });
  const [selectedJobDetail, setSelectedJobDetail] = useState(null);

  const mockJobs = getMockJobs();
  const createdJobs = JSON.parse(localStorage.getItem('created_jobs') || '[]');
  const otherUsersJobs = createdJobs.filter(job => job.createdBy !== user.id);
  const allBrowsableJobs = [...mockJobs, ...otherUsersJobs];

  useEffect(() => {
    const saved = localStorage.getItem('my_bids');
    if (saved) {
      setMyBids(JSON.parse(saved));
    }
  }, []);

  const filtered = allBrowsableJobs.filter(job => {
    const catMatch = selectedCategory === 'All' || job.category === selectedCategory;
    const tierMatch = selectedTier === 'All' || job.tier === selectedTier;
    return catMatch && tierMatch;
  });

  const handleSubmitProposal = (jobId) => {
    if (!proposalData.amount || !proposalData.message.trim()) {
      alert('Fill in all fields!');
      return;
    }

    const job = allBrowsableJobs.find(j => j.id === jobId);
    const newBid = {
      id: `bid_${Date.now()}`,
      jobId,
      jobTitle: job.title,
      freelancerId: user.id,
      freelancerName: user.name,
      bidAmount: proposalData.amount,
      message: proposalData.message,
      status: 'PENDING',
      appliedAt: new Date().toISOString(),
    };

    const updated = [...myBids, newBid];
    setMyBids(updated);
    localStorage.setItem('my_bids', JSON.stringify(updated));

    // Save to bids for client to see
    const allBids = JSON.parse(localStorage.getItem('bids') || '[]');
    allBids.push(newBid);
    localStorage.setItem('bids', JSON.stringify(allBids));

    alert('✅ Proposal sent!');
    setShowProposalForm(null);
    setProposalData({ amount: 0, message: '' });
    setSelectedJobDetail(null);
  };

  const appliedJobIds = myBids.map(bid => bid.jobId);

  return (
    <div className="jobs-list-page">
      <div className="container">
        <h1>💼 Browse Jobs & My Proposals</h1>
        <p className="subtitle">Apply to jobs or check your submitted proposals</p>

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
            {filtered.map(job => {
              const myBid = myBids.find(bid => bid.jobId === job.id);
              
              return (
                <div key={job.id} className={`job-card ${myBid ? 'applied' : ''}`}>
                  <div className="job-header">
                    <h3>{job.title}</h3>
                    <span className={`tier-badge ${myBid ? 'applied-badge' : ''}`}>
                      {myBid ? '✓ Applied' : job.tier}
                    </span>
                  </div>
                  <p className="job-description">{job.description}</p>
                  <div className="job-meta">
                    <span className="category-badge">{job.category}</span>
                    <span className="time-badge">⏱️ {job.timeline}</span>
                  </div>

                  {myBid ? (
                    <div className="job-footer">
                      <div className="bid-info">
                        <p><strong>Your Bid:</strong> ${myBid.bidAmount}</p>
                        <p className="bid-msg">"{myBid.message.substring(0, 50)}..."</p>
                      </div>
                      <span className={`status-badge status-${myBid.status}`}>
                        {myBid.status}
                      </span>
                    </div>
                  ) : (
                    <>
                      {showProposalForm === job.id ? (
                        <div className="proposal-form">
                          <h4>Submit Proposal</h4>
                          <div className="form-group">
                            <label>Your Bid ($)</label>
                            <input
                              type="number"
                              value={proposalData.amount}
                              onChange={(e) => setProposalData({
                                ...proposalData,
                                amount: parseInt(e.target.value) || 0
                              })}
                              placeholder="e.g., 450"
                              min="10"
                            />
                          </div>
                          <div className="form-group">
                            <label>Message</label>
                            <textarea
                              value={proposalData.message}
                              onChange={(e) => setProposalData({
                                ...proposalData,
                                message: e.target.value
                              })}
                              placeholder="Why should they hire you?"
                              rows="2"
                            />
                          </div>
                          <div className="form-actions">
                            <button 
                              className="btn-primary"
                              onClick={() => handleSubmitProposal(job.id)}
                            >
                              Send
                            </button>
                            <button 
                              className="btn-secondary"
                              onClick={() => setShowProposalForm(null)}
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="job-footer">
                          <span className="price">${job.budget}</span>
                          <div className="job-actions">
                            <button 
                              className="btn-secondary"
                              onClick={() => setSelectedJobDetail(job.id)}
                            >
                              View Details
                            </button>
                            <button 
                              className="btn-primary"
                              onClick={() => setShowProposalForm(job.id)}
                            >
                              Apply & Bid
                            </button>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="empty-state card">
            <p>No jobs found matching your filters</p>
          </div>
        )}
      </div>

      {/* JOB DETAIL MODAL */}
      {selectedJobDetail && (
        <div className="modal-overlay" onClick={() => setSelectedJobDetail(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            {(() => {
              const job = allBrowsableJobs.find(j => j.id === selectedJobDetail);
              return (
                <>
                  <div className="modal-header">
                    <h2>{job.title}</h2>
                    <button className="modal-close" onClick={() => setSelectedJobDetail(null)}>✕</button>
                  </div>

                  <div className="modal-body">
                    <div className="detail-section">
                      <h3>📝 Description</h3>
                      <p>{job.description}</p>
                    </div>

                    <div className="detail-grid">
                      <div className="detail-item">
                        <label>Category</label>
                        <p>{job.category}</p>
                      </div>
                      <div className="detail-item">
                        <label>Budget</label>
                        <p className="price">${job.budget}</p>
                      </div>
                      <div className="detail-item">
                        <label>Timeline</label>
                        <p>{job.timeline}</p>
                      </div>
                      <div className="detail-item">
                        <label>Tier</label>
                        <p>{job.tier}</p>
                      </div>
                    </div>

                    {job.requirements && (
                      <div className="detail-section">
                        <h3>✅ Requirements</h3>
                        <ul>
                          {job.requirements.map((req, idx) => (
                            <li key={idx}>{req}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {(() => {
                      const jobBids = myBids.filter(b => b.jobId === job.id);
                      return jobBids.length > 0 ? (
                        <div className="detail-section">
                          <h3>📤 Your Proposal</h3>
                          <div className="proposal-card">
                            <p><strong>Bid Amount:</strong> ${jobBids[0].bidAmount}</p>
                            <p><strong>Message:</strong> "{jobBids[0].message}"</p>
                            <p><strong>Status:</strong> <span className={`status-badge status-${jobBids[0].status}`}>{jobBids[0].status}</span></p>
                          </div>
                        </div>
                      ) : null;
                    })()}
                  </div>

                  <div className="modal-footer">
                    {!myBids.find(b => b.jobId === job.id) && (
                      <button 
                        className="btn-primary btn-large"
                        onClick={() => {
                          setSelectedJobDetail(null);
                          setShowProposalForm(job.id);
                        }}
                      >
                        Apply Now with Proposal
                      </button>
                    )}
                    <button 
                      className="btn-secondary btn-large"
                      onClick={() => setSelectedJobDetail(null)}
                    >
                      Close
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
}
