import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/pages/wallet-login.css'

export default function WalletLogin() {
  const navigate = useNavigate()
  const [showModal, setShowModal] = useState(false)
  const [selectedWallet, setSelectedWallet] = useState(null)
  const [connecting, setConnecting] = useState(false)
  const [connected, setConnected] = useState(false)
  const [walletData, setWalletData] = useState(null)

  const wallets = [
    { id: 'metamask', name: 'MetaMask', icon: '🦊' },
    { id: 'walletconnect', name: 'WalletConnect', icon: '🔗' },
    { id: 'ledger', name: 'Ledger Live', icon: '💳' },
    { id: 'coinbase', name: 'Coinbase Wallet', icon: '💰' },
  ]

  const handleConnect = (wallet) => {
    setSelectedWallet(wallet.id)
    setConnecting(true)

    setTimeout(() => {
      const address = `0x${Math.random().toString(16).slice(2, 10)}...${Math.random().toString(16).slice(2, 6)}`
      const userData = {
        wallet: { address, connected: true, provider: wallet.id }
      }
      localStorage.setItem('wallet', JSON.stringify(userData.wallet))
      setWalletData(userData)
      setConnected(true)
      setConnecting(false)
      setShowModal(false)
    }, 1500)
  }

  const handleProceed = () => {
    if (connected) navigate('/dashboard')
  }

  return (
    <div className="wallet-login-container">
      {/* RIGHT - Vibrant */}
      <div className="wallet-bg">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* LEFT - Dark Content */}
      <div className="wallet-login-content">
        {!connected ? (
          <>
            <div className="hero-section">
              <div className="hero-icon">⛓️</div>
              <h1 className="hero-title">Connect Your Company To The World Of Blockchain</h1>
              <p className="hero-subtitle">Our platform offers a secure, efficient, and user-friendly experience for blockchain integration.</p>
              
              <div className="buttons-group">
                <button 
                  className="btn-connect-wallet"
                  onClick={() => setShowModal(true)}
                >
                  Get started
                </button>
                <button className="btn-play">▶</button>
              </div>
            </div>
          </>
        ) : (
          <div className="wallet-connected-card">
            <div className="success-icon">✅</div>
            <h2>Connected!</h2>
            <div className="connected-details">
              <div className="detail-item">
                <span className="detail-label">Provider:</span>
                <span className="detail-value">{selectedWallet.toUpperCase()}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Address:</span>
                <span className="detail-value">{walletData.wallet.address}</span>
              </div>
            </div>
            <button className="btn-proceed" onClick={handleProceed}>
              Enter Dashboard ✨
            </button>
          </div>
        )}
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="wallet-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="wallet-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            
            <div className="modal-header">
              <h2>Select Wallet</h2>
              <p>Choose a Web3 wallet to connect</p>
            </div>

            <div className="wallet-options">
              {wallets.map(wallet => (
                <button
                  key={wallet.id}
                  className={`wallet-option ${selectedWallet === wallet.id ? 'active' : ''}`}
                  onClick={() => handleConnect(wallet)}
                  disabled={connecting && selectedWallet !== wallet.id}
                >
                  <div className="wallet-option-icon">{wallet.icon}</div>
                  <div className="wallet-option-name">{wallet.name}</div>
                  {connecting && selectedWallet === wallet.id && (
                    <div className="spinner"></div>
                  )}
                </button>
              ))}
            </div>

            {connecting && <p className="connecting-text">🔄 Connecting...</p>}
          </div>
        </div>
      )}
    </div>
  )
}
