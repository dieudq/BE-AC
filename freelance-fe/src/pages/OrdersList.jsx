import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/pages/orders-list.css';

export default function OrdersList({ orders }) {
  return (
    <div className="orders-list-page">
      <div className="container">
        <h1>📦 My Orders</h1>

        {orders.length > 0 ? (
          <div className="orders-table">
            <table>
              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Freelancer</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order.id}>
                    <td>{order.jobTitle}</td>
                    <td>{order.freelancerName}</td>
                    <td className="amount">${order.amount}</td>
                    <td>
                      <span className={`status-badge status-${order.status}`}>
                        {order.status}
                      </span>
                    </td>
                    <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td>
                      <Link to={`/order/${order.id}`} className="btn-link">
                        View Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="card">
            <p style={{ textAlign: 'center', color: '#999', padding: '40px' }}>
              No orders yet. <Link to="/jobs" style={{ color: '#667eea' }}>Browse jobs</Link> to create one!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
