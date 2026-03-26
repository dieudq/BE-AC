import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMockJobs, getMockFreelancers, getMockOrders } from '../utils/mock-data';
import { calculateFees } from '../utils/fee-calculator';
import { generateEscrowHash } from '../utils/hash-generator';
import '../styles/pages/job-detail.css';

export default function JobDetail({ orders, setOrders }) {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const jobs = getMockJobs();
  const freelancers = getMockFreelancers();
  const job = jobs.find(j => j.id === jobId);
  const [selectedFreelancer, setSelectedFreelancer] = useState(null);

  if (!job) {
    return <div className="container"><p>Job not found</p></div>;
  }

  const handleCreateOrder = () => {
    if (!selectedFreelancer) {
      alert('Please select a freelancer');
      return;
    }

    const fees = calculateFees(job.budget, job.tier);
    const escrowHash = generateEscrowHash(job.id, selectedFreelancer.id, job.budget);

    const newOrder = {
      id: `order_${Date.now()}`,
      jobId: job.id,
      jobTitle: job.title,
      clientId: 'user_1',
      clientName: 'You',
      freelancerId: selectedFreelancer.id,
      freelancerName: selectedFreelancer.name,
      amount: job.budget,
      tier: job.tier,
      status: 'PENDING_PAYMENT',
      fees,
      escrowHash,
      txHash: null,
      paymentHash: null,
      createdAt: new Date().toISOString(),
      clientApproved: false,
      hasDispute: false,
      revisions: [],
      rating: null,
      timeline: [
        {
          id: 1,
          status: 'PENDING_PAYMENT',
          date: new Date().toISOString(),
          message: 'Order created. Waiting for payment.',
        },
      ],
    };

    setOrders([...orders, newOrder]);
    alert('Order created! Redirecting to order detail...');
    navigate(`/order/${newOrder.id}`);
  };

  const jobTierFeatures = {
    STANDARD: ['Basic Requirements', 'Standard Support', '5-7 days delivery'],
    PREMIUM: ['Custom Requirements', 'Priority Support', '3-5 days delivery', 'Revisions included'],
    DELUXE: ['Full Customization', '24/7 Support', '1-2 days delivery', 'Unlimited revisions'],
  };

  return (
    <div className="job-detail-page">
      <div className="container">
        <div className="detail-grid">
          <div className="job-main">
            <div className="job-header-detail">
              <h1>{job.title}</h1>
              <div className="job-badges">
                <span className="category-badge">{job.category}</span>
                <span className="tier-badge">{job.tier}</span>
              </div>
            </div>

            <div className="job-full-description">
              <h3>📝 Description</h3>
              <p>{job.description}</p>
            </div>

            <div className="job-details-info">
              <div className="info-item">
                <label>Budget</label>
                <p className="price">${job.budget}</p>
              </div>
              <div className="info-item">
                <label>Timeline</label>
                <p>{job.timeline}</p>
              </div>
              <div className="info-item">
                <label>Category</label>
                <p>{job.category}</p>
              </div>
            </div>

            <div className="tier-features">
              <h3>🎯 What's Included ({job.tier})</h3>
              <ul>
                {jobTierFeatures[job.tier]?.map((feature, idx) => (
                  <li key={idx}>✅ {feature}</li>
                ))}
              </ul>
            </div>

            <h2>👥 Choose Your Freelancer</h2>
            <div className="freelancers-grid">
              {freelancers.map(freelancer => (
                <div
                  key={freelancer.id}
                  className={`freelancer-card ${selectedFreelancer?.id === freelancer.id ? 'selected' : ''}`}
                  onClick={() => setSelectedFreelancer(freelancer)}
                >
                  <div className="freelancer-info">
                    <span className="avatar">{freelancer.avatar}</span>
                    <h4>{freelancer.name}</h4>
                    <p className="description">{freelancer.bio}</p>
                    <div className="stats">
                      <span>⭐ {freelancer.rating}</span>
                      <span>💼 {freelancer.completedJobs} jobs</span>
                    </div>
                  </div>
                  <div className="skills">
                    {freelancer.skills.map(skill => (
                      <span key={skill} className="skill">{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SIDEBAR */}
          <div className="detail-sidebar">
            {selectedFreelancer && (
              <div className="fee-card">
                <h3>💰 Cost Breakdown</h3>
                <div className="fee-details">
                  <div className="fee-row">
                    <span>Base Price</span>
                    <span>${job.budget}</span>
                  </div>
                  <div className="fee-row">
                    <span>Client Fee (5%)</span>
                    <span>+${(job.budget * 0.05).toFixed(2)}</span>
                  </div>
                  <div className="fee-row total">
                    <span>You Pay</span>
                    <span>${(job.budget * 1.05).toFixed(2)}</span>
                  </div>
                </div>

                <div className="fee-details" style={{ marginTop: '15px', fontSize: '12px', opacity: 0.9 }}>
                  <div className="fee-row">
                    <span>Freelancer Gets</span>
                    <span>${(job.budget - job.budget * parseInt(job.tier === 'STANDARD' ? 20 : job.tier === 'PREMIUM' ? 15 : 10) / 100).toFixed(2)}</span>
                  </div>
                  <div className="fee-row">
                    <span>Platform Fee</span>
                    <span>${(job.budget * 0.05 + job.budget * parseInt(job.tier === 'STANDARD' ? 20 : job.tier === 'PREMIUM' ? 15 : 10) / 100).toFixed(2)}</span>
                  </div>
                </div>

                <button className="btn-primary large" onClick={handleCreateOrder} style={{ marginTop: '20px' }}>
                  Create Order & Pay
                </button>
              </div>
            )}

            <div className="security-info">
              <h3>🔒 Secure Transaction</h3>
              <p>Payment is held in escrow until you approve the work.</p>
              <ul>
                <li>✅ Funds locked immediately</li>
                <li>✅ Freelancer can't withdraw until approved</li>
                <li>✅ 7-day dispute period</li>
                <li>✅ Auto-refund if not delivered</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
