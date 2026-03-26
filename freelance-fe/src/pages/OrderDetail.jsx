import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { generateTxHash, generatePaymentHash } from '../utils/hash-generator';
import { calculateFees } from '../utils/fee-calculator';
import '../styles/pages/order-detail.css';

export default function OrderDetail({ orders, setOrders }) {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const order = orders.find(o => o.id === orderId);
  const [revisionReason, setRevisionReason] = useState('');
  const [disputeReason, setDisputeReason] = useState('');
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');

  if (!order) {
    return <div className="order-not-found"><p>Order not found</p></div>;
  }

  const fees = calculateFees(order.amount, order.tier || 'STANDARD');
  const freelancerPayment = Math.round(fees.freelancerEarnings || fees.freelancerGets || 0);
  const platformFee = Math.round(fees.platformFee || fees.platformRevenue || 0);
  const platformFeePercent = fees.platformFeePercent || (fees.feePercentage?.client || 0) + (fees.feePercentage?.freelancer || 0) || 0;

  const handlePayment = () => {
    const txHash = generateTxHash(order.amount, order.escrowHash, Date.now());
    const paymentHash = generatePaymentHash(order.id, order.amount, txHash);
    const updatedOrder = { ...order };
    updatedOrder.status = 'PAYMENT_CONFIRMED';
    updatedOrder.txHash = txHash;
    updatedOrder.paymentHash = paymentHash;
    updatedOrder.timeline.push({
      id: updatedOrder.timeline.length + 1,
      status: 'PAYMENT_CONFIRMED',
      date: new Date().toISOString(),
      message: '💳 Payment locked in escrow. Freelancer can now start work.',
    });
    setOrders(prev => prev.map(o => o.id === orderId ? updatedOrder : o));
  };

  const handleStartWork = () => {
    const updatedOrder = { ...order };
    updatedOrder.status = 'IN_PROGRESS';
    updatedOrder.timeline.push({
      id: updatedOrder.timeline.length + 1,
      status: 'IN_PROGRESS',
      date: new Date().toISOString(),
      message: '⚙️ Freelancer started working on the project.',
    });
    setOrders(prev => prev.map(o => o.id === orderId ? updatedOrder : o));
  };

  const handleSubmitWork = () => {
    const updatedOrder = { ...order };
    updatedOrder.status = 'SUBMITTED';
    updatedOrder.timeline.push({
      id: updatedOrder.timeline.length + 1,
      status: 'SUBMITTED',
      date: new Date().toISOString(),
      message: '📦 Freelancer submitted work for review.',
    });
    setOrders(prev => prev.map(o => o.id === orderId ? updatedOrder : o));
  };

  const handleApproveWork = () => {
    const updatedOrder = { ...order };
    updatedOrder.status = 'COMPLETED';
    updatedOrder.clientApproved = true;
    updatedOrder.approvalDate = new Date().toISOString();
    updatedOrder.paymentReleasedAt = new Date().toISOString();
    updatedOrder.freelancerPaid = freelancerPayment;
    updatedOrder.platformFeeCollected = platformFee;
    updatedOrder.timeline.push({
      id: updatedOrder.timeline.length + 1,
      status: 'COMPLETED',
      date: new Date().toISOString(),
      message: `✅ Work approved! Freelancer paid $${freelancerPayment}. Platform retained $${platformFee} fee.`,
    });
    setOrders(prev => prev.map(o => o.id === orderId ? updatedOrder : o));
  };

  const handleRequestRevision = () => {
    if (!revisionReason.trim()) {
      alert('Please enter a reason for revision');
      return;
    }
    const updatedOrder = { ...order };
    updatedOrder.status = 'REVISION_REQUESTED';
    updatedOrder.revisions.push({
      id: `rev_${Date.now()}`,
      reason: revisionReason,
      date: new Date().toISOString(),
    });
    updatedOrder.timeline.push({
      id: updatedOrder.timeline.length + 1,
      status: 'REVISION_REQUESTED',
      date: new Date().toISOString(),
      message: `🔄 Revision requested: ${revisionReason}`,
    });
    setOrders(prev => prev.map(o => o.id === orderId ? updatedOrder : o));
    setRevisionReason('');
  };

  const handleOpenDispute = () => {
    if (!disputeReason.trim()) {
      alert('Please enter a dispute reason');
      return;
    }
    const updatedOrder = { ...order };
    updatedOrder.status = 'DISPUTED';
    updatedOrder.dispute = {
      id: `dispute_${Date.now()}`,
      reason: disputeReason,
      openedAt: new Date().toISOString(),
      autoResolveAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    };
    updatedOrder.timeline.push({
      id: updatedOrder.timeline.length + 1,
      status: 'DISPUTED',
      date: new Date().toISOString(),
      message: `⚠️ Dispute opened. Auto-resolution in 7 days.`,
    });
    setOrders(prev => prev.map(o => o.id === orderId ? updatedOrder : o));
    setDisputeReason('');
  };

  const handleSubmitRating = () => {
    if (rating < 1) {
      alert('Please select a rating');
      return;
    }
    const updatedOrder = { ...order };
    updatedOrder.rating = {
      stars: rating,
      feedback,
      submittedAt: new Date().toISOString(),
      ratingHash: `rating_${Date.now()}`,
    };
    updatedOrder.timeline.push({
      id: updatedOrder.timeline.length + 1,
      status: 'RATED',
      date: new Date().toISOString(),
      message: `⭐ You rated this freelancer ${rating} stars.`,
    });
    setOrders(prev => prev.map(o => o.id === orderId ? updatedOrder : o));
    alert('✅ Rating submitted!');
  };

  const canApprove = order.status === 'SUBMITTED' && !order.clientApproved;
  const canRequestRevision = ['SUBMITTED', 'REVISION_REQUESTED'].includes(order.status);
  const canStartWork = order.status === 'PAYMENT_CONFIRMED';
  const canSubmitWork = order.status === 'IN_PROGRESS';
  const canRate = order.status === 'COMPLETED' && !order.rating;

  return (
    <div className="order-detail-page">
      <div className="container">
        <button onClick={() => navigate('/orders')} className="back-btn">← Back</button>

        {/* TIMELINE */}
        <div className="order-timeline">
          {order.timeline.slice(-4).map(item => (
            <div key={item.id} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <p className="timeline-status">{item.status}</p>
                <p className="timeline-message">{item.message}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="order-grid">
          {/* LEFT COLUMN */}
          <div className="order-section">
            {/* ORDER INFO */}
            <div className="card info-card">
              <h2>📋 Order Details</h2>
              <div className="info-grid-compact">
                <div className="info-row">
                  <span className="info-label">Job</span>
                  <span className="info-value">{order.jobTitle}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Freelancer</span>
                  <span className="info-value">{order.freelancerAvatar} {order.freelancerName}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Status</span>
                  <span className={`status-badge status-${order.status}`}>{order.status.replace(/_/g, ' ')}</span>
                </div>
              </div>
            </div>

            {/* TRANSACTION HISTORY */}
            <div className="card transaction-card">
              <h2>💎 Blockchain Transactions</h2>
              <div className="transaction-list">
                <div className="transaction-item">
                  <div className="tx-icon">🔐</div>
                  <div className="tx-content">
                    <p className="tx-title">Client Payment Locked in Escrow</p>
                    <p className="tx-hash">0x{Math.random().toString(16).slice(2, 18).toUpperCase()}</p>
                    <div className="tx-details-row">
                      <span className="tx-amount">${order.amount + Math.round(order.amount * 0.05)}</span>
                      <span className="tx-date">{new Date(order.createdAt).toLocaleDateString('en-US')}</span>
                    </div>
                    <p className="tx-breakdown">Job: ${order.amount} + Platform Fee (5%): ${Math.round(order.amount * 0.05)}</p>
                    <p className="tx-status">✅ Confirmed</p>
                  </div>
                </div>

                {order.status === 'COMPLETED' && (
                  <>
                    <div className="transaction-item">
                      <div className="tx-icon">💰</div>
                      <div className="tx-content">
                        <p className="tx-title">Payment Released to Freelancer</p>
                        <p className="tx-hash">0x{Math.random().toString(16).slice(2, 18).toUpperCase()}</p>
                        <div className="tx-details-row">
                          <span className="tx-amount">-${freelancerPayment}</span>
                          <span className="tx-date">{new Date(order.paymentReleasedAt).toLocaleDateString('en-US')}</span>
                        </div>
                        <p className="tx-breakdown">Commission: ${Math.round(order.amount * (fees.feePercentage?.freelancer || 0) / 100)}</p>
                        <p className="tx-status">✅ Confirmed</p>
                      </div>
                    </div>

                    <div className="transaction-item">
                      <div className="tx-icon">🏢</div>
                      <div className="tx-content">
                        <p className="tx-title">Platform Revenue</p>
                        <p className="tx-hash">0x{Math.random().toString(16).slice(2, 18).toUpperCase()}</p>
                        <div className="tx-details-row">
                          <span className="tx-amount">+${platformFee}</span>
                          <span className="tx-date">{new Date(order.paymentReleasedAt).toLocaleDateString('en-US')}</span>
                        </div>
                        <p className="tx-breakdown">Platform Fee (5%): ${Math.round(order.amount * 0.05)} + Commission: ${Math.round(order.amount * (fees.feePercentage?.freelancer || 0) / 100)}</p>
                        <p className="tx-status">✅ Confirmed</p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* PAYMENT */}
            <div className="card payment-card">
              <h2>💰 Payment Breakdown</h2>
              
              <div className="payment-section-title">📊 Freelancer Payment</div>
              <div className="payment-breakdown">
                <div className="payment-item">
                  <span>Job Amount</span>
                  <strong>${order.amount}</strong>
                </div>
                
                <div className="payment-item fee">
                  <span>Freelancer Commission ({fees.feePercentage?.freelancer || 0}%)</span>
                  <strong>-${Math.round(order.amount * (fees.feePercentage?.freelancer || 0) / 100)}</strong>
                </div>
                
                <div className="payment-item result">
                  <span>Freelancer Receives</span>
                  <strong>${freelancerPayment}</strong>
                </div>
              </div>

              <div className="payment-section-title">💳 Client Payment</div>
              <div className="payment-breakdown">
                <div className="payment-item">
                  <span>Job Amount</span>
                  <strong>${order.amount}</strong>
                </div>
                
                <div className="payment-item fee">
                  <span>Platform Fee (5%)</span>
                  <strong>+${Math.round(order.amount * 0.05)}</strong>
                </div>
                
                <div className="payment-item result">
                  <span>Total Client Pays</span>
                  <strong>${order.amount + Math.round(order.amount * 0.05)}</strong>
                </div>
              </div>

              <div className="tier-display">
                <span className="tier-label">Tier:</span>
                <span className="tier-badge">{order.tier || 'STANDARD'}</span>
              </div>

              {order.status === 'PENDING_PAYMENT' && (
                <button className="btn-primary btn-large" onClick={handlePayment}>
                  💳 Lock Payment
                </button>
              )}
              {order.status === 'COMPLETED' && (
                <div className="payment-released-info">
                  <p><strong>✅ Released:</strong> ${order.freelancerPaid || freelancerPayment}</p>
                </div>
              )}
            </div>

            {/* ACTIONS */}
            <div className="card actions-card">
              <h2>⚡ Actions</h2>
              {canStartWork && <button className="btn-primary btn-large" onClick={handleStartWork}>Start Work</button>}
              {canSubmitWork && <button className="btn-primary btn-large" onClick={handleSubmitWork}>Submit Work</button>}
              {canApprove && <button className="btn-success btn-large" onClick={handleApproveWork}>Approve & Release</button>}
              {canRate && (
                <div className="rating-section">
                  <div className="star-rating">
                    {[1, 2, 3, 4, 5].map(s => (
                      <button key={s} className={`star ${rating >= s ? 'active' : ''}`} onClick={() => setRating(s)}>⭐</button>
                    ))}
                  </div>
                  <textarea value={feedback} onChange={(e) => setFeedback(e.target.value)} placeholder="Feedback..." rows="2" />
                  <button className="btn-primary btn-large" onClick={handleSubmitRating}>Rate</button>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="order-section">
            {canRequestRevision && (
              <div className="card revision-card">
                <h2>🔄 Request Revision</h2>
                <textarea value={revisionReason} onChange={(e) => setRevisionReason(e.target.value)} placeholder="What needs to change?" rows="2" />
                <button className="btn-secondary btn-large" onClick={handleRequestRevision}>Request</button>
              </div>
            )}

            {order.status !== 'COMPLETED' && order.status !== 'DISPUTED' && (
              <div className="card dispute-card">
                <h2>⚠️ Dispute</h2>
                <textarea value={disputeReason} onChange={(e) => setDisputeReason(e.target.value)} placeholder="Why?" rows="2" />
                <button className="btn-danger btn-large" onClick={handleOpenDispute}>Open</button>
              </div>
            )}

            {order.dispute && (
              <div className="card dispute-info">
                <h2>⚠️ Dispute Open</h2>
                <p><strong>Reason:</strong> {order.dispute.reason}</p>
              </div>
            )}

            {order.revisions.length > 0 && (
              <div className="card revisions-list">
                <h2>🔄 Revisions</h2>
                {order.revisions.map(rev => (
                  <div key={rev.id} className="revision-item">
                    <p>{rev.reason}</p>
                  </div>
                ))}
              </div>
            )}

            {order.rating && (
              <div className="card rating-display">
                <h2>⭐ Rating</h2>
                <p>{'⭐'.repeat(order.rating.stars)}</p>
                <p>{order.rating.feedback}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
