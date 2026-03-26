// Central Mock Data Store

export const mockProjects = [
  {
    id: 1,
    name: 'Infrastructure Investment - Phase 1',
    category: 'Infrastructure',
    budget: 100000000000,
    spent: 97000000000,
    status: 'at-risk',
    progress: 60,
    riskLevel: 'warning'
  },
  {
    id: 2,
    name: 'Technology Fund - Expansion',
    category: 'Technology',
    budget: 50000000000,
    spent: 48000000000,
    status: 'on-track',
    progress: 95,
    riskLevel: 'success'
  },
  {
    id: 3,
    name: 'Real Estate Portfolio - Development',
    category: 'Real Estate',
    budget: 200000000000,
    spent: 120000000000,
    status: 'on-track',
    progress: 55,
    riskLevel: 'success'
  },
  {
    id: 4,
    name: 'Telecom Network - Upgrade',
    category: 'Telecom',
    budget: 30000000000,
    spent: 32000000000,
    status: 'at-risk',
    progress: 70,
    riskLevel: 'danger'
  }
]

export const mockAlerts = [
  {
    id: 1,
    type: 'danger',
    project: 'Telecom Network',
    issue: 'Budget overrun by ₫2B (6.7%)',
    action: 'Immediate action required',
    time: 'Action needed in 2 days'
  },
  {
    id: 2,
    type: 'warning',
    project: 'Infrastructure Investment',
    issue: 'Timeline at risk (60% done, 4 months elapsed of 6)',
    action: 'Consider acceleration plan',
    time: 'Due in 1 week'
  },
  {
    id: 3,
    type: 'warning',
    project: 'Real Estate Portfolio',
    issue: 'Monthly burn rate increasing',
    action: 'Monitor budget forecast closely',
    time: 'Ongoing'
  }
]

export const mockApprovals = [
  {
    id: 1,
    title: 'Budget Update: Infrastructure Investment Phase 1',
    status: 'pending',
    submittedBy: 'Investment Lead',
    change: 'Engineering costs increased from ₫15B to ₫16B (Labor overrun)',
    request: 'Approve budget increase of ₫1B',
    submittedDate: '2026-03-25',
    impact: 'Budget impact: +1%'
  },
  {
    id: 2,
    title: 'Progress Update: Phase 2 Deployment',
    status: 'approved',
    submittedBy: 'Investment Lead',
    change: 'Progress: 50% → 60% complete',
    request: 'Phase 2 deployment progressing on schedule',
    approvedDate: '2026-03-24',
    impact: 'Timeline on-track'
  },
  {
    id: 3,
    title: 'Infrastructure Setup Completion',
    status: 'approved',
    submittedBy: 'Technical Lead',
    change: 'Milestone: Infrastructure Setup Complete',
    request: 'Confirm Phase 1 completion',
    approvedDate: '2026-03-20',
    impact: 'No budget impact'
  }
]

export const mockDirectives = [
  {
    id: 1,
    title: 'Accelerate Phase 2 Deployment - Infrastructure Investment',
    status: 'open',
    issuedBy: 'CEO',
    directive: 'Complete Phase 2 deployment 2 weeks earlier (by mid-April instead of end-April)',
    assignedTo: 'Investment Lead',
    deadline: '2026-03-30',
    priority: 'high',
    description: 'This acceleration is critical for our Q2 launch timeline.'
  },
  {
    id: 2,
    title: 'Optimize Engineering Costs - Real Estate Portfolio',
    status: 'in-progress',
    issuedBy: 'Finance Lead',
    directive: 'Review and reduce engineering expenses by 15% without impacting timeline',
    assignedTo: 'Development Manager',
    deadline: '2026-04-10',
    priority: 'medium',
    description: 'Team submitted cost reduction plan (Cost savings: ₫2.5B identified)',
    response: 'Plan submitted: Reduce consultant hours from 2000 to 1700 hours'
  },
  {
    id: 3,
    title: 'Telecom Infrastructure - Compliance Review',
    status: 'completed',
    issuedBy: 'CTO',
    directive: 'Complete security & compliance audit before Phase 2 go-live',
    assignedTo: 'Compliance Lead',
    completedDate: '2026-03-22',
    priority: 'high',
    description: 'Audit passed all requirements. ✓'
  }
]

export const calculateStats = (projects) => {
  const totalBudget = projects.reduce((sum, p) => sum + p.budget, 0)
  const totalSpent = projects.reduce((sum, p) => sum + p.spent, 0)
  const totalRemaining = totalBudget - totalSpent
  const avgProgress = Math.round(projects.reduce((sum, p) => sum + p.progress, 0) / projects.length)
  const atRiskCount = projects.filter(p => p.riskLevel === 'danger').length

  return {
    totalBudget,
    totalSpent,
    totalRemaining,
    avgProgress,
    atRiskCount,
    burnRate: Math.round(totalSpent / 4),
    portfolioHealth: 78
  }
}

export const categories = ['Infrastructure', 'Technology', 'Real Estate', 'Telecom', 'Other']
export const statuses = ['on-track', 'at-risk', 'completed', 'on-hold']
export const priorities = ['high', 'medium', 'low']
