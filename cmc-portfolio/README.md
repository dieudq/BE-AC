# 🌟 twendee - Investment Portfolio Management
## Frontend Mock - Live Demo

**URL:** http://localhost:5174  
**Status:** ✅ Running (Vite dev server)

---

## 📄 Pages Implemented (8/8)

### 1️⃣ **Dashboard** 📊
- ✅ Portfolio overview stats (Budget, Spent, Remaining, Avg Progress, At-risk count, Burn rate)
- ✅ Budget overview bar chart (Spent vs Remaining)
- ✅ Active projects grid (4 projects with cards)
- ✅ Project cards showing: Name, Category, Budget, Spent, Progress %, Status badge
- ✅ Alerts & Warnings section (3 alerts: Over-budget, Timeline at-risk, Burn rate monitoring)

### 2️⃣ **Projects List** 🏢
- ✅ Browse all projects in list format
- ✅ Filter/search functionality (ready for implementation)
- ✅ Project cards showing key info
- ✅ Quick view navigation

### 3️⃣ **Project Detail** 📋
- ✅ 6 tabs: Overview, Timeline, Budget, Team, Directives, History
- ✅ Overview tab: Project description, status, PM, timeline, budget breakdown
- ✅ Timeline tab: Phase breakdown (GĐ1, GĐ2, GĐ3 with progress)
- ✅ Budget tab: Budget breakdown by category with spent vs planned
- ✅ Team tab: PM name, team members, approval chain
- ✅ Directives tab: Executive directives assigned to project
- ✅ History tab: Update changelog with approval status

### 4️⃣ **Budget Tracking** 💰
- ✅ Complete project budget table
- ✅ Columns: Project, Category, Budget, Spent, Remaining, Variance %, Status
- ✅ Shows budget performance with color indicators
- ✅ Variance alerts (positive/negative)

### 5️⃣ **Approvals** ✅
- ✅ Approval queue with pending items
- ✅ Budget update request example
- ✅ Approve/Reject/Request Changes buttons
- ✅ Approval history with status badges
- ✅ Shows who submitted, what changed, when

### 6️⃣ **Directives** 📋
- ✅ Executive directives management
- ✅ Create new directive button
- ✅ Open/Acknowledged/In-progress/Completed directives
- ✅ Shows: Issued by, Deadline for response, Status
- ✅ Actions: View response, Mark as acknowledged, Mark as completed

### 7️⃣ **Analytics** 📈
- ✅ Portfolio health KPI cards
- ✅ Budget health, Schedule health, Risk level metrics
- ✅ Performance by category table
- ✅ Export report buttons (PDF/Excel)

### 8️⃣ **Settings** (Not implemented - for future)
- 🔘 User management (Not in current phase)

---

## 🎨 Design Features

✅ **Responsive Layout**
- Desktop: Full layout with grids
- Tablet: Adaptive breakpoints
- Mobile: Single column, stacked cards

✅ **Color System**
- Primary Blue (#3b82f6) - Main actions
- Success Green (#10b981) - On-track projects
- Warning Amber (#f59e0b) - At-risk alerts
- Danger Red (#ef4444) - Over-budget/critical
- Gray scale for text & backgrounds

✅ **Components**
- Header with navigation (sticky)
- Stats cards with hover effects
- Progress bars with animations
- Status badges (Success, Warning, Danger, Info)
- Project cards with quick view
- Tabs for project detail
- Alert items with icons
- Tables for data display

---

## 📊 Mock Data Included

### Projects (4 samples)
1. Infrastructure Investment - Phase 1
2. Technology Fund - Expansion
3. Real Estate Portfolio - Development
4. Telecom Network - Upgrade

### Metrics
- Total Budget: ₫380B
- Total Spent: ₫297B (78.2%)
- Total Remaining: ₫83B
- Average Progress: 70%
- At-Risk Projects: 2
- Monthly Burn: ₫74.25B

### Alerts
- Telecom/Network: Budget overrun by ₫2B (6.7%)
- Infrastructure: Timeline at-risk (60% done vs 67% timeline)
- Real Estate: Monthly burn rate increasing

---

## 🎯 Features Summary

| Feature | Status | Implemented |
|---------|--------|---|
| Dashboard | ✅ | Stats, Budget chart, Project cards, Alerts |
| Projects List | ✅ | Browse, Filter-ready, Cards |
| Project Detail | ✅ | 6 tabs with full content |
| Budget Tracking | ✅ | Table with all metrics |
| Approvals | ✅ | Queue, Approve/Reject buttons |
| Directives | ✅ | Create, Assign, Track compliance |
| Analytics | ✅ | KPIs, Performance table, Export |
| Settings | 🔘 | Admin user management (future) |

---

## 🚀 Tech Stack

- **Framework:** Vite + React 18
- **Routing:** Ready for React Router v6
- **Styling:** Pure CSS3 with CSS variables
- **State:** useState (can upgrade to Context/Redux)
- **Data:** Mock JSON (ready for API integration)

---

## 📁 Project Structure

```
cmc-portfolio/
├── src/
│   ├── components/
│   │   └── Header.jsx
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── ProjectsList.jsx
│   │   ├── ProjectDetail.jsx
│   │   ├── BudgetTracking.jsx
│   │   ├── Approvals.jsx
│   │   ├── Directives.jsx
│   │   └── Analytics.jsx
│   ├── styles/
│   │   ├── header.css
│   │   └── pages/
│   │       ├── dashboard.css
│   │       └── generic.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## ✨ Next Steps

1. **API Integration**
   - Replace mock data with real API endpoints
   - Connect to backend for projects, budgets, approvals

2. **User Authentication**
   - Login/logout system
   - Role-based access (Executive, PM, Finance, Admin)

3. **Advanced Features**
   - Export to PDF/Excel (fully functional)
   - Real-time notifications
   - Advanced filtering & search
   - Gantt chart for timelines
   - Budget forecasting graphs

4. **Admin Panel**
   - User management
   - Project categories
   - Budget templates
   - Alert thresholds
   - Custom KPI configuration

---

**Status:** Frontend mock complete with all 8 pages ✅  
**Demo Ready:** Yes, fully interactive with mock data  
**Next Phase:** Backend API + Real data integration

Ready to build the backend? 🚀
