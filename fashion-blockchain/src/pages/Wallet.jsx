import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/pages/wallet.css'

export default function Wallet() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const [selectedWallet, setSelectedWallet] = useState(null)
  const [connecting, setConnecting] = useState(false)
  const [connected, setConnected] = useState(false)
  const [walletAddress, setWalletAddress] = useState('')

  const wallets = [
    {
      id: 'metamask',
      name: 'MetaMask',
      icon: '🦊',
      description: 'Connect to Ethereum/Polygon networks',
      chainSupport: 'Ethereum, Polygon, Arbitrum',
    },
    {
      id: 'walletconnect',
      name: 'WalletConnect',
      icon: '🔗',
      description: 'Universal wallet protocol',
      chainSupport: 'Multi-chain support',
    },
    {
      id: 'ledger',
      name: 'Ledger Live',
      icon: '💳',
      description: 'Hardware wallet connection',
      chainSupport: 'Ethereum, Polygon',
    },
    {
      id: 'coinbase',
      name: 'Coinbase Wallet',
      icon: '💰',
      description: "Coinbase's wallet solution",
      chainSupport: 'Ethereum, Polygon',
    },
  ]

  const handleConnect = (wallet) => {
    setSelectedWallet(wallet.id)
    setConnecting(true)

    // Simulate wallet connection
    setTimeout(() => {
      const address = `0x${Math.random().toString(16).slice(2, 10)}...${Math.random().toString(16).slice(2, 6)}`
      setWalletAddress(address)
      setConnected(true)
      setConnecting(false)
    }, 1500)
  }

  const handleSkip = () => {
    localStorage.setItem('wallet', JSON.stringify({ 
      address: 'demo_mode',
      connected: false 
    }))
    navigate('/dashboard')
  }

  const handleProceed = () => {
    if (connected) {
      localStorage.setItem('wallet', JSON.stringify({ 
        address: walletAddress, 
        connected: true,
        provider: selectedWallet
      }))
      navigate('/dashboard')
    }
  }

  return (
    <div className="wallet-container">
      {/* Background Blobs */}
      <div className="wallet-bg">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Content */}
      <div className="wallet-content">
        {/* Header */}
        <div className="wallet-header">
          <button className="btn-back" onClick={() => navigate('/login')}>
            ← Back
          </button>
          <h1>🔐 Connect Wallet</h1>
          <p className="user-greeting">Welcome, <strong>{user.name}</strong></p>
        </div>

        {/* Main Section */}
        <div className="wallet-main">
          {connected ? (
            /* Connected State */
            <div className="wallet-connected-card">
              <div className="success-icon">✅</div>
              <h2>Wallet Connected!</h2>
              <div className="connected-details">
                <div className="detail-item">
                  <span className="detail-label">Provider:</span>
                  <span className="detail-value">{selectedWallet.toUpperCase()}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Address:</span>
                  <span className="detail-value detail-address">{walletAddress}</span>
                </div>
              </div>
              <p className="connected-message">
                Your blockchain wallet is now connected to Fashion Trace. All transactions will be recorded immutably.
              </p>
              <button className="btn-primary btn-proceed" onClick={handleProceed}>
                ✨ Continue to Dashboard
              </button>
            </div>
          ) : (
            /* Wallet Selection */
            <>
              <div className="wallet-selector">
                <h2>Select a Wallet Provider</h2>
                <p className="selector-subtitle">Choose your preferred blockchain wallet to connect</p>

                <div className="wallets-grid">
                  {wallets.map(wallet => (
                    <div
                      key={wallet.id}
                      className={`wallet-card ${selectedWallet === wallet.id ? 'selected' : ''}`}
                      onClick={() => handleConnect(wallet)}
                    >
                      <div className="wallet-icon">{wallet.icon}</div>
                      <h3>{wallet.name}</h3>
                      <p className="wallet-desc">{wallet.description}</p>
                      <div className="wallet-chain">{wallet.chainSupport}</div>
                      {connecting && selectedWallet === wallet.id && (
                        <div className="connecting-indicator">
                          <span className="spinner"></span>
                          Connecting...
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Alternative Option */}
              <div className="wallet-alternative">
                <p>Don't have a wallet?</p>
                <button className="btn-secondary" onClick={handleSkip}>
                  🧪 Continue in Demo Mode
                </button>
              </div>
            </>
          )}
        </div>

        {/* Info Cards */}
        <div className="wallet-info">
          <div className="info-card">
            <div className="info-icon">🔒</div>
            <h4>Secure & Private</h4>
            <p>Your private keys never leave your device. We only access read-only data.</p>
          </div>
          <div className="info-card">
            <div className="info-icon">⛓️</div>
            <h4>Blockchain Verified</h4>
            <p>All transactions are recorded on the blockchain for complete transparency.</p>
          </div>
          <div className="info-card">
            <div className="info-icon">🌐</div>
            <h4>Multi-Chain Support</h4>
            <p>Works with Ethereum, Polygon, and other EVM-compatible chains.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
