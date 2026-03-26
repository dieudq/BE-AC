import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/pages/login.css'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    // Simulate login
    setTimeout(() => {
      if (email && password) {
        localStorage.setItem('user', JSON.stringify({ 
          email, 
          name: email.split('@')[0],
          role: 'user'
        }))
        navigate('/wallet')
      } else {
        setError('Please enter email and password')
      }
      setLoading(false)
    }, 1000)
  }

  return (
    <div className="login-container">
      {/* Animated Background */}
      <div className="login-bg">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Login Card */}
      <div className="login-card">
        {/* Logo & Title */}
        <div className="login-header">
          <div className="logo">⛓️</div>
          <h1>Fashion Trace</h1>
          <p className="subtitle">Blockchain Transparency for Ethical Fashion</p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="your.email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="btn-primary btn-login" disabled={loading}>
            {loading ? (
              <>
                <span className="animate-pulse">●</span> Connecting...
              </>
            ) : (
              '🔐 Login'
            )}
          </button>
        </form>

        {/* Demo Credentials */}
        <div className="demo-section">
          <p className="demo-label">Demo Accounts:</p>
          <div className="demo-buttons">
            <button 
              onClick={() => { setEmail('consumer@demo.com'); setPassword('demo123') }}
              className="demo-btn"
            >
              👤 Consumer
            </button>
            <button 
              onClick={() => { setEmail('supplier@demo.com'); setPassword('demo123') }}
              className="demo-btn"
            >
              🏭 Supplier
            </button>
            <button 
              onClick={() => { setEmail('brand@demo.com'); setPassword('demo123') }}
              className="demo-btn"
            >
              🏢 Brand
            </button>
            <button 
              onClick={() => { setEmail('auditor@demo.com'); setPassword('demo123') }}
              className="demo-btn"
            >
              ✅ Auditor
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="login-footer">
          <p>Don't have an account? <a href="#">Sign up</a></p>
          <p className="privacy"><small>By logging in, you agree to our <a href="#">Terms & Privacy</a></small></p>
        </div>
      </div>

      {/* Side Panel - Info */}
      <div className="login-info">
        <div className="info-content">
          <h2>🌍 Transparent Fashion Supply Chain</h2>
          <ul className="info-list">
            <li>✓ Track products from raw material to consumer</li>
            <li>✓ Verify ethical & sustainable practices</li>
            <li>✓ Immutable blockchain records</li>
            <li>✓ Real-time supply chain visibility</li>
          </ul>
          <div className="info-stats">
            <div className="stat">
              <div className="stat-number">500K+</div>
              <div className="stat-label">Products Tracked</div>
            </div>
            <div className="stat">
              <div className="stat-number">150+</div>
              <div className="stat-label">Certified Suppliers</div>
            </div>
            <div className="stat">
              <div className="stat-number">98%</div>
              <div className="stat-label">Verified Ethical</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
