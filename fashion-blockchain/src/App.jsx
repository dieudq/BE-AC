import { useState } from 'react'
import './styles/consumer.css'

export default function App() {
  const [page, setPage] = useState('scan') // scan, journey, score, recycle
  const [product, setProduct] = useState(null)

  const handleScan = () => {
    setProduct({
      name: 'Organic Cotton T-Shirt',
      brand: 'Ethical Threads',
      sku: 'ECO-2026-001',
      batch: 'BTH-2026-03-001',
      color: 'White',
      size: 'M'
    })
    setPage('journey')
  }

  return (
    <div className="app">
      <Header page={page} setPage={setPage} hasProduct={!!product} />
      <main className="main">
        {page === 'scan' && <ScanPage onScan={handleScan} />}
        {page === 'journey' && product && <JourneyPage product={product} />}
        {page === 'score' && product && <ScorePage product={product} />}
        {page === 'recycle' && product && <RecyclePage product={product} />}
      </main>
    </div>
  )
}

function Header({ page, setPage, hasProduct }) {
  return (
    <header className="header">
      <div className="header-left">
        <span className="logo">⛓️ Fashion Trace</span>
        <span className="role-badge">Consumer</span>
      </div>
      <nav className="header-nav">
        <button 
          className={`nav-item ${page === 'scan' ? 'active' : ''}`}
          onClick={() => setPage('scan')}
        >
          📱 Scan
        </button>
        {hasProduct && (
          <>
            <button 
              className={`nav-item ${page === 'journey' ? 'active' : ''}`}
              onClick={() => setPage('journey')}
            >
              🗺️ Journey
            </button>
            <button 
              className={`nav-item ${page === 'score' ? 'active' : ''}`}
              onClick={() => setPage('score')}
            >
              🌱 Score
            </button>
            <button 
              className={`nav-item ${page === 'recycle' ? 'active' : ''}`}
              onClick={() => setPage('recycle')}
            >
              ♻️ Recycle
            </button>
          </>
        )}
      </nav>
    </header>
  )
}

function ScanPage({ onScan }) {
  return (
    <div className="container">
      <div className="card scan-card">
        <h1>📱 Scan QR Code</h1>
        <p className="text-secondary">No login needed • Instant tracking</p>
        
        <div className="scanner">
          <div className="scanner-frame">
            <div className="corner"></div>
            <div className="corner"></div>
            <div className="corner"></div>
            <div className="corner"></div>
            <div className="scan-line"></div>
          </div>
          <p>Point camera at QR code</p>
        </div>

        <div className="button-group">
          <button className="btn btn-primary" onClick={onScan}>
            📷 Open Camera
          </button>
          <button className="btn btn-outline" onClick={onScan}>
            🧪 Demo Product
          </button>
        </div>
      </div>

      <div className="info-box">
        <h3>Why Fashion Trace?</h3>
        <ul className="feature-list">
          <li>✓ Full supply chain visibility</li>
          <li>✓ Sustainability scores</li>
          <li>✓ Recycling guidance</li>
          <li>✓ Blockchain verified</li>
        </ul>
      </div>
    </div>
  )
}

