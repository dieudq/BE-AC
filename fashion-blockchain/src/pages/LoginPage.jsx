import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/pages/login-page.css'

export default function LoginPage() {
  const navigate = useNavigate()
  const [showRoles, setShowRoles] = useState(false)
  const [selectedRole, setSelectedRole] = useState(null)
  const [showWallets, setShowWallets] = useState(false)
  const [selectedWallet, setSelectedWallet] = useState(null)
  const [connecting, setConnecting] = useState(false)

  const roles = [
    { 
      id: 'consumer', 
      name: 'Consumer', 
      icon: '👤',
      description: 'Scan & track garment journey',
      color: '#7ECCC4'
    },
    { 
      id: 'supplier', 
      name: 'Brand / Supplier', 
      icon: '🏭',
      description: 'Upload production data',
      color: '#9B8DB8'
    },
    { 
      id: 'admin', 
      name: 'Admin / RMIT', 
      icon: '🔐',
      description: 'Compliance & analytics',
      color: '#CCAD7E'
    },
  ]

  const wallets = [
    { 
      id: 'metamask', 
      name: 'MetaMask', 
      icon: '🦊',
      description: 'Ethereum wallet'
    },
    { 
      id: 'okx', 
      name: 'OKX Wallet', 
      icon: '🟪',
      description: 'Multi-chain support'
    },
    { 
      id: 'phantom', 
      name: 'Phantom', 
      icon: '👻',
      description: 'Solana & Ethereum'
    },
  ]

  const handleRoleSelect = (role) => {
    setSelectedRole(role.id)
    setShowRoles(false)
    setShowWallets(true)
  }

  const handleConnect = (wallet) => {
    setSelectedWallet(wallet.id)
    setConnecting(true)

    setTimeout(() => {
      const address = `0x${Math.random().toString(16).slice(2, 10)}...${Math.random().toString(16).slice(2, 6)}`
      const userData = {
        wallet: { 
          address, 
          connected: true, 
          provider: wallet.id,
          role: selectedRole,
          connectedAt: new Date().toISOString()
        }
      }
      localStorage.setItem('wallet', JSON.stringify(userData.wallet))
      setConnecting(false)
      
      setTimeout(() => {
        navigate('/dashboard')
      }, 800)
    }, 1500)
  }

  return (
    <div className="login-page">
      {/* Background */}
      <div className="login-bg">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Content */}
      <div className="login-content">
        {!showRoles && !showWallets ? (
          // INTRO
          <div className="login-intro">
            <div className="intro-icon">⛓️</div>
            <h1 className="intro-title">Fashion Trace</h1>
            <p className="intro-subtitle">Blockchain Supply Chain Transparency</p>
            
            <div className="intro-description">
              <h3>🌍 Mission</h3>
              <p>Cradle-to-cradle traceability for ethical fashion. Track sustainability from farm to recycling.</p>
              
              <div className="features-list">
                <div className="feature">
                  <span className="feature-icon">✓</span>
                  <span className="feature-text">Complete supply chain visibility</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">✓</span>
                  <span className="feature-text">ESG & sustainability scoring</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">✓</span>
                  <span className="feature-text">Role-based access control</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">✓</span>
                  <span className="feature-text">Blockchain verified & immutable</span>
                </div>
              </div>
            </div>

            <button 
              className="btn-get-started"
              onClick={() => setShowRoles(true)}
            >
              Choose Your Role 🔐
            </button>
          </div>
        ) : showRoles ? (
          // ROLE SELECTION
          <div className="role-selection">
            <button 
              className="back-btn"
              onClick={() => setShowRoles(false)}
            >
              ← Back
            </button>

            <div className="role-header">
              <h2>Select Your Role</h2>
              <p>Choose how you'll use Fashion Trace</p>
            </div>

            <div className="roles-grid">
              {roles.map(role => (
                <button
                  key={role.id}
                  className="role-card"
                  style={{ borderColor: role.color }}
                  onClick={() => handleRoleSelect(role)}
                >
                  <div className="role-icon">{role.icon}</div>
                  <div className="role-name">{role.name}</div>
                  <div className="role-desc">{role.description}</div>
                  <div className="role-dot" style={{ backgroundColor: role.color }}></div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          // WALLET SELECTION
          <div className="wallet-selection">
            <button 
              className="back-btn"
              onClick={() => {
                setShowWallets(false)
                setShowRoles(true)
              }}
            >
              ← Back
            </button>

            <div className="wallet-header">
              <h2>Connect Wallet</h2>
              <p>Role: <strong style={{ color: roles.find(r => r.id === selectedRole)?.color }}>
                {roles.find(r => r.id === selectedRole)?.name}
              </strong></p>
            </div>

            <div className="wallets-grid">
              {wallets.map(wallet => (
                <button
                  key={wallet.id}
                  className={`wallet-card ${selectedWallet === wallet.id ? 'active' : ''}`}
                  onClick={() => handleConnect(wallet)}
                  disabled={connecting && selectedWallet !== wallet.id}
                >
                  <div className="wallet-icon">{wallet.icon}</div>
                  <div className="wallet-info-box">
                    <div className="wallet-name">{wallet.name}</div>
                    <div className="wallet-desc">{wallet.description}</div>
                  </div>
                  
                  {connecting && selectedWallet === wallet.id && (
                    <div className="wallet-connecting">
                      <div className="spinner"></div>
                      <div className="connecting-text">Connecting...</div>
                    </div>
                  )}
                </button>
              ))}
            </div>

            <div className="wallet-info">
              <p>🔒 Your wallet is secure. We never access your private keys.</p>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="login-footer">
        <p>© 2026 Fashion Trace - Powered by Blockchain Technology</p>
      </div>
    </div>
  )
}
