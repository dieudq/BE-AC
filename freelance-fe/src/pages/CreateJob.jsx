import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/pages/create-job.css';

const CATEGORIES = ['Design', 'Development', 'Writing', 'Marketing'];
const TIERS = ['STANDARD', 'PREMIUM', 'DELUXE'];

export default function CreateJob({ user }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Design',
    tier: 'STANDARD',
    budget: 500,
    timeline: '7-10 days',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'budget' ? parseInt(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.description || !formData.budget) {
      alert('Please fill in all required fields');
      return;
    }

    const newJob = {
      id: `job_created_${Date.now()}`,
      ...formData,
      createdBy: user.id,
      status: 'ACTIVE',
      createdAt: new Date().toISOString(),
      bids: [],
    };

    // Save to localStorage
    const savedJobs = localStorage.getItem('created_jobs');
    const jobs = savedJobs ? JSON.parse(savedJobs) : [];
    jobs.push(newJob);
    localStorage.setItem('created_jobs', JSON.stringify(jobs));

    // Update user
    const updatedUser = {
      ...user,
      createdJobs: [...(user.createdJobs || []), newJob.id],
    };
    // Note: user state not updated in this version (no setUser)

    alert('Job created successfully!');
    navigate('/my-jobs');
  };

  return (
    <div className="create-job-page">
      <div className="container">
        <h1>📝 Create a New Job</h1>

        <div className="card create-job-form">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Job Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Design Modern Website UI"
                required
              />
            </div>

            <div className="form-group">
              <label>Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe what you need..."
                rows="6"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Category</label>
                <select name="category" value={formData.category} onChange={handleChange}>
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Tier</label>
                <select name="tier" value={formData.tier} onChange={handleChange}>
                  {TIERS.map(tier => (
                    <option key={tier} value={tier}>{tier}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Budget ($) *</label>
                <input
                  type="number"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  min="100"
                  required
                />
              </div>

              <div className="form-group">
                <label>Timeline</label>
                <input
                  type="text"
                  name="timeline"
                  value={formData.timeline}
                  onChange={handleChange}
                  placeholder="e.g., 7-10 days"
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary large">
                ✅ Create Job
              </button>
              <button type="button" className="btn-secondary large" onClick={() => navigate('/')}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
