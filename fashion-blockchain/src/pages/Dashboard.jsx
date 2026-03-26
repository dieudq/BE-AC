import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/pages/dashboard-v2.css'

export default function Dashboard() {
  const navigate = useNavigate()
  const [wallet, setWallet] = useState(null)
  const [activeTab, setActiveTab] = useState('scan')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [scannedProduct, setScannedProduct] = useState(null)

  useEffect(() => {
    const storedWallet = localStorage.getItem('wallet')
    if (!storedWallet) {
      navigate('/')
    } else {
      setWallet(JSON.parse(storedWallet))
    }
  }, [navigate])

  if (!wallet) return null

  const menuItems = [
    { id: 'scan', label: 'Scan Product', icon: '📱', available: true },
    { id: 'track', label: 'Track Journey', icon: '🗺️', available: scannedProduct !== null },
    { id: 'score', label: 'Sustainability', icon: '🌱', available: scannedProduct !== null },
    { id: 'recycle', label: 'Recycling Guide', icon: '♻️', available: true },
    { id: 'products', label: 'My Scans', icon: '📋', available: true },
  ]

  const handleScan = (productId) => {
    setScannedProduct({
      id: productId,
      name: 'Organic Cotton T-Shirt',
      brand: 'Ethical Threads Co.',
      sku: 'ECO-OC-WHITE-M',
      batch: 'BTH-2026-03-001',
      color: 'White',
      size: 'Medium',
      price: '$24.99'
    })
    setActiveTab('track')
  }

  return (
    <div className="dashboard-v2">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <div className="logo-compact">
            <span>⛓️</span>
            {sidebarOpen && <span>Fashion Trace</span>}
          </div>
          <button className="toggle-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? '◀' : '▶'}
          </button>
        </div>

        <nav className="sidebar-menu">
          {menuItems.map(item => item.available && (
            <button
              key={item.id}
              className={`menu-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
              title={sidebarOpen ? '' : item.label}
            >
              <span className="menu-icon">{item.icon}</span>
              {sidebarOpen && <span className="menu-label">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="menu-item logout" onClick={() => {
            localStorage.removeItem('wallet')
            navigate('/')
          }}>
            <span className="menu-icon">🚪</span>
            {sidebarOpen && <span className="menu-label">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Top Bar */}
        <div className="topbar">
          <h1 className="page-title">
            {menuItems.find(m => m.id === activeTab)?.icon} {menuItems.find(m => m.id === activeTab)?.label}
          </h1>

          <div className="topbar-right">
            <div className="role-badge">
              <span className="role-dot" style={{ backgroundColor: '#7ECCC4' }}></span>
              <span>Consumer</span>
            </div>
            <div className="wallet-badge">
              💳 {wallet.address}
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="content-area">
          {activeTab === 'scan' && <ScanTab onScan={handleScan} />}
          {activeTab === 'track' && scannedProduct && <TrackTab product={scannedProduct} />}
          {activeTab === 'score' && scannedProduct && <ScoreTab product={scannedProduct} />}
          {activeTab === 'recycle' && <RecycleTab />}
          {activeTab === 'products' && <ProductsTab />}
        </div>
      </main>
    </div>
  )
}

/* ===== TABS ===== */
function ScanTab({ onScan }) {
  return (
    <div className="tab-content">
      <div className="card-3d large">
        <div className="card-header">📱 Scan Product QR Code</div>
        <div className="scanner-placeholder">
          <div className="scanner-frame">
            <div className="scanner-line"></div>
            <div>📱</div>
            <div>Point camera at QR code</div>
          </div>
          <p>Scan the QR code on your garment to trace its journey</p>
          <button className="btn-primary" onClick={() => onScan('TSH-2026-001')}>
            📷 Start Camera
          </button>
          <div className="demo-divider">Or try demo:</div>
          <button className="btn-secondary" onClick={() => onScan('TSH-2026-001')}>
            🧪 Load Demo Product
          </button>
        </div>
      </div>
    </div>
  )
}

function TrackTab({ product }) {
  const stages = [
    { name: 'Raw Material', location: 'Barisal, Bangladesh', icon: '🌾', date: '2026-01-01', status: 'completed' },
    { name: 'Textile Processing', location: 'Punjab, India', icon: '🏭', date: '2026-01-15', status: 'completed' },
    { name: 'Manufacturing', location: 'Ho Chi Minh, Vietnam', icon: '🏢', date: '2026-02-01', status: 'completed' },
    { name: 'Quality Control', location: 'Ho Chi Minh, Vietnam', icon: '✅', date: '2026-02-10', status: 'completed' },
    { name: 'Distribution', location: 'Port of Ho Chi Minh', icon: '🚚', date: '2026-02-20', status: 'current' },
    { name: 'Retail', location: 'New York, USA', icon: '🏪', date: '2026-03-01', status: 'pending' },
    { name: 'End-of-Life', location: 'Recycling Center', icon: '♻️', date: 'Future', status: 'pending' },
  ]

  return (
    <div className="tab-content">
      <div className="card-3d large product-card">
        <div className="card-header">Product Information</div>
        <div className="product-info">
          <div className="product-details">
            <div className="detail-row">
              <span>Product</span>
              <strong>{product.name}</strong>
            </div>
            <div className="detail-row">
              <span>Brand</span>
              <strong>{product.brand}</strong>
            </div>
            <div className="detail-row">
              <span>SKU</span>
              <strong className="sku">{product.sku}</strong>
            </div>
            <div className="detail-row">
              <span>Batch</span>
              <strong className="batch">{product.batch}</strong>
            </div>
            <div className="detail-row">
              <span>Color / Size</span>
              <strong>{product.color} / {product.size}</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="card-3d large journey-card">
        <div className="card-header">🗺️ Supply Chain Journey</div>
        <div className="journey-timeline">
          {stages.map((stage, idx) => (
            <div key={idx} className={`journey-stage ${stage.status}`}>
              <div className="stage-marker"></div>
              <div className="stage-content">
                <div className="stage-icon">{stage.icon}</div>
                <div className="stage-info">
                  <div className="stage-name">{stage.name}</div>
                  <div className="stage-location">{stage.location}</div>
                  <div className="stage-date">{stage.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ScoreTab({ product }) {
  const scores = [
    { label: 'Labor Practices', value: 9, icon: '👥', details: 'Fair wages ✓ Safe conditions ✓ 8-hr days ✓' },
    { label: 'Environmental Impact', value: 8, icon: '🌍', details: 'Organic cotton ✓ Low-impact dyes ✓ Water-efficient ✓' },
    { label: 'Safety Standards', value: 9, icon: '🛡️', details: 'ISO 9001 ✓ Quality assured ✓ Safety-rated ✓' },
  ]

  const overall = Math.round((9 + 8 + 9) / 3)

  return (
    <div className="tab-content">
      <div className="card-3d large">
        <div className="card-header">🌱 Sustainability Score</div>
        <div className="score-container">
          <div className="overall-score">
            <div className="score-circle" style={{ '--score': `${overall * 3.6}deg` }}>
              <span className="score-value">{overall}</span>
              <span className="score-label">/10</span>
            </div>
            <div className="score-label-text">ETHICAL ✨</div>
          </div>

          <div className="scores-grid">
            {scores.map((score, idx) => (
              <div key={idx} className="score-card">
                <div className="score-icon">{score.icon}</div>
                <div className="score-name">{score.label}</div>
                <div className="score-bar">
                  <div className="score-fill" style={{ width: `${score.value * 10}%` }}></div>
                </div>
                <div className="score-number">{score.value}/10</div>
                <div className="score-details">{score.details}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function RecycleTab() {
  const steps = [
    { step: 1, title: 'Check Material', desc: 'Verify garment is made of natural or recyclable material' },
    { step: 2, title: 'Clean & Prepare', desc: 'Wash garment and remove all non-textile items' },
    { step: 3, title: 'Find Center', desc: 'Locate nearest textile recycling center using our map' },
    { step: 4, title: 'Drop Off', desc: 'Deliver garment to approved recycling partner' },
    { step: 5, title: 'Track Recycling', desc: 'Get certificate of proper recycling & environmental impact' },
  ]

  return (
    <div className="tab-content">
      <div className="card-3d large">
        <div className="card-header">♻️ End-of-Life Recycling Guide</div>
        <div className="recycle-steps">
          {steps.map((item) => (
            <div key={item.step} className="recycle-step">
              <div className="step-number">{item.step}</div>
              <div className="step-content">
                <div className="step-title">{item.title}</div>
                <div className="step-desc">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="recycle-partners">
          <h3>Accepted at these partners:</h3>
          <div className="partners-list">
            <div className="partner">♻️ Renewal Workshop</div>
            <div className="partner">♻️ Textile Circle</div>
            <div className="partner">♻️ Eco Fibers</div>
            <div className="partner">♻️ Green Threads</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ProductsTab() {
  const products = [
    { id: 'TSH-2026-001', name: 'Organic Cotton T-Shirt', brand: 'Ethical Threads', date: '2026-03-20', score: 8 },
    { id: 'TSH-2026-002', name: 'Linen Shirt', brand: 'Ethical Threads', date: '2026-03-15', score: 8 },
    { id: 'TSH-2026-003', name: 'Hemp Shorts', brand: 'Eco Wear', date: '2026-03-10', score: 9 },
  ]

  return (
    <div className="tab-content">
      <div className="card-3d large">
        <div className="card-header">📋 My Scanned Products</div>
        <div className="products-list">
          {products.map((p) => (
            <div key={p.id} className="product-row">
              <div className="product-info">
                <div className="product-name">{p.name}</div>
                <div className="product-brand">{p.brand}</div>
                <div className="product-date">Scanned: {p.date}</div>
              </div>
              <div className="product-score">
                <div className="score-badge" style={{ background: `hsl(${p.score * 10}, 80%, 50%)` }}>
                  {p.score}
                </div>
              </div>
              <button className="btn-small">View</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
