import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/pages/consumer-app.css'

export default function ConsumerApp() {
  const [currentPage, setCurrentPage] = useState('scan') // scan, journey, sustainability, recycle
  const [scannedProduct, setScannedProduct] = useState(null)

  const handleQRScan = (productId) => {
    // Mock product data
    setScannedProduct({
      id: productId,
      name: 'Organic Cotton T-Shirt',
      brand: 'Ethical Threads',
      sku: 'ECO-2026-001',
      batch: 'BTH-2026-03-001',
      color: 'White',
      size: 'M',
      price: '$24.99'
    })
    setCurrentPage('journey')
  }

  return (
    <div className="consumer-app">
      {/* Header */}
      <header className="consumer-header">
        <div className="header-left">
          <div className="logo">⛓️ Fashion Trace</div>
          <span className="badge">Consumer</span>
        </div>
        <div className="header-right">
          <button 
            className={`nav-btn ${currentPage === 'scan' ? 'active' : ''}`}
            onClick={() => setCurrentPage('scan')}
          >
            📱 Scan QR
          </button>
          {scannedProduct && (
            <>
              <button 
                className={`nav-btn ${currentPage === 'journey' ? 'active' : ''}`}
                onClick={() => setCurrentPage('journey')}
              >
                🗺️ Journey
              </button>
              <button 
                className={`nav-btn ${currentPage === 'sustainability' ? 'active' : ''}`}
                onClick={() => setCurrentPage('sustainability')}
              >
                🌱 Score
              </button>
              <button 
                className={`nav-btn ${currentPage === 'recycle' ? 'active' : ''}`}
                onClick={() => setCurrentPage('recycle')}
              >
                ♻️ Recycle
              </button>
            </>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="consumer-main">
        {currentPage === 'scan' && <ScanPage onScan={handleQRScan} />}
        {currentPage === 'journey' && scannedProduct && <JourneyPage product={scannedProduct} />}
        {currentPage === 'sustainability' && scannedProduct && <SustainabilityPage product={scannedProduct} />}
        {currentPage === 'recycle' && scannedProduct && <RecyclePage product={scannedProduct} />}
      </main>
    </div>
  )
}

/* ===== SCAN PAGE ===== */
function ScanPage({ onScan }) {
  return (
    <div className="page-container">
      <div className="scan-card">
        <div className="scan-title">📱 Quét QR / NFC Code</div>
        <div className="scan-subtitle">Không cần đăng nhập - Quét trực tiếp</div>

        <div className="scanner-frame">
          <div className="scanner-corner top-left"></div>
          <div className="scanner-corner top-right"></div>
          <div className="scanner-corner bottom-left"></div>
          <div className="scanner-corner bottom-right"></div>
          <div className="scanner-line"></div>
          <span>📱 Đặt camera tại mã QR</span>
        </div>

        <div className="scanner-buttons">
          <button className="btn-primary" onClick={() => onScan('ECO-2026-001')}>
            📷 Mở Camera
          </button>
          <div className="or-text">hoặc</div>
          <button className="btn-secondary" onClick={() => onScan('ECO-2026-001')}>
            🧪 Demo Product
          </button>
        </div>
      </div>

      <div className="info-card">
        <h3>ℹ️ Về Fashion Trace</h3>
        <p>Theo dõi hành trình sản phẩm từ nguyên liệu thô đến tái chế, kiểm tra điều kiện lao động công bằng, tác động môi trường và tiêu chuẩn an toàn.</p>
        <ul>
          <li>✓ Truy xuất nguồn gốc đầy đủ</li>
          <li>✓ Điểm bền vững (Sustainability Score)</li>
          <li>✓ Hướng dẫn tái chế</li>
          <li>✓ Blockchain xác minh</li>
        </ul>
      </div>
    </div>
  )
}

/* ===== JOURNEY PAGE ===== */
function JourneyPage({ product }) {
  const stages = [
    {
      id: 1,
      name: 'Nguyên liệu thô',
      location: 'Barisal, Bangladesh',
      icon: '🌾',
      date: '2026-01-05',
      status: 'completed',
      details: {
        type: 'Bông hữu cơ',
        farm: 'Green Farm Co.',
        workers: 45,
        wage: '$3.5/day',
        certification: 'GOTS, Fair Trade'
      }
    },
    {
      id: 2,
      name: 'Sản xuất',
      location: 'Punjab, Ấn Độ',
      icon: '🏭',
      date: '2026-02-01',
      status: 'completed',
      details: {
        factory: 'Textile Mill A',
        workers: 120,
        workHours: '8 hours/day',
        safetyRating: '9.2/10',
        waterUsage: '50 L/shirt'
      }
    },
    {
      id: 3,
      name: 'Hành trình sản phẩm',
      location: 'Hồ Chí Minh, Việt Nam',
      icon: '🏢',
      date: '2026-02-15',
      status: 'completed',
      details: {
        facility: 'QC Lab Vietnam',
        inspection: 'Passed all tests',
        defectRate: '0.2%',
        qualityScore: '9.8/10',
        approvalDate: '2026-02-15'
      }
    },
    {
      id: 4,
      name: 'Vận chuyển',
      location: 'Cảng Hồ Chí Minh',
      icon: '🚚',
      date: '2026-02-25',
      status: 'current',
      details: {
        carrier: 'Shipping Express',
        route: 'Vietnam → USA',
        carbonFootprint: '2.5 kg CO2',
        estimatedArrival: '2026-03-10',
        tracking: 'TRACK123456'
      }
    },
    {
      id: 5,
      name: 'Bán lẻ',
      location: 'New York, USA',
      icon: '🏪',
      date: 'TBD',
      status: 'pending',
      details: {
        retailer: 'Ethical Fashion Store',
        location: '5th Avenue, NYC',
        price: '$24.99',
        availability: 'Coming soon',
        stock: 'Pre-order available'
      }
    },
    {
      id: 6,
      name: 'Tái chế',
      location: 'Recycling Center',
      icon: '♻️',
      date: 'Future',
      status: 'pending',
      details: {
        program: 'Cradle-to-Cradle',
        partner: 'Green Recycle Inc.',
        material: 'Cotton → New fabric',
        carbon_saved: 'TBD',
        endOfLife: 'Second life guaranteed'
      }
    }
  ]

  return (
    <div className="page-container">
      <div className="product-header">
        <h1>{product.name}</h1>
        <p className="product-brand">{product.brand}</p>
        <div className="product-meta">
          <span>SKU: {product.sku}</span>
          <span>Batch: {product.batch}</span>
          <span>{product.color} / Size {product.size}</span>
        </div>
      </div>

      <div className="journey-timeline">
        {stages.map((stage, idx) => (
          <div key={stage.id} className={`timeline-stage ${stage.status}`}>
            <div className="stage-marker"></div>
            <div className="stage-card">
              <div className="stage-header">
                <span className="stage-icon">{stage.icon}</span>
                <div className="stage-title-group">
                  <h3>{stage.name}</h3>
                  <p className="stage-location">{stage.location}</p>
                </div>
                <span className="stage-date">{stage.date}</span>
              </div>
              <div className="stage-details">
                {Object.entries(stage.details).map(([key, value]) => (
                  <div key={key} className="detail-item">
                    <span className="detail-label">{key}</span>
                    <span className="detail-value">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ===== SUSTAINABILITY PAGE ===== */
function SustainabilityPage({ product }) {
  const scores = [
    {
      category: 'Lao động',
      icon: '👥',
      score: 9,
      details: [
        'Lương công bằng ✓',
        'Điều kiện an toàn ✓',
        'Giờ làm việc 8 giờ ✓',
        'Không lao động trẻ em ✓'
      ]
    },
    {
      category: 'Môi trường',
      icon: '🌍',
      score: 8,
      details: [
        'Bông hữu cơ ✓',
        'Thuốc nhuộm thấp tác động',
        'Tiết kiệm nước ✓',
        'Có chứng nhận xanh'
      ]
    },
    {
      category: 'An toàn',
      icon: '🛡️',
      score: 9,
      details: [
        'ISO 9001 ✓',
        'Đạt tiêu chuẩn QC ✓',
        'Không hóa chất độc hại ✓',
        'Thử nghiệm kỹ lưỡng'
      ]
    }
  ]

  const overall = Math.round((scores[0].score + scores[1].score + scores[2].score) / 3)

  return (
    <div className="page-container">
      <div className="sustainability-header">
        <h2>🌱 Điểm Bền Vững</h2>
      </div>

      <div className="overall-score-card">
        <div className="score-circle">
          <span className="score-number">{overall}</span>
          <span className="score-label">/10</span>
        </div>
        <div className="score-badge">ETHICAL ✨</div>
      </div>

      <div className="scores-grid">
        {scores.map((score) => (
          <div key={score.category} className="score-card">
            <div className="score-card-header">
              <span className="score-icon">{score.icon}</span>
              <h3>{score.category}</h3>
            </div>
            <div className="score-bar">
              <div className="score-fill" style={{ width: `${score.score * 10}%` }}></div>
            </div>
            <span className="score-value">{score.score}/10</span>
            <ul className="score-details">
              {score.details.map((detail, idx) => (
                <li key={idx}>{detail}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ===== RECYCLE PAGE ===== */
function RecyclePage({ product }) {
  const steps = [
    { step: 1, title: 'Kiểm tra chất liệu', desc: 'Xác nhận sản phẩm làm từ bông hay vật liệu tái chế' },
    { step: 2, title: 'Làm sạch', desc: 'Giặt sản phẩm và tháo bỏ các phụ liệu (nút, khóa)' },
    { step: 3, title: 'Tìm điểm thu gom', desc: 'Định vị trung tâm tái chế gần nhất' },
    { step: 4, title: 'Gửi sản phẩm', desc: 'Đưa đến cơ sở tái chế được phê duyệt' },
    { step: 5, title: 'Theo dõi tái chế', desc: 'Nhận chứng chỉ xác nhận tái chế và tác động môi trường' }
  ]

  return (
    <div className="page-container">
      <div className="recycle-header">
        <h2>♻️ Hướng Dẫn Tái Chế</h2>
      </div>

      <div className="recycle-steps">
        {steps.map((item) => (
          <div key={item.step} className="recycle-step">
            <div className="step-number">{item.step}</div>
            <div className="step-content">
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="recycle-partners">
        <h3>🏢 Điểm Thu Gom Được Phê Duyệt</h3>
        <div className="partners-grid">
          <div className="partner-card">
            <span className="partner-icon">♻️</span>
            <div>
              <h4>Green Recycle</h4>
              <p>HCM, Hà Nội, TP.Hồ Chí Minh</p>
              <p className="accepted">✓ Cotton, Linen, Hemp</p>
            </div>
          </div>
          <div className="partner-card">
            <span className="partner-icon">🌿</span>
            <div>
              <h4>Eco Fibers</h4>
              <p>Đà Nẵng, HCM</p>
              <p className="accepted">✓ Hữu cơ & tái chế</p>
            </div>
          </div>
          <div className="partner-card">
            <span className="partner-icon">♻️</span>
            <div>
              <h4>Circular Fashion</h4>
              <p>Hà Nội, HCM, Đà Nẵng</p>
              <p className="accepted">✓ Tất cả loại vải</p>
            </div>
          </div>
        </div>
      </div>

      <div className="impact-summary">
        <h3>🌍 Tác Động Khi Tái Chế</h3>
        <div className="impact-grid">
          <div className="impact-item">
            <span className="impact-number">2.5 kg</span>
            <span className="impact-label">CO2 Tiết Kiệm</span>
          </div>
          <div className="impact-item">
            <span className="impact-number">500 L</span>
            <span className="impact-label">Nước Tiết Kiệm</span>
          </div>
          <div className="impact-item">
            <span className="impact-number">1 Áo</span>
            <span className="impact-label">Sản Phẩm Mới</span>
          </div>
        </div>
      </div>
    </div>
  )
}
