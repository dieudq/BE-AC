import React, { useState, useEffect } from 'react'
import './App.css'
import Dashboard from './pages/Dashboard'
import ProjectList from './pages/ProjectList'
import PortfolioDetail from './pages/PortfolioDetail'
import Header from './components/Header'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [user, setUser] = useState(null)
  const [portfolioData, setPortfolioData] = useState(null)

  useEffect(() => {
    // Initialize mock user & data
    const mockUser = {
      id: 'investor_001',
      name: 'Nguyễn Văn A',
      email: 'investor@sonkim.vn',
      wallet: '0x742d35Cc6634C0532925a3b844Bc9e7595f42e9e',
      kycStatus: 'APPROVED',
      totalInvested: 5500000000, // VND
      totalExpectedReturn: 6875000000
    }

    const mockProjects = [
      {
        id: 'project_1',
        name: 'The Berkley - Căn hộ cao cấp',
        location: 'Bình Thạnh, TPHCM',
        thumbnail: '🏢',
        totalFund: 2000000000,
        raised: 1850000000,
        expectedReturn: 22.5,
        status: 'ACTIVE',
        description: 'Dự án căn hộ cao cấp 5 sao',
        minInvestment: 100000000
      },
      {
        id: 'project_2',
        name: 'SonKim Land - Shophouse',
        location: 'Quận 1, TPHCM',
        thumbnail: '🏬',
        totalFund: 1500000000,
        raised: 1200000000,
        expectedReturn: 18.0,
        status: 'ACTIVE',
        description: 'Dự án shophouse hạng sang',
        minInvestment: 150000000
      },
      {
        id: 'project_3',
        name: 'Riverside Residence',
        location: 'Thảo Điền, TPHCM',
        thumbnail: '🌳',
        totalFund: 3000000000,
        raised: 2500000000,
        expectedReturn: 20.0,
        status: 'COMING_SOON',
        description: 'Biệt thự view sông Sài Gòn',
        minInvestment: 200000000
      }
    ]

    const mockPortfolio = [
      {
        id: 'port_1',
        projectId: 'project_1',
        projectName: 'The Berkley',
        investmentAmount: 3500000000,
        investmentDate: '2026-01-15',
        expectedReturn: 4375000000,
        currentValue: 3850000000,
        gain: 350000000,
        gainPercent: 10.0,
        status: 'ACTIVE',
        nextDividend: '2026-07-15',
        dividendAmount: 262500000
      },
      {
        id: 'port_2',
        projectId: 'project_2',
        projectName: 'SonKim Shophouse',
        investmentAmount: 2000000000,
        investmentDate: '2026-02-01',
        expectedReturn: 2500000000,
        currentValue: 2025000000,
        gain: 25000000,
        gainPercent: 1.25,
        status: 'ACTIVE',
        nextDividend: '2026-08-01',
        dividendAmount: 150000000
      }
    ]

    setUser(mockUser)
    setPortfolioData({
      projects: mockProjects,
      portfolio: mockPortfolio
    })
  }, [])

  if (!user || !portfolioData) {
    return <div style={{ padding: '20px', textAlign: 'center' }}>Loading...</div>
  }

  return (
    <div className="app">
      <Header user={user} currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <main className="main-content">
        {currentPage === 'dashboard' && (
          <Dashboard user={user} portfolio={portfolioData.portfolio} projects={portfolioData.projects} />
        )}
        {currentPage === 'projects' && (
          <ProjectList projects={portfolioData.projects} setCurrentPage={setCurrentPage} />
        )}
        {currentPage === 'portfolio' && (
          <PortfolioDetail user={user} portfolio={portfolioData.portfolio} projects={portfolioData.projects} />
        )}
      </main>
    </div>
  )
}

export default App
