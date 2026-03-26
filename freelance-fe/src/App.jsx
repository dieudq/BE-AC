import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Home from './pages/Home';
import BrowseJobs from './pages/BrowseJobs';
import JobDetail from './pages/JobDetail';
import CreateJob from './pages/CreateJob';
import MyJobs from './pages/MyJobs';
import JobBids from './pages/JobBids';
import OrdersList from './pages/OrdersList';
import OrderDetail from './pages/OrderDetail';
import DisputeCenter from './pages/DisputeCenter';
import Profile from './pages/Profile';
import { getMockJobs, getMockFreelancers, getMockOrders, getMockUser, getMockCreatedJobs, getMockBids } from './utils/mock-data';
import './index.css';
import './components/Layout/Header.css';

export default function App() {
  const [user] = useState(getMockUser());
  const [orders, setOrders] = useState([]);

  // Load orders on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('freelance_orders');
      if (saved) {
        const parsed = JSON.parse(saved);
        setOrders(Array.isArray(parsed) ? parsed : []);
      } else {
        const mockOrders = getMockOrders();
        setOrders(mockOrders);
        localStorage.setItem('freelance_orders', JSON.stringify(mockOrders));
      }
    } catch (error) {
      console.error('Error loading orders:', error);
      const mockOrders = getMockOrders();
      setOrders(mockOrders);
      localStorage.setItem('freelance_orders', JSON.stringify(mockOrders));
    }
  }, []);

  // Initialize created_jobs on first load
  useEffect(() => {
    try {
      const saved = localStorage.getItem('created_jobs');
      if (!saved) {
        const mockJobs = getMockCreatedJobs();
        localStorage.setItem('created_jobs', JSON.stringify(mockJobs));
      }
    } catch (error) {
      console.error('Error initializing created_jobs:', error);
    }
  }, []);

  // Initialize bids on first load
  useEffect(() => {
    try {
      const saved = localStorage.getItem('bids');
      if (!saved) {
        const mockBids = getMockBids();
        localStorage.setItem('bids', JSON.stringify(mockBids));
      }
    } catch (error) {
      console.error('Error initializing bids:', error);
    }
  }, []);

  return (
    <Router>
      <div className="app">
        <Header user={user} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            
            {/* SHARED - FREELANCER & CLIENT */}
            <Route path="/browse-jobs" element={<BrowseJobs user={user} />} />
            <Route path="/jobs/:jobId" element={<JobDetail orders={orders} setOrders={(newOrders) => {
              setOrders(newOrders);
              localStorage.setItem('freelance_orders', JSON.stringify(newOrders));
            }} />} />
            <Route path="/my-jobs" element={<MyJobs user={user} />} />
            <Route path="/job-bids/:jobId" element={<JobBids user={user} />} />
            <Route path="/create-job" element={<CreateJob user={user} />} />
            
            {/* ORDERS & DISPUTES */}
            <Route path="/orders" element={<OrdersList orders={orders} />} />
            <Route path="/order/:orderId" element={<OrderDetail orders={orders} setOrders={(newOrders) => {
              setOrders(newOrders);
              localStorage.setItem('freelance_orders', JSON.stringify(newOrders));
            }} />} />
            <Route path="/disputes" element={<DisputeCenter orders={orders} setOrders={(newOrders) => {
              setOrders(newOrders);
              localStorage.setItem('freelance_orders', JSON.stringify(newOrders));
            }} />} />
            <Route path="/profile" element={<Profile user={user} />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
