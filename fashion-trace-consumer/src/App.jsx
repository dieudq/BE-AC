import { useState } from 'react'
import './App.css'

export default function App() {
  const [page, setPage] = useState('home') // home, scan, journey, score, recycle
  const [product, setProduct] = useState(null)

  const handleScan = () => {
    setProduct({
      name: 'Organic Cotton T-Shirt',
      brand: 'Ethical Threads',
      sku: 'ECO-2026-001',
      batch: 'BTH-2026-03-001',
      color: 'White',
      size: 'M',
      price: '$24.99'
    })
    setPage('journey')
  }

  return (
    <div className="app">
      <Header page={page} setPage={setPage} hasProduct={!!product} />
      
      <main className="main">
        {page === 'home' && <HomePage onScan={handleScan} />}
        {page === 'scan' && <ScanPage onScan={handleScan} />}
        {page === 'journey' && product && <JourneyPage product={product} />}
        {page === 'score' && product && <ScorePage product={product} />}
        {page === 'recycle' && product && <RecyclePage product={product} />}
      </main>

      <Footer />
    </div>
  )
}

function Header({ page, setPage, hasProduct }) {
  return (
    <header className="header">
      <div className="header-container">
        <button className="logo-btn" onClick={() => setPage('home')}>
          ⛓️ FASHION TRACE
        </button>
        
        <nav className="nav">
          <button 
            className={`nav-btn ${page === 'scan' ? 'active' : ''}`}
            onClick={() => setPage('scan')}
          >
            📱 Scan
          </button>
          {hasProduct && (
            <>
              <button 
                className={`nav-btn ${page === 'journey' ? 'active' : ''}`}
                onClick={() => setPage('journey')}
              >
                🗺️ Journey
              </button>
              <button 
                className={`nav-btn ${page === 'score' ? 'active' : ''}`}
                onClick={() => setPage('score')}
              >
                🌱 Score
              </button>
              <button 
                className={`nav-btn ${page === 'recycle' ? 'active' : ''}`}
                onClick={() => setPage('recycle')}
              >
                ♻️ Recycle
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}

function HomePage({ onScan }) {
  return (
    <div className="container">
      <section className="hero">
        <div className="hero-content">
          <h1>Trace Every Stitch</h1>
          <p>Know the complete journey of your garment — from farm to wardrobe to recycling</p>
          <button className="btn btn-primary btn-lg" onClick={onScan}>
            🚀 Start Scanning
          </button>
        </div>
        <div className="hero-visual">
          <div className="gradient-blob blob-1"></div>
          <div className="gradient-blob blob-2"></div>
          <div className="gradient-blob blob-3"></div>
        </div>
      </section>

      <section className="features">
        <h2>What You'll Discover</h2>
        <div className="features-grid">
          <div className="feature-card">
            <span className="feature-icon">🌍</span>
            <h3>Global Supply Chain</h3>
            <p>See every step: Raw materials, textile mills, manufacturing, shipping, and retail</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🌱</span>
            <h3>Sustainability Score</h3>
            <p>Labor practices, environmental impact, and safety standards scored and verified</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">♻️</span>
            <h3>End-of-Life Guide</h3>
            <p>Learn how to recycle your garment and reduce your environmental footprint</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">✓</span>
            <h3>Blockchain Verified</h3>
            <p>All data is immutable and verified on blockchain — 100% transparent</p>
          </div>
        </div>
      </section>
    </div>
  )
}

function ScanPage({ onScan }) {
  return (
    <div className="container">
      <div className="card scan-card">
        <h1>📱 Scan QR Code</h1>
        <p className="subtitle">No login required • Instant product tracking</p>
        
        <div className="scanner">
          <div className="scanner-box">
            <div className="scanner-corner"></div>
            <div className="scanner-corner"></div>
            <div className="scanner-corner"></div>
            <div className="scanner-corner"></div>
            <div className="scan-beam"></div>
            <p>Point camera at QR code</p>
          </div>
        </div>

        <div className="button-group">
          <button className="btn btn-primary" onClick={onScan}>📷 Open Camera</button>
          <button className="btn btn-outline" onClick={onScan}>🧪 Demo Product</button>
        </div>
      </div>
    </div>
  )
}

function JourneyPage({ product }) {
  const stages = [
    { emoji: '🌾', name: 'Raw Material', location: 'Barisal, Bangladesh', status: 'done', info: 'Organic cotton farm • 45 workers • Fair wages ✓' },
    { emoji: '🏭', name: 'Textile Mill', location: 'Punjab, India', status: 'done', info: '120 workers • 8-hour days • ISO certified' },
    { emoji: '🏢', name: 'Manufacturing', location: 'Ho Chi Minh, Vietnam', status: 'done', info: 'Quality assured • 9.8/10 rating • 0 defects' },
    { emoji: '🚚', name: 'Shipping', location: 'Port of Ho Chi Minh', status: 'current', info: 'In transit • 2.5 kg CO2 • ETA: Mar 2026' },
    { emoji: '🏪', name: 'Retail', location: 'New York, USA', status: 'pending', info: 'Ethical Fashion Store • 5th Avenue' },
    { emoji: '♻️', name: 'Recycle', location: 'Recycling Center', status: 'pending', info: 'Cradle-to-cradle • Future impact' }
  ]

  return (
    <div className="container">
      <div className="product-card">
        <h1>{product.name}</h1>
        <p className="brand">{product.brand}</p>
        <div className="product-details">
          <span>SKU: {product.sku}</span>
          <span>Batch: {product.batch}</span>
          <span>{product.color} • Size {product.size}</span>
        </div>
      </div>

      <div className="timeline">
        {stages.map((stage, idx) => (
          <div key={idx} className={`timeline-item ${stage.status}`}>
            <div className="timeline-marker"></div>
            <div className="timeline-content">
              <div className="timeline-emoji">{stage.emoji}</div>
              <div className="timeline-text">
                <h3>{stage.name}</h3>
                <p className="location">{stage.location}</p>
                <p className="info">{stage.info}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ScorePage({ product }) {
  const scores = [
    { icon: '👥', title: 'Labor', value: 9, details: ['Fair wages ✓', 'Safe conditions ✓', '8-hour days ✓', 'No child labor ✓'] },
    { icon: '🌍', title: 'Environment', value: 8, details: ['Organic cotton ✓', 'Low-impact dyes ✓', 'Water efficient ✓', 'Carbon neutral'] },
    { icon: '🛡️', title: 'Safety', value: 9, details: ['ISO 9001 ✓', 'Quality assured ✓', 'No toxins ✓', 'Lab tested'] }
  ]

  const avg = 8

  return (
    <div className="container">
      <h1 className="page-title">🌱 Sustainability Score</h1>

      <div className="score-display">
        <div className="score-circle">
          <span className="score-num">{avg}</span>
          <span className="score-label">/10</span>
        </div>
        <span className="ethical-badge">ETHICAL ✨</span>
      </div>

      <div className="scores-grid">
        {scores.map((score) => (
          <div key={score.title} className="score-card">
            <div className="score-header">
              <span>{score.icon}</span>
              <h3>{score.title}</h3>
            </div>
            <div className="score-bar">
              <div className="score-fill" style={{ width: `${score.value * 10}%` }}></div>
            </div>
            <span className="score-value">{score.value}/10</span>
            <ul className="score-list">
              {score.details.map((d, i) => <li key={i}>{d}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

function RecyclePage({ product }) {
  const steps = [
    { num: 1, title: 'Check Material', desc: 'Verify cotton or recyclable material' },
    { num: 2, title: 'Clean', desc: 'Wash and remove buttons, zippers' },
    { num: 3, title: 'Find Center', desc: 'Locate nearest recycling partner' },
    { num: 4, title: 'Drop Off', desc: 'Deliver to approved facility' },
    { num: 5, title: 'Track Impact', desc: 'Get certificate & environmental metrics' }
  ]

  return (
    <div className="container">
      <h1 className="page-title">♻️ End-of-Life Recycling</h1>

      <div className="steps-grid">
        {steps.map((step) => (
          <div key={step.num} className="step-card">
            <div className="step-num">{step.num}</div>
            <h4>{step.title}</h4>
            <p>{step.desc}</p>
          </div>
        ))}
      </div>

      <div className="partners-card">
        <h2>Recycling Partners</h2>
        <div className="partners-list">
          <div className="partner">
            <span>♻️</span>
            <div>
              <h4>Green Recycle Vietnam</h4>
              <p>HCM, Hanoi • Cotton, Linen, Hemp</p>
            </div>
          </div>
          <div className="partner">
            <span>🌿</span>
            <div>
              <h4>Eco Fibers</h4>
              <p>Da Nang, HCM • Organic & Recycled</p>
            </div>
          </div>
          <div className="partner">
            <span>♻️</span>
            <div>
              <h4>Circular Fashion</h4>
              <p>HN, HCM, DN • All materials accepted</p>
            </div>
          </div>
        </div>
      </div>

      <div className="impact-metrics">
        <h2>Environmental Impact of Recycling</h2>
        <div className="impact-grid">
          <div className="impact-item">
            <span className="impact-value">2.5 kg</span>
            <p>CO2 Saved</p>
          </div>
          <div className="impact-item">
            <span className="impact-value">500 L</span>
            <p>Water Saved</p>
          </div>
          <div className="impact-item">
            <span className="impact-value">1 New</span>
            <p>Garment Made</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 Fashion Trace • Blockchain Supply Chain Transparency</p>
    </footer>
  )
}
