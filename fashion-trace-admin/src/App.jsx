import { useState } from 'react'
import './App.css'

export default function App() {
  const [page, setPage] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="app">
      <Sidebar page={page} setPage={setPage} open={sidebarOpen} setOpen={setSidebarOpen} />
      
      <div className="layout">
        <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        
        <main className="main">
          {page === 'dashboard' && <Dashboard />}
          {page === 'compliance' && <Compliance />}
          {page === 'transactions' && <Transactions />}
          {page === 'reports' && <Reports />}
          {page === 'settings' && <Settings />}
        </main>
      </div>
    </div>
  )
}

function Sidebar({ page, setPage, open, setOpen }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'compliance', label: 'Compliance', icon: '✅' },
    { id: 'transactions', label: 'Blockchain Logs', icon: '⛓️' },
    { id: 'reports', label: 'Reports', icon: '📄' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ]

  return (
    <aside className={`sidebar ${open ? 'open' : 'closed'}`}>
      <div className="sidebar-header">
        <h2 className="sidebar-logo">⛓️ ADMIN</h2>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map(item => (
          <button
            key={item.id}
            className={`menu-item ${page === item.id ? 'active' : ''}`}
            onClick={() => setPage(item.id)}
            title={!open ? item.label : ''}
          >
            <span className="menu-icon">{item.icon}</span>
            {open && <span className="menu-label">{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p>Admin Portal v1.0</p>
      </div>
    </aside>
  )
}

function Header({ toggleSidebar }) {
  return (
    <header className="header">
      <button className="toggle-btn" onClick={toggleSidebar}>☰</button>
      <h1>Fashion Trace Admin</h1>
      <div className="header-right">
        <span className="role-badge">ADMIN</span>
        <button className="logout-btn">👤 Logout</button>
      </div>
    </header>
  )
}

function Dashboard() {
  const stats = [
    { label: 'Total Products', value: '12,547', icon: '📦', color: '#6D28D9' },
    { label: 'Active Suppliers', value: '89', icon: '🏭', color: '#7C3AED' },
    { label: 'Compliance Rate', value: '96.8%', icon: '✅', color: '#8B5CF6' },
    { label: 'ESG Violations', value: '12', icon: '⚠️', color: '#EF4444' }
  ]

  return (
    <div className="page">
      <h1 className="page-title">📊 Dashboard</h1>

      <div className="stats-grid">
        {stats.map((stat, idx) => (
          <div key={idx} className="stat-card">
            <div className="stat-icon" style={{ background: stat.color }}>
              {stat.icon}
            </div>
            <div className="stat-content">
              <p className="stat-label">{stat.label}</p>
              <p className="stat-value">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="cards-grid">
        <div className="card">
          <h3>Recent Violations</h3>
          <div className="violation-list">
            <div className="violation">
              <span className="severity high">HIGH</span>
              <span>Child labor suspected - Supplier ID: SUP-045</span>
            </div>
            <div className="violation">
              <span className="severity medium">MEDIUM</span>
              <span>Water usage exceeds limit - Factory: MFG-012</span>
            </div>
            <div className="violation">
              <span className="severity low">LOW</span>
              <span>Documentation incomplete - Batch: BTH-2026-089</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h3>System Health</h3>
          <div className="health-items">
            <div className="health-item">
              <span className="health-label">Blockchain Node</span>
              <span className="health-status ok">● Online</span>
            </div>
            <div className="health-item">
              <span className="health-label">API Gateway</span>
              <span className="health-status ok">● Online</span>
            </div>
            <div className="health-item">
              <span className="health-label">Database</span>
              <span className="health-status ok">● Online</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Compliance() {
  const audits = [
    { id: 1, supplier: 'Green Mill Co.', status: 'PASS', score: 94, date: '2026-03-20' },
    { id: 2, supplier: 'Textile Factory A', status: 'FAIL', score: 62, date: '2026-03-18' },
    { id: 3, supplier: 'Ethical Threads', status: 'PASS', score: 89, date: '2026-03-15' }
  ]

  return (
    <div className="page">
      <h1 className="page-title">✅ Compliance Verification</h1>

      <button className="btn btn-primary">📋 Generate Audit Report</button>

      <table className="data-table">
        <thead>
          <tr>
            <th>Supplier</th>
            <th>Status</th>
            <th>Score</th>
            <th>Audit Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {audits.map(audit => (
            <tr key={audit.id}>
              <td>{audit.supplier}</td>
              <td>
                <span className={`badge ${audit.status.toLowerCase()}`}>
                  {audit.status}
                </span>
              </td>
              <td className="score">{audit.score}/100</td>
              <td>{audit.date}</td>
              <td>
                <button className="btn-small">View</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Transactions() {
  const txs = [
    { hash: '0x7a2c8f...', type: 'PRODUCT_CREATED', status: 'SUCCESS', date: '2026-03-26 14:23' },
    { hash: '0x3d1e4b...', type: 'SUPPLIER_DATA', status: 'SUCCESS', date: '2026-03-26 13:45' },
    { hash: '0x9f5e2a...', type: 'ESG_VIOLATION', status: 'FAILED', date: '2026-03-26 12:10' }
  ]

  return (
    <div className="page">
      <h1 className="page-title">⛓️ Blockchain Transaction Log</h1>

      <button className="btn btn-primary">📥 Export CSV</button>

      <table className="data-table">
        <thead>
          <tr>
            <th>Transaction Hash</th>
            <th>Type</th>
            <th>Status</th>
            <th>Timestamp</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {txs.map((tx, idx) => (
            <tr key={idx}>
              <td className="hash">{tx.hash}</td>
              <td>{tx.type}</td>
              <td>
                <span className={`tx-status ${tx.status.toLowerCase()}`}>
                  {tx.status}
                </span>
              </td>
              <td>{tx.date}</td>
              <td>
                <button className="btn-small">Details</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Reports() {
  return (
    <div className="page">
      <h1 className="page-title">📄 Reports & Export</h1>

      <div className="report-grid">
        <div className="report-card">
          <h3>📊 ESG Report</h3>
          <p>Monthly environmental, social, and governance metrics</p>
          <button className="btn btn-outline">Download PDF</button>
        </div>
        <div className="report-card">
          <h3>🏭 Supplier Report</h3>
          <p>Supplier performance and compliance status</p>
          <button className="btn btn-outline">Download CSV</button>
        </div>
        <div className="report-card">
          <h3>⛓️ Blockchain Report</h3>
          <p>Transaction history and data integrity verification</p>
          <button className="btn btn-outline">Download JSON</button>
        </div>
        <div className="report-card">
          <h3>📈 Analytics</h3>
          <p>Sustainability trends and KPI dashboard</p>
          <button className="btn btn-outline">Download Excel</button>
        </div>
      </div>
    </div>
  )
}

function Settings() {
  return (
    <div className="page">
      <h1 className="page-title">⚙️ Settings</h1>

      <div className="settings-form">
        <div className="setting-group">
          <label>Blockchain Network</label>
          <select>
            <option>Ethereum Mainnet</option>
            <option>Polygon</option>
            <option>Testnet</option>
          </select>
        </div>

        <div className="setting-group">
          <label>Email Notifications</label>
          <input type="checkbox" defaultChecked /> ESG Violations
          <input type="checkbox" defaultChecked /> Compliance Updates
        </div>

        <div className="setting-group">
          <label>Export Format</label>
          <select>
            <option>PDF</option>
            <option>CSV</option>
            <option>JSON</option>
          </select>
        </div>

        <button className="btn btn-primary">💾 Save Settings</button>
      </div>
    </div>
  )
}
