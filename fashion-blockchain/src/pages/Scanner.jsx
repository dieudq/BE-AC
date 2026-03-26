import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/pages/scanner.css'

export default function Scanner() {
  const navigate = useNavigate()
  const [scanning, setScanning] = useState(false)
  const [scanned, setScanned] = useState(false)
  const [productData, setProductData] = useState(null)

  // Mock product journey data
  const mockJourney = {
    productId: 'TSH-2026-001',
    name: 'Organic Cotton T-Shirt',
    sku: 'ECO-OC-WHITE-M',
    brand: 'Ethical Threads Co.',
    color: 'White',
    size: 'Medium',
    batchNumber: 'BTH-2026-03-001',
    createdDate: '2026-03-20',
    steps: [
      {
        id: 1,
        stage: '🌾 Raw Material',
        location: 'Barisal, Bangladesh',
        supplier: 'Organic Cotton Farm',
        description: 'Organic cotton cultivation without pesticides',
        date: '2026-02-10',
        status: 'completed',
        details: {
          organic: true,
          certification: 'GOTS',
          workers: 45,
          fairWage: true,
          waterUsed: '7000L',
          emissions: '0.5kg CO2'
        }
      },
      {
        id: 2,
        stage: '🏭 Textile Processing',
        location: 'Nakshi, India',
        supplier: 'Punjab Textile Mill',
        description: 'Spinning, weaving, and dyeing process',
        date: '2026-02-25',
        status: 'completed',
        details: {
          process: 'Low-impact dyeing',
          workers: 120,
          fairWage: true,
          waterUsed: '15000L',
          emissions: '2.3kg CO2',
          safetyRating: '9/10'
        }
      },
      {
        id: 3,
        stage: '🏢 Manufacturing',
        location: 'Ho Chi Minh, Vietnam',
        supplier: 'Hanoi Apparel Factory',
        description: 'Cutting, sewing, quality inspection',
        date: '2026-03-08',
        status: 'completed',
        details: {
          workers: 250,
          avgWage: '$350/month',
          fairWage: true,
          workHours: '8hrs/day',
          safetyCompliant: true,
          emissions: '1.2kg CO2'
        }
      },
      {
        id: 4,
        stage: '📦 Quality Control',
        location: 'Ho Chi Minh, Vietnam',
        supplier: 'QC Lab',
        description: 'Final inspection and certification',
        date: '2026-03-12',
        status: 'completed',
        details: {
          passed: true,
          defects: 0,
          certified: 'ISO 9001',
          testing: 'Durability, Color fastness'
        }
      },
      {
        id: 5,
        stage: '🚚 Distribution',
        location: 'Port of Ho Chi Minh → Worldwide',
        supplier: 'Global Logistics',
        description: 'Shipping and distribution',
        date: '2026-03-15',
        status: 'completed',
        details: {
          shipped: '2026-03-15',
          estimated: '2026-03-25',
          carrier: 'Ocean Shipping',
          emissions: '0.8kg CO2'
        }
      },
      {
        id: 6,
        stage: '🏪 Retail',
        location: 'New York, USA',
        supplier: 'Ethical Fashion Store',
        description: 'Available for purchase',
        date: '2026-03-22',
        status: 'in-progress',
        details: {
          retailer: 'Ethical Threads NYC',
          address: '123 Fashion Ave, NY',
          price: '$45.99',
          stock: 'In Stock'
        }
      },
      {
        id: 7,
        stage: '♻️ End-of-Life',
        location: 'TBD',
        supplier: 'Awaiting',
        description: 'Recycling or disposal',
        date: null,
        status: 'pending',
        details: {
          recyclable: true,
          material: '100% Organic Cotton',
          compostable: true
        }
      }
    ]
  }

  const handleScan = () => {
    setScanning(true)
    setTimeout(() => {
      setProductData(mockJourney)
      setScanned(true)
      setScanning(false)
    }, 2000)
  }

  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': return '#00FF88'
      case 'in-progress': return '#FFAA00'
      case 'pending': return '#FF0080'
      default: return '#00D9FF'
    }
  }

  const getStatusIcon = (status) => {
    switch(status) {
      case 'completed': return '✅'
      case 'in-progress': return '⏳'
      case 'pending': return '⏰'
      default: return '•'
    }
  }

  return (
    <div className="scanner-container">
      <nav className="navbar">
        <button className="btn-back" onClick={() => navigate('/dashboard')}>← Dashboard</button>
        <h1>📱 Product Scanner</h1>
        <div style={{ width: '80px' }}></div>
      </nav>

      {!scanned ? (
        /* Scanner View */
        <div className="scanner-main">
          <div className="scanner-card">
            <div className="scanner-header">
              <h2>🔍 Scan Product QR Code</h2>
              <p>Point your camera at the QR code on the T-shirt label</p>
            </div>

            <div className={`qr-frame ${scanning ? 'scanning' : ''}`}>
              {scanning ? (
                <div className="scanner-animation">
                  <div className="scanner-line"></div>
                  <p>Scanning...</p>
                </div>
              ) : (
                <>
                  <div className="qr-placeholder">📱</div>
                  <p className="qr-text">Point camera here</p>
                </>
              )}
            </div>

            <div className="scanner-actions">
              <button className="btn-primary btn-scan" onClick={handleScan} disabled={scanning}>
                {scanning ? '🔄 Scanning...' : '📸 Scan QR Code'}
              </button>
              <button className="btn-secondary" onClick={() => alert('Enter product ID manually')}>
                🔢 Manual ID
              </button>
            </div>

            <div className="scanner-info">
              <div className="info-item">
                <span className="info-icon">📦</span>
                <p>Each product has a unique QR code</p>
              </div>
              <div className="info-item">
                <span className="info-icon">⛓️</span>
                <p>Data is stored on blockchain</p>
              </div>
              <div className="info-item">
                <span className="info-icon">✅</span>
                <p>Verify product authenticity</p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Journey Map View */
        <div className="scanner-main">
          {/* Product Summary */}
          <div className="product-summary">
            <div className="summary-header">
              <div>
                <h2>{productData.name}</h2>
                <p className="product-id">ID: {productData.productId}</p>
              </div>
              <button className="btn-primary btn-scan-new" onClick={() => setScanned(false)}>
                🔍 Scan Another
              </button>
            </div>

            <div className="summary-grid">
              <div className="summary-item">
                <span className="label">SKU</span>
                <span className="value">{productData.sku}</span>
              </div>
              <div className="summary-item">
                <span className="label">Brand</span>
                <span className="value">{productData.brand}</span>
              </div>
              <div className="summary-item">
                <span className="label">Batch</span>
                <span className="value">{productData.batchNumber}</span>
              </div>
              <div className="summary-item">
                <span className="label">Created</span>
                <span className="value">{productData.createdDate}</span>
              </div>
            </div>
          </div>

          {/* Journey Timeline */}
          <div className="journey-section">
            <h3>🗺️ Complete Journey</h3>
            <div className="timeline">
              {productData.steps.map((step, idx) => (
                <div key={step.id} className="timeline-item">
                  {/* Connector Line */}
                  {idx < productData.steps.length - 1 && (
                    <div className="timeline-connector" style={{ borderColor: getStatusColor(step.status) }}></div>
                  )}

                  {/* Step Marker */}
                  <div className="timeline-marker" style={{ backgroundColor: getStatusColor(step.status), boxShadow: `0 0 20px ${getStatusColor(step.status)}` }}>
                    {getStatusIcon(step.status)}
                  </div>

                  {/* Step Card */}
                  <div className="step-card">
                    <div className="step-header">
                      <div>
                        <h4>{step.stage}</h4>
                        <p className="supplier">{step.supplier}</p>
                      </div>
                      <span className="step-date">{step.date}</span>
                    </div>

                    <p className="step-description">{step.description}</p>
                    <p className="location">📍 {step.location}</p>

                    {/* Step Details */}
                    <div className="step-details">
                      {Object.entries(step.details).map(([key, value]) => (
                        <div key={key} className="detail-row">
                          <span className="detail-key">{key}:</span>
                          <span className="detail-value">
                            {typeof value === 'boolean' ? (value ? '✅ Yes' : '❌ No') : String(value)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Ethical Score */}
          <div className="ethical-score-section">
            <h3>⭐ Ethical & Sustainability Score</h3>
            <div className="score-cards">
              <div className="score-card labor">
                <div className="score-title">👥 Labor</div>
                <div className="score-value">9/10</div>
                <ul className="score-details">
                  <li>✅ Fair wages</li>
                  <li>✅ Safe conditions</li>
                  <li>✅ 8-hour days</li>
                </ul>
              </div>
              <div className="score-card environment">
                <div className="score-title">🌍 Environment</div>
                <div className="score-value">8/10</div>
                <ul className="score-details">
                  <li>✅ Low-impact dyes</li>
                  <li>⚠️ High water use</li>
                  <li>✅ Certified organic</li>
                </ul>
              </div>
              <div className="score-card safety">
                <div className="score-title">🛡️ Safety</div>
                <div className="score-value">9/10</div>
                <ul className="score-details">
                  <li>✅ ISO 9001</li>
                  <li>✅ Safety rating</li>
                  <li>✅ Quality assured</li>
                </ul>
              </div>
              <div className="score-card overall">
                <div className="score-title">🏆 Overall</div>
                <div className="score-value">8/10</div>
                <p className="overall-label">ETHICAL ✨</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="journey-actions">
            <button className="btn-primary">💚 Support This Brand</button>
            <button className="btn-secondary">📊 Detailed Report</button>
            <button className="btn-secondary">📱 Share Journey</button>
          </div>
        </div>
      )}
    </div>
  )
}