function JourneyPage({ product }) {
  const stages = [
    { emoji: '🌾', name: 'Raw Material', location: 'Barisal, Bangladesh', date: '2026-01-05', status: 'done', detail: 'Organic cotton farm, 45 workers' },
    { emoji: '🏭', name: 'Textile Mill', location: 'Punjab, India', date: '2026-02-01', status: 'done', detail: '120 workers, 8-hour days' },
    { emoji: '🏢', name: 'Manufacturing', location: 'Ho Chi Minh, Vietnam', date: '2026-02-15', status: 'done', detail: 'Quality assured, 9.8/10 rating' },
    { emoji: '🚚', name: 'Shipping', location: 'Port of Ho Chi Minh', date: '2026-02-25', status: 'current', detail: 'In transit to USA' },
    { emoji: '🏪', name: 'Retail', location: 'New York, USA', date: 'Mar 2026', status: 'pending', detail: 'Coming soon' },
    { emoji: '♻️', name: 'Recycle', location: 'Recycling Center', date: 'Future', status: 'pending', detail: 'Cradle-to-cradle program' }
  ]

  return (
    <div className="container">
      <div className="product-info">
        <h1>{product.name}</h1>
        <p className="product-brand">{product.brand}</p>
        <div className="product-meta">
          <span>SKU: {product.sku}</span>
          <span>Batch: {product.batch}</span>
          <span>{product.color} / Size {product.size}</span>
        </div>
      </div>

      <div className="timeline">
        {stages.map((stage, idx) => (
          <div key={idx} className={`stage ${stage.status}`}>
            <div className="marker"></div>
            <div className="stage-content">
              <div className="stage-icon">{stage.emoji}</div>
              <div className="stage-info">
                <h3>{stage.name}</h3>
                <p className="location">{stage.location}</p>
                <p className="detail">{stage.detail}</p>
                <p className="date">{stage.date}</p>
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
    { icon: '👥', title: 'Labor', value: 9, items: ['Fair wages ✓', 'Safe conditions ✓', '8-hour days ✓', 'No child labor ✓'] },
    { icon: '🌍', title: 'Environment', value: 8, items: ['Organic cotton ✓', 'Low-impact dyes ✓', 'Water efficient ✓', 'Certified green'] },
    { icon: '🛡️', title: 'Safety', value: 9, items: ['ISO 9001 ✓', 'Quality assured ✓', 'No toxins ✓', 'Fully tested'] }
  ]

  const avg = Math.round((9 + 8 + 9) / 3)

  return (
    <div className="container">
      <h1 className="page-title">🌱 Sustainability Score</h1>

      <div className="score-hero">
        <div className="score-circle">
          <span className="score-number">{avg}</span>
          <span className="score-label">/10</span>
        </div>
        <span className="ethical-badge">ETHICAL ✨</span>
      </div>

      <div className="scores-grid">
        {scores.map((score) => (
          <div key={score.title} className="score-box">
            <div className="score-header">
              <span className="score-icon">{score.icon}</span>
              <h3>{score.title}</h3>
            </div>
            <div className="score-bar">
              <div className="score-fill" style={{ width: `${score.value * 10}%` }}></div>
            </div>
            <span className="score-num">{score.value}/10</span>
            <ul className="score-items">
              {score.items.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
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
    { num: 2, title: 'Clean', desc: 'Wash and remove non-textile items' },
    { num: 3, title: 'Find Center', desc: 'Locate nearest recycling partner' },
    { num: 4, title: 'Drop Off', desc: 'Deliver to approved facility' },
    { num: 5, title: 'Track', desc: 'Get certificate & environmental impact' }
  ]

  return (
    <div className="container">
      <h1 className="page-title">♻️ End-of-Life Recycling</h1>

      <div className="steps-grid">
        {steps.map((step) => (
          <div key={step.num} className="step-box">
            <div className="step-number">{step.num}</div>
            <h4>{step.title}</h4>
            <p>{step.desc}</p>
          </div>
        ))}
      </div>

      <div className="partners-section">
        <h2>Recycling Partners</h2>
        <div className="partners-list">
          <div className="partner">
            <span>♻️</span>
            <div>
              <h4>Green Recycle</h4>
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
              <p>HN, HCM, DN • All materials</p>
            </div>
          </div>
        </div>
      </div>

      <div className="impact-grid">
        <div className="impact">
          <span>2.5 kg</span>
          <p>CO2 Saved</p>
        </div>
        <div className="impact">
          <span>500 L</span>
          <p>Water Saved</p>
        </div>
        <div className="impact">
          <span>1 New</span>
          <p>Garment Made</p>
        </div>
      </div>
    </div>
  )
}
