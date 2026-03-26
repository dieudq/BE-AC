import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { calculateDisputeRefund } from '../utils/fee-calculator';
import '../styles/pages/dispute.css';

const DISPUTE_REASONS = [
  'QUALITY_ISSUE - Work does not meet specifications',
  'NON_DELIVERY - Work was not delivered',
  'INCOMPLETE_WORK - Work is partially done',
  'MISCOMMUNICATION - Different understanding of requirements',
  'OTHER - Other reason',
];

export default function DisputeCenter({ orders, setOrders }) {
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(window.location.search);
  const orderId = searchParams.get('orderId');
  const [selectedReason, setSelectedReason] = useState('');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const order = orderId ? orders.find(o => o.id === orderId) : null;

  const handleSubmitDispute = () => {
    if (!selectedReason || !description.trim()) {
      alert('Please fill in all fields');
      return;
    }

    if (!order) {
      alert('Order not found');
      return;
    }

    const refundInfo = calculateDisputeRefund(order.amount, order.tier);

    const updatedOrder = { ...order };
    updatedOrder.hasDispute = true;
    updatedOrder.status = 'DISPUTED';
    updatedOrder.dispute = {
      id: `dispute_${Date.now()}`,
      reason: selectedReason,
      description,
      status: 'OPEN',
      createdAt: new Date().toISOString(),
      autoResolvesAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      refundInfo,
    };
    updatedOrder.timeline.push({
      id: updatedOrder.timeline.length + 1,
      status: 'DISPUTED',
      date: new Date().toISOString(),
      message: `Dispute opened: ${selectedReason}`,
    });

    setOrders(prev => prev.map(o => o.id === orderId ? updatedOrder : o));
    setSubmitted(true);
    setTimeout(() => navigate(`/order/${orderId}`), 2000);
  };

  if (!order) {
    return (
      <div className="dispute-page">
        <div className="container">
          <p>No order found. Please select an order to open a dispute.</p>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="dispute-page">
        <div className="container">
          <div className="card success">
            <h2>✅ Dispute Submitted</h2>
            <p>Your dispute has been submitted successfully.</p>
            <p>Auto-resolution will occur in 7 days if no response.</p>
            <p className="text-small">Redirecting...</p>
          </div>
        </div>
      </div>
    );
  }

  if (order.hasDispute) {
    const refundInfo = order.dispute.refundInfo || calculateDisputeRefund(order.amount, order.tier);

    return (
      <div className="dispute-page">
        <div className="container">
          <div className="card">
            <h2>⚠️ Dispute Details</h2>
            <div className="dispute-info">
              <div className="info-row">
                <label>Order</label>
                <p>{order.jobTitle}</p>
              </div>
              <div className="info-row">
                <label>Status</label>
                <span className="status-badge">{order.dispute.status}</span>
              </div>
              <div className="info-row">
                <label>Reason</label>
                <p>{order.dispute.reason}</p>
              </div>
              <div className="info-row">
                <label>Description</label>
                <p>{order.dispute.description}</p>
              </div>
              <div className="info-row">
                <label>Created</label>
                <p>{new Date(order.dispute.createdAt).toLocaleString()}</p>
              </div>
              <div className="info-row">
                <label>Auto-resolves</label>
                <p>{new Date(order.dispute.autoResolvesAt).toLocaleString()}</p>
              </div>
            </div>

            <div className="refund-info">
              <h3>💰 Refund Information</h3>
              <div className="refund-details">
                <div className="refund-row">
                  <span>Original Amount</span>
                  <span>${refundInfo.originalAmount}</span>
                </div>
                <div className="refund-row">
                  <span>Dispute Fee</span>
                  <span>-${refundInfo.disputeFee}</span>
                </div>
                <div className="refund-row total">
                  <span>Client Refund</span>
                  <span>${refundInfo.refundAmount}</span>
                </div>
              </div>
              <p className="text-small">
                Note: A $25 dispute fee is deducted from the refund to prevent abuse.
              </p>
            </div>

            {order.dispute.status === 'OPEN' && (
              <div className="dispute-actions">
                <p>Admin is reviewing this dispute. You will be notified of the decision.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dispute-page">
      <div className="container">
        <h1>⚠️ Open a Dispute</h1>
        
        <div className="card">
          <div className="order-summary">
            <h3>Order: {order.jobTitle}</h3>
            <p>Freelancer: {order.freelancerName}</p>
            <p>Amount: ${order.amount}</p>
          </div>

          <form>
            <div className="form-group">
              <label>Reason for Dispute</label>
              <select value={selectedReason} onChange={(e) => setSelectedReason(e.target.value)}>
                <option value="">-- Select Reason --</option>
                {DISPUTE_REASONS.map(reason => (
                  <option key={reason} value={reason}>{reason}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Detailed Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Explain the dispute in detail..."
                rows="6"
              />
            </div>

            <div className="dispute-fee-info">
              <h4>⚠️ Important Notice</h4>
              <p>
                A $25 dispute fee will be deducted from any refund. This fee helps prevent abuse.
                Disputes are resolved within 7 days.
              </p>
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="btn-danger"
                onClick={handleSubmitDispute}
                disabled={!selectedReason || !description.trim()}
              >
                Submit Dispute
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => navigate(`/order/${orderId}`)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
