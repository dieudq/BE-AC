import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMockJobs } from '../utils/mock-data';

export default function MyGigs({ user }) {
  const navigate = useNavigate();
  const [myBids, setMyBids] = useState([]);
  const [showProposalForm, setShowProposalForm] = useState(null);
  const [proposalData, setProposalData] = useState({ amount: 0, message: '' });
  const allJobs = getMockJobs();

  useEffect(() => {
    const saved = localStorage.getItem('my_bids');
    if (saved) {
      setMyBids(JSON.parse(saved));
    }
  }, []);

  const handleApplyJob = (jobId) => {
    setShowProposalForm(jobId);
  };

  const handleSubmitProposal = (jobId) => {
    if (!proposalData.amount || !proposalData.message.trim()) {
      alert('Fill in all fields!');
      return;
    }

    const job = allJobs.find(j => j.id === jobId);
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
  };

  const browsableJobs = allJobs.filter(
    job => !myBids.some(bid => bid.jobId === job.id)
  );

  return (
    <div className="my-gigs-page">
      <div className="container">
        <h1>🎯 My Gigs</h1>

        {/* MY PROPOSALS */}
        {myBids.length > 0 && (
          <div className="section">
            <h2>My Proposals ({myBids.length})</h2>
            <div className="gigs-grid">
              {myBids.map(bid => {
                const job = allJobs.find(j => j.id === bid.jobId);
                return (
                  <div key={bid.id} className="gig-card applied">
                    <div className="gig-header">
                      <h3>{bid.jobTitle}</h3>
                      <span className="status-badge" style={{ background: '#FFC107' }}>
                        {bid.status}
                      </span>
                    </div>
                    <p className="gig-desc">{job?.description.substring(0, 80)}...</p>
                    <div className="gig-info">
                      <p><strong>Your Bid:</strong> ${bid.bidAmount}</p>
                      <p className="bid-msg">"{bid.message.substring(0, 60)}..."</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* BROWSE & APPLY */}
        <div className="section">
          <h2>Available Jobs to Apply</h2>
          {browsableJobs.length > 0 ? (
            <div className="gigs-grid">
              {browsableJobs.map(job => (
                <div key={job.id} className="gig-card">
                  {showProposalForm === job.id ? (
                    <div className="proposal-form">
                      <h4>Submit Proposal</h4>
                      <div className="form-group">
                        <label>Your Bid Amount ($)</label>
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
                        <label>Message to Client</label>
                        <textarea
                          value={proposalData.message}
                          onChange={(e) => setProposalData({
                            ...proposalData,
                            message: e.target.value
                          })}
                          placeholder="Why should they hire you?"
                          rows="3"
                        />
                      </div>
                      <div className="form-actions">
                        <button 
                          className="btn-primary"
                          onClick={() => handleSubmitProposal(job.id)}
                        >
                          Send Proposal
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
                    <>
                      <div className="gig-header">
                        <h3>{job.title}</h3>
                        <span className="category-badge">{job.category}</span>
                      </div>
                      <p className="gig-desc">{job.description.substring(0, 80)}...</p>
                      <div className="gig-info">
                        <p><strong>Budget:</strong> ${job.budget}</p>
                        <p><strong>Tier:</strong> {job.tier}</p>
                      </div>
                      <div className="gig-footer">
                        <button 
                          className="btn-primary"
                          onClick={() => handleApplyJob(job.id)}
                        >
                          Apply & Bid
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="card empty">
              <p>All jobs are applied! Check back later.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
