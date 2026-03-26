import React, { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import Projects from './pages/Projects'
import BudgetTracking from './pages/BudgetTracking'
import Approvals from './pages/Approvals'
import Directives from './pages/Directives'
import Analytics from './pages/Analytics'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')

  return (
    <div className="app">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <main className="main-content">
        {currentPage === 'dashboard' && <Dashboard />}
        {currentPage === 'projects' && <Projects />}
        {currentPage === 'budget' && <BudgetTracking />}
        {currentPage === 'approvals' && <Approvals />}
        {currentPage === 'directives' && <Directives />}
        {currentPage === 'analytics' && <Analytics />}
      </main>
    </div>
  )
}

export default App
