import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';

// ==================== MOCK DATA ====================
const mockUser = {
  id: 'user_1',
  name: 'John Doe',
  wallet: '0x742d35Cc6634C0532925a3b844Bc9e7595f42bE',
  isClient: true,
  isFreelancer: true,
  kycStatus: 'APPROVED',
  rating: 4.8,
};

const mockFreelancers = [
  {
    id: 'freelancer_1',
    name: 'Alice Design',
    avatar: '👩‍💼',
    rating: 4.9,
    price: 50,
    skills: ['UI Design', 'Figma'],
  },
  {
    id: 'freelancer_2',
    name: 'Bob Dev',
    avatar: '👨‍💻',
    rating: 4.7,
    price: 100,
    skills: ['React', 'Node.js'],
  },
];

const mockJobs = [
  {
    id: 'job_1',
    title: 'Website Design',
    description: 'Design a modern landing page',
    budget: 500,
    category: 'Design',
    tier: 'STANDARD',
    status: 'OPEN',
  },
  {
    id: 'job_2',
    title: 'API Development',
    description: 'Build REST API with Node.js',
    budget: 1000,
    category: 'Development',
    tier: 'PREMIUM',
    status: 'OPEN',
  },
];

// ==================== UTILITIES ====================
const generateHash = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return 'hash_' + Math.abs(hash).toString(16);
};

const calculateFees = (price, tier = 'STANDARD') => {
  const feeRates = {
    STANDARD: 0.2,
    PREMIUM: 0.15,
    DELUXE: 0.1,
  };
  
  const freelancerFeeRate = feeRates[tier];
  const clientFeeRate = 0.05;
  
  const freelancerFee = price * freelancerFeeRate;
  const clientFee = price * clientFeeRate;
  
  return {
    basePrice: price,
    freelancerFee: Math.round(freelancerFee * 100) / 100,
    clientFee: Math.round(clientFee * 100) / 100,
    freelancerGets: Math.round((price - freelancerFee) * 100) / 100,
    clientPays: Math.round((price + clientFee) * 100) / 100,
    platformRevenue: Math.round((freelancerFee + clientFee) * 100) / 100,
  };
};

