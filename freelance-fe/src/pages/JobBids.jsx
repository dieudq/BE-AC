import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getMockJobs } from '../utils/mock-data';
import '../styles/pages/job-bids.css';

const CATEGORIES = ['Design', 'Development', 'Writing', 'Marketing'];
const TIERS = ['STANDARD', 'PREMIUM', 'DELUXE'];

export default function JobBids({ user }) {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [bids, setBids] = useState([]);
  const [editingJob, setEditingJob] = useState(null);
  const [editFormData, setEditFormData] = useState({});

  useEffect(() => {
    loadJobDetails();
  }, [jobId]);

  const loadJobDetails = () => {
    const createdJobs = JSON.parse(localStorage.getItem('created_jobs') || '[]');
    const mockJobs = getMockJobs();
    const allJobs = [...mockJobs, ...createdJobs];
    const foundJob = allJobs.find(j => j.id === jobId);
    setJob(foundJob);

    const allBids = JSON.parse(localStorage.getItem('bids') || '[]');
    const jobBids = allBids.filter(bid => bid.jobId === jobId);
    setBids(jobBids);
  };

  const handleEditClick = () => {
    setEditingJob(true);
    setEditFormData({
      title: job.title,
      description: job.description,
      budget: job.budget,
      category: job.category,
      tier: job.tier,
      timeline: job.timeline,
    });
  };

  const handleSaveEdit = () => {
    if (!editFormData.title || !editFormData.description || !editFormData.budget) {
      alert('Fill in all required fields!');
      return;
    }

    const allJobs = JSON.parse(localStorage.getItem('created_jobs') || '[]');
    const updatedJobs = allJobs.map(j =>
      j.id === jobId
        ? {
            ...j,
            ...editFormData,
            budget: parseInt(editFormData.budget) || j.budget,
          }
        : j
    );

    localStorage.setItem('created_jobs', JSON.stringify(updatedJobs));
    loadJobDetails();
    setEditingJob(null);
    alert('✅ Job updated successfully!');
  };

  const handleDeleteJob = () => {
    if (!confirm('Are you sure? This cannot be undone.')) return;

    const allJobs = JSON.parse(localStorage.getItem('created_jobs') || '[]');
    const filtered = allJobs.filter(j => j.id !== jobId);
    localStorage.setItem('created_jobs', JSON.stringify(filtered));
    alert('✅ Job deleted');
    navigate('/my-jobs');
  };

  const handleSelectFreelancer = (bidId) => {
    const selectedBid = bids.find(b => b.id === bidId);
    if (!selectedBid) return;

    const newOrder = {
      id: `order_${Date.now()}`,
      jobId,
      jobTitle: job.title,
      clientId: user.id,
      freelancerId: selectedBid.freelancerId,
      freelancerName: selectedBid.freelancerName,
      amount: selectedBid.bidAmount,
      status: 'PENDING_PAYMENT',
      createdAt: new Date().toISOString(),
      timeline: [],
    };

    const orders = JSON.parse(localStorage.getItem('freelance_orders') || '[]');
    orders.push(newOrder);
    localStorage.setItem('freelance_orders', JSON.stringify(orders));

    const updatedBids = bids.map(b =>
      b.id === bidId ? { ...b, status: 'ACCEPTED' } : b
    );
    setBids(updatedBids);
    const allBids = JSON.parse(localStorage.getItem('bids') || '[]');
    const updated = allBids.map(b =>
      b.id === bidId ? { ...b, status: 'ACCEPTED' } : b
    );
    localStorage.setItem('bids', JSON.stringify(updated));

    alert(`✅ Freelancer ${selectedBid.freelancerName} hired! Order created.`);
  };

  if (!job) {
    return (
      <div className="container" style={{ padding: '40px 0', textAlign: 'center' }}>
        <p>Loading job details...</p>
      </div>
    );
  }

  return (
    <div className="job-bids-page">
      <div className="container">
        <Link to="/my-jobs" className="back-link">
          ← Back to My Jobs
        </Link>

        <div className="job-header-bids">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: '20px', marginBottom: '20px' }}>
            <div style={{ flex: 1 }}>
              <h1>{job.title}</h1>
              <p className="job-desc">{job.description}</p>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexDirection: 'column', whiteSpace: 'nowrap' }}>
              <button
                className="btn-primary"
                onClick={handleEditClick}
                style={{ padding: '10px 16px', fontSize: '12px', fontWeight: 600, borderRadius: '8px' }}
              >
                ✏️ Edit Job
              </button>
              <button
                className="btn-danger"
                onClick={handleDeleteJob}
                style={{ padding: '10px 16px', fontSize: '12px', fontWeight: 600, borderRadius: '8px', background: '#ff6b6b', color: 'white', border: 'none', cursor: 'pointer' }}
              >
                🗑️ Delete
              </button>
            </div>
          </div>

          <div className="job-summary">
            <span>Budget <strong>${job.budget}</strong></span>
            <span>Category <strong>{job.category}</strong></span>
            <span>Timeline <strong>{job.timeline}</strong></span>
            <span>Tier <strong>{job.tier}</strong></span>
          </div>
        </div>

        <div className="bids-list">
          <h2>💼 Proposals from Freelancers</h2>

          {bids.length > 0 ? (
            <div className="bids-grid">
              {bids.map(bid => (
                <div key={bid.id} className="bid-card">
                  <div className="bid-header">
                    <div className="freelancer-info">
                      <div className="avatar">👤</div>
                      <div>
                        <h3>{bid.freelancerName}</h3>
                        <p className="bid-date">{new Date(bid.appliedAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <span className={`status-${bid.status}`}>
                      {bid.status}
                    </span>
                  </div>

                  <div className="bid-message">
                    "{bid.message}"
                  </div>

                  <div className="bid-footer">
                    <div>
                      <p className="bid-amount">
                        Bid Amount <strong>${bid.bidAmount}</strong>
                      </p>
                    </div>
                    {bid.status === 'PENDING' && (
                      <button
                        className="btn-primary"
                        onClick={() => handleSelectFreelancer(bid.id)}
                      >
                        Select & Hire
                      </button>
                    )}
                    {bid.status === 'ACCEPTED' && (
                      <span className="hired-badge">✓ Hired</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty">
              <p>📭 No proposals yet. Share your job to get freelancer bids!</p>
            </div>
          )}
        </div>
      </div>

      {/* EDIT MODAL */}
      {editingJob && (
        <div className="modal-overlay" onClick={() => setEditingJob(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Edit Job</h2>
              <button className="modal-close" onClick={() => setEditingJob(false)}>✕</button>
            </div>

            <div className="modal-body">
              <div className="form-group">
                <label>Job Title *</label>
                <input
                  type="text"
                  value={editFormData.title}
                  onChange={(e) => setEditFormData({ ...editFormData, title: e.target.value })}
                  placeholder="e.g., Build a React App"
                />
              </div>

              <div className="form-group">
                <label>Description *</label>
                <textarea
                  value={editFormData.description}
                  onChange={(e) => setEditFormData({ ...editFormData, description: e.target.value })}
                  placeholder="Detailed job description..."
                  rows="4"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px' }}>
                <div className="form-group">
                  <label>Budget ($) *</label>
                  <input
                    type="number"
                    value={editFormData.budget}
                    onChange={(e) => setEditFormData({ ...editFormData, budget: e.target.value })}
                    placeholder="500"
                    min="10"
                  />
                </div>

                <div className="form-group">
                  <label>Category</label>
                  <select
                    value={editFormData.category}
                    onChange={(e) => setEditFormData({ ...editFormData, category: e.target.value })}
                  >
                    {CATEGORIES.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px' }}>
                <div className="form-group">
                  <label>Tier</label>
                  <select
                    value={editFormData.tier}
                    onChange={(e) => setEditFormData({ ...editFormData, tier: e.target.value })}
                  >
                    {TIERS.map(tier => (
                      <option key={tier} value={tier}>{tier}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Timeline</label>
                  <input
                    type="text"
                    value={editFormData.timeline}
                    onChange={(e) => setEditFormData({ ...editFormData, timeline: e.target.value })}
                    placeholder="e.g., 5 days"
                  />
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn-primary btn-large" onClick={handleSaveEdit}>
                Save Changes
              </button>
              <button className="btn-secondary btn-large" onClick={() => setEditingJob(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