// ==================== MAIN APP ====================
export default function App() {
  const [orders, setOrders] = useState([]);
  const [currentUser, setCurrentUser] = useState(mockUser);

  useEffect(() => {
    // Load orders from localStorage
    const saved = localStorage.getItem('orders');
    if (saved) setOrders(JSON.parse(saved));
  }, []);

  useEffect(() => {
    // Save orders to localStorage
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  return (
    <Router>
      <div className="app">
        <Header user={currentUser} />
        <Routes>
          <Route path="/" element={<JobsMarketplace setOrders={setOrders} />} />
          <Route path="/jobs/:jobId" element={<JobDetail setOrders={setOrders} />} />
          <Route path="/orders" element={<OrdersList orders={orders} setOrders={setOrders} />} />
          <Route path="/order/:orderId" element={<OrderDetail orders={orders} setOrders={setOrders} />} />
          <Route path="/disputes" element={<DisputeCenter orders={orders} setOrders={setOrders} />} />
          <Route path="/profile" element={<Profile user={currentUser} />} />
        </Routes>
      </div>
    </Router>
  );
}

// ==================== HEADER ====================
function Header({ user }) {
  return (
    <header className="header">
      <div className="container">
        <div className="logo">🚀 Freelance Web3</div>
        <nav>
          <a href="/">Jobs</a>
          <a href="/orders">Orders</a>
          <a href="/disputes">Disputes</a>
          <a href="/profile">Profile</a>
        </nav>
        <div className="user-info">
          <span>{user.name}</span>
          <span className="wallet">{user.wallet.slice(0, 6)}...{user.wallet.slice(-4)}</span>
        </div>
      </div>
    </header>
  );
}

// ==================== JOBS MARKETPLACE ====================
function JobsMarketplace({ setOrders }) {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="container">
        <h1>💼 Available Jobs</h1>
        <div className="jobs-grid">
          {mockJobs.map((job) => (
            <div key={job.id} className="job-card">
              <h3>{job.title}</h3>
              <p>{job.description}</p>
              <div className="job-meta">
                <span className="category">{job.category}</span>
                <span className="tier">{job.tier}</span>
              </div>
              <div className="job-price">${job.budget}</div>
              <button 
                className="btn-primary"
                onClick={() => navigate(`/jobs/${job.id}`)}
              >
                View & Bid
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==================== JOB DETAIL & BIDDING ====================
function JobDetail({ setOrders }) {
  const navigate = useNavigate();
  const [selectedFreelancer, setSelectedFreelancer] = useState(null);
  const [isCreatingOrder, setIsCreatingOrder] = useState(false);

  const handleCreateOrder = (freelancer) => {
    const job = mockJobs[0]; // First job for demo
    const fees = calculateFees(job.budget, job.tier);
    
    const newOrder = {
      id: 'order_' + Date.now(),
      jobId: job.id,
      jobTitle: job.title,
      clientId: 'user_1',
      freelancerId: freelancer.id,
      freelancerName: freelancer.name,
      amount: job.budget,
      status: 'PENDING_PAYMENT',
      fees,
      createdAt: new Date().toISOString(),
      escrowHash: generateHash(job.title + freelancer.id + Date.now()),
      txHash: null,
      timeline: [
        { status: 'PENDING_PAYMENT', date: new Date().toISOString(), message: 'Waiting for payment' }
      ],
      hasDispute: false,
      revisions: [],
    };

    setOrders((prev) => [...prev, newOrder]);
    navigate(`/order/${newOrder.id}`);
  };

  return (
    <div className="page">
      <div className="container">
        <div className="job-detail">
          <div className="job-info">
            <h1>{mockJobs[0].title}</h1>
            <p>{mockJobs[0].description}</p>
            <div className="price-card">
              <div className="price-main">${mockJobs[0].budget}</div>
              <div className="price-details">
                <p>Tier: {mockJobs[0].tier}</p>
                {(() => {
                  const fees = calculateFees(mockJobs[0].budget, mockJobs[0].tier);
                  return (
                    <>
                      <p>Client Pays: ${fees.clientPays}</p>
                      <p>Freelancer Gets: ${fees.freelancerGets}</p>
                      <p>Platform Fee: ${fees.platformRevenue}</p>
                    </>
                  );
                })()}
              </div>
            </div>
          </div>

          <div className="freelancers-section">
            <h2>Select a Freelancer</h2>
            <div className="freelancers-list">
              {mockFreelancers.map((freelancer) => (
                <div 
                  key={freelancer.id} 
                  className={`freelancer-card ${selectedFreelancer?.id === freelancer.id ? 'selected' : ''}`}
                  onClick={() => setSelectedFreelancer(freelancer)}
                >
                  <div className="freelancer-header">
                    <span className="avatar">{freelancer.avatar}</span>
                    <div>
                      <h4>{freelancer.name}</h4>
                      <div className="rating">⭐ {freelancer.rating}</div>
                    </div>
                  </div>
                  <div className="freelancer-skills">
                    {freelancer.skills.map((skill) => (
                      <span key={skill} className="skill-badge">{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {selectedFreelancer && (
              <button 
                className="btn-primary large"
                onClick={() => handleCreateOrder(selectedFreelancer)}
              >
                Create Order with {selectedFreelancer.name}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== ORDERS LIST ====================
function OrdersList({ orders, setOrders }) {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="container">
        <h1>📦 My Orders</h1>
        {orders.length === 0 ? (
          <p className="empty">No orders yet. <a href="/">Browse jobs</a></p>
        ) : (
          <div className="orders-table">
            {orders.map((order) => (
              <div key={order.id} className="order-row">
                <div className="order-info">
                  <h3>{order.jobTitle}</h3>
                  <p>{order.freelancerName}</p>
                  <span className={`status status-${order.status}`}>{order.status}</span>
                </div>
                <div className="order-price">${order.amount}</div>
                <button 
                  className="btn-secondary"
                  onClick={() => navigate(`/order/${order.id}`)}
                >
                  View
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ==================== ORDER DETAIL (MAIN FLOW) ====================
function OrderDetail({ orders, setOrders }) {
  const { orderId } = new URLSearchParams(window.location.search);
  const order = orders.find((o) => o.id === orderId || window.location.pathname.includes(orderId));
  const navigate = useNavigate();

  if (!order) return <div className="page"><p>Order not found</p></div>;

  const handlePayment = () => {
    // Simulate payment
    const updatedOrder = { ...order };
    updatedOrder.status = 'PAYMENT_CONFIRMED';
    updatedOrder.txHash = generateHash('tx_' + Date.now());
    updatedOrder.timeline.push({
      status: 'PAYMENT_CONFIRMED',
      date: new Date().toISOString(),
      message: 'Payment locked in escrow',
    });
    
    setOrders((prev) => prev.map((o) => o.id === orderId ? updatedOrder : o));
  };

  const handleStartWork = () => {
    const updatedOrder = { ...order };
    updatedOrder.status = 'IN_PROGRESS';
    updatedOrder.timeline.push({
      status: 'IN_PROGRESS',
      date: new Date().toISOString(),
      message: 'Freelancer started working',
    });
    setOrders((prev) => prev.map((o) => o.id === orderId ? updatedOrder : o));
  };

  const handleSubmit = () => {
    const updatedOrder = { ...order };
    updatedOrder.status = 'SUBMITTED';
    updatedOrder.timeline.push({
      status: 'SUBMITTED',
      date: new Date().toISOString(),
      message: 'Work submitted for review',
    });
    setOrders((prev) => prev.map((o) => o.id === orderId ? updatedOrder : o));
  };

  const handleApprove = () => {
    const updatedOrder = { ...order };
    updatedOrder.status = 'COMPLETED';
    updatedOrder.timeline.push({
      status: 'COMPLETED',
      date: new Date().toISOString(),
      message: 'Payment released to freelancer',
    });
    setOrders((prev) => prev.map((o) => o.id === orderId ? updatedOrder : o));
  };

  const handleRequestRevision = () => {
    const updatedOrder = { ...order };
    updatedOrder.status = 'REVISION_REQUESTED';
    updatedOrder.revisions.push({
      id: 'rev_' + Date.now(),
      reason: 'Please adjust the color scheme',
      date: new Date().toISOString(),
    });
    updatedOrder.timeline.push({
      status: 'REVISION_REQUESTED',
      date: new Date().toISOString(),
      message: 'Revision requested',
    });
    setOrders((prev) => prev.map((o) => o.id === orderId ? updatedOrder : o));
  };

  const handleDispute = () => {
    navigate(`/disputes?orderId=${orderId}`);
  };

  return (
    <div className="page">
      <div className="container">
        <div className="order-detail">
          <div className="order-header">
            <h1>{order.jobTitle}</h1>
            <span className={`status status-${order.status}`}>{order.status}</span>
          </div>

          <div className="order-grid">
            <div className="order-main">
              {/* Order Info */}
              <section className="card">
                <h3>Order Information</h3>
                <div className="info-grid">
                  <div>
                    <label>Client</label>
                    <p>John Doe</p>
                  </div>
                  <div>
                    <label>Freelancer</label>
                    <p>{order.freelancerName}</p>
                  </div>
                  <div>
                    <label>Job Title</label>
                    <p>{order.jobTitle}</p>
                  </div>
                  <div>
                    <label>Amount</label>
                    <p>${order.amount}</p>
                  </div>
                </div>
              </section>

              {/* Fee Breakdown */}
              <section className="card">
                <h3>💰 Fee Breakdown</h3>
                <div className="fee-table">
                  <div className="fee-row">
                    <span>Base Price</span>
                    <span>${order.fees.basePrice}</span>
                  </div>
                  <div className="fee-row">
                    <span>Client Fee (5%)</span>
                    <span>-${order.fees.clientFee}</span>
                  </div>
                  <div className="fee-row">
                    <span>Freelancer Commission</span>
                    <span>-${order.fees.freelancerFee}</span>
                  </div>
                  <div className="fee-row total">
                    <span>Client Pays</span>
                    <span className="highlight">${order.fees.clientPays}</span>
                  </div>
                  <div className="fee-row total">
                    <span>Freelancer Gets</span>
                    <span className="highlight">${order.fees.freelancerGets}</span>
                  </div>
                  <div className="fee-row total">
                    <span>Platform Revenue</span>
                    <span className="highlight">${order.fees.platformRevenue}</span>
                  </div>
                </div>
              </section>

              {/* Actions Based on Status */}
              <section className="card">
                <h3>Actions</h3>
                <div className="actions">
                  {order.status === 'PENDING_PAYMENT' && (
                    <>
                      <button className="btn-primary" onClick={handlePayment}>
                        💳 Lock Payment in Escrow
                      </button>
                      <p className="info-text">
                        <strong>Escrow Hash:</strong> {order.escrowHash}
                      </p>
                    </>
                  )}

                  {order.status === 'PAYMENT_CONFIRMED' && (
                    <>
                      <button className="btn-primary" onClick={handleStartWork}>
                        ✅ Start Work
                      </button>
                      <p className="info-text">
                        <strong>TX Hash:</strong> {order.txHash}
                      </p>
                    </>
                  )}

                  {order.status === 'IN_PROGRESS' && (
                    <button className="btn-secondary" disabled>
                      ⏳ Work in Progress...
                    </button>
                  )}

                  {order.status === 'IN_PROGRESS' && (
                    <button className="btn-primary" onClick={handleSubmit}>
                      📤 Submit Work
                    </button>
                  )}

                  {order.status === 'SUBMITTED' && (
                    <>
                      <button className="btn-primary" onClick={handleApprove}>
                        ✨ Approve & Release Payment
                      </button>
                      <button className="btn-secondary" onClick={handleRequestRevision}>
                        🔄 Request Revision
                      </button>
                      <button className="btn-danger" onClick={handleDispute}>
                        ⚠️ Open Dispute
                      </button>
                    </>
                  )}

                  {order.status === 'REVISION_REQUESTED' && (
                    <p className="info-text">Revision requested. Waiting for freelancer...</p>
                  )}

                  {order.status === 'COMPLETED' && (
                    <p className="success-text">✅ Order completed!</p>
                  )}
                </div>
              </section>

              {/* Revisions */}
              {order.revisions.length > 0 && (
                <section className="card">
                  <h3>📝 Revisions</h3>
                  {order.revisions.map((rev) => (
                    <div key={rev.id} className="revision-item">
                      <p><strong>Reason:</strong> {rev.reason}</p>
                      <p className="date">{new Date(rev.date).toLocaleString()}</p>
                    </div>
                  ))}
                </section>
              )}
            </div>

            {/* Timeline Sidebar */}
            <div className="order-sidebar">
              <section className="card timeline">
                <h3>📋 Timeline</h3>
                <div className="timeline-items">
                  {order.timeline.map((item, idx) => (
                    <div key={idx} className="timeline-item">
                      <div className="timeline-dot"></div>
                      <div>
                        <p className="status">{item.status}</p>
                        <p className="date">{new Date(item.date).toLocaleString()}</p>
                        <p className="message">{item.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {order.status === 'COMPLETED' && (
                <section className="card">
                  <h3>⭐ Rate This Order</h3>
                  <RatingForm orderId={orderId} />
                </section>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== RATING COMPONENT ====================
function RatingForm({ orderId }) {
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Rating submitted:', { orderId, rating, feedback, hash: generateHash(feedback + rating) });
    setSubmitted(true);
  };

  if (submitted) {
    return <p className="success-text">✅ Rating submitted!</p>;
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="rating-stars">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={`star ${rating >= star ? 'active' : ''}`}
            onClick={() => setRating(star)}
          >
            ⭐
          </span>
        ))}
      </div>
      <textarea
        placeholder="Share your feedback..."
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        rows="3"
      />
      <button className="btn-primary" disabled={rating === 0}>
        Submit Rating
      </button>
    </form>
  );
}

// ==================== DISPUTE CENTER ====================
function DisputeCenter({ orders, setOrders }) {
  const searchParams = new URLSearchParams(window.location.search);
  const orderId = searchParams.get('orderId');
  const [selectedReason, setSelectedReason] = useState('');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const reasons = [
    'QUALITY_ISSUE',
    'NON_DELIVERY',
    'INCOMPLETE_WORK',
    'MISCOMMUNICATION',
    'OTHER',
  ];

  const handleSubmitDispute = () => {
    if (!selectedReason || !description) return;

    const updatedOrder = orders.find((o) => o.id === orderId);
    if (updatedOrder) {
      updatedOrder.hasDispute = true;
      updatedOrder.status = 'DISPUTED';
      updatedOrder.dispute = {
        id: 'dispute_' + Date.now(),
        reason: selectedReason,
        description,
        status: 'OPEN',
        createdAt: new Date().toISOString(),
        autoResolvesAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      };

      setOrders((prev) => prev.map((o) => o.id === orderId ? updatedOrder : o));
      setSubmitted(true);
    }
  };

  const order = orders.find((o) => o.id === orderId);

  return (
    <div className="page">
      <div className="container">
        <h1>⚠️ Dispute Center</h1>

        {order && !order.hasDispute ? (
          <div className="card">
            <h2>Open a Dispute for Order: {order.jobTitle}</h2>

            <div className="form-group">
              <label>Select Reason</label>
              <select value={selectedReason} onChange={(e) => setSelectedReason(e.target.value)}>
                <option value="">-- Select Reason --</option>
                {reasons.map((reason) => (
                  <option key={reason} value={reason}>{reason}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Explain why you're opening this dispute..."
                rows="5"
              />
            </div>

            <button 
              className="btn-danger" 
              onClick={handleSubmitDispute}
              disabled={!selectedReason || !description}
            >
              Open Dispute
            </button>
          </div>
        ) : order?.hasDispute ? (
          <div className="card">
            <h2>Dispute Details</h2>
            <div className="dispute-info">
              <p><strong>Status:</strong> {order.dispute.status}</p>
              <p><strong>Reason:</strong> {order.dispute.reason}</p>
              <p><strong>Description:</strong> {order.dispute.description}</p>
              <p><strong>Created:</strong> {new Date(order.dispute.createdAt).toLocaleString()}</p>
              <p><strong>Auto-resolves:</strong> {new Date(order.dispute.autoResolvesAt).toLocaleString()}</p>
              <p className="info-text">Dispute fee: $25 will be deducted from refund</p>
            </div>

            {order.dispute.status === 'OPEN' && (
              <div className="dispute-actions">
                <button className="btn-primary">Admin Review</button>
              </div>
            )}
          </div>
        ) : (
          <p>No order found</p>
        )}
      </div>
    </div>
  );
}

// ==================== PROFILE ====================
function Profile({ user }) {
  return (
    <div className="page">
      <div className="container">
        <div className="profile-card">
          <h1>👤 {user.name}</h1>
          <div className="profile-info">
            <div>
              <label>Wallet</label>
              <p>{user.wallet}</p>
            </div>
            <div>
              <label>Role</label>
              <p>{user.isClient && user.isFreelancer ? 'Client & Freelancer' : user.isClient ? 'Client' : 'Freelancer'}</p>
            </div>
            <div>
              <label>KYC Status</label>
              <span className="badge-success">{user.kycStatus}</span>
            </div>
            <div>
              <label>Rating</label>
              <p>⭐ {user.rating}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
