# twendee - Quản Lý Danh Mục Đầu Tư
## Pages & Features Summary

---

## 📋 FEATURES CẦN QUẢN LÝ

### **1. Theo Dõi Tiến Độ, Doanh Thu, Chi Phí**

#### **Mô Hình Dữ Liệu Tiến Độ (Chuẩn Hóa)**
- 📊 **Progress Tracking Model:**
  - Milestone phases (GĐ1, GĐ2, GĐ3)
  - Completion percentage per phase
  - Timeline: Planned vs Actual dates
  - Status: On-track, At-risk, Delayed, Completed
  - Last update timestamp
  - Progress history (version control)

#### **Giao Cho Ai Thực Hiện - Trách Nhiệm & Phê Duyệt**
- 👤 **Responsibility Matrix:**
  - Project Manager: Người chịu trách nhiệm chính
  - Team Lead: Execution owner
  - Finance Officer: Budget approval
  - Executive Sponsor: Strategic oversight
  - Approval Chain: Multi-level approvals
  - Escalation Contact: For critical issues
  - RACI Matrix: (Responsible, Accountable, Consulted, Informed)

---

### **2. Hệ Thống Hóa Chỉ Đạo Từ Ban Điều Hành (Decision/Directive Management)**

#### **Directive Management System:**
- 📋 **Create Directive:**
  - Directive title & detailed description
  - Assign to: Project PM (dropdown)
  - Priority: High / Medium / Low
  - Deadline: Specific date
  - Status: Open → In-Progress → Completed
  
- 📤 **Send & Track:**
  - Visible to assigned PM
  - Real-time notification
  - Read receipt
  - Response required flag
  
- ✅ **Acknowledge & Execute:**
  - PM marks as "Acknowledged"
  - PM submits execution plan
  - PM marks as "Completed" with proof
  
- 📊 **Track Compliance:**
  - Compliance rate per PM
  - On-time completion tracking
  - Escalate overdue directives
  - Audit trail of all actions

---

### **3. Quản Trị Ngân Sách Theo Từng Dự Án (Budget & Cost Control)**

#### **Cấu Phần Ngân Sách Cần Quản Lý:**
- 💰 **Budget Components:**
  - Labor costs (PM, Team, Consulting)
  - Hardware/Infrastructure costs
  - Software licenses & subscriptions
  - Services & outsourcing
  - Contingency reserve (5-10%)
  - Overhead allocation

#### **Phân Rã Ngân Sách:**
- 📊 **Budget Breakdown:**
  - By phase (GĐ1: 30%, GĐ2: 50%, GĐ3: 20%)
  - By month (Month 1-12)
  - By category (Labor, Hardware, Services, etc)
  - By quarter (Q1, Q2, Q3, Q4)
  
#### **Cảnh Báo Sớm & KPI Tài Chính Dự Án:**
- ⚠️ **Financial Alerts:**
  - Budget spent > 50% → Yellow alert
  - Budget spent > 80% → Red alert
  - Over-budget > 5% → Critical
  - Cost variance trend (increasing/decreasing)
  - Burn rate: Spend/month exceeds plan
  - Forecast: Projected final cost vs budget
  - Cash flow: Monthly spend pattern
  
- 📈 **Financial KPIs:**
  - Budget Health: (Budget - Spent) / Budget × 100%
  - Cost Variance: (Actual - Planned) / Planned × 100%
  - Burn Rate: Avg monthly spending
  - ROI: Value delivered vs cost
  - Cost per milestone
  - Cost efficiency ratio

---

### **4. Chức Năng Hệ Thống Nên Yêu Cầu**

#### **DASHBOARD CẤP TẬP ĐOÀN (Portfolio View)**

**Overview Section:**
- 📊 **Portfolio KPIs (6 cards):**
  - Total Budget allocated
  - Total Spent to date
  - Remaining budget
  - Portfolio Health % (on-track projects)
  - Average Progress %
  - At-Risk projects count

- 💵 **Budget Overview Bar:**
  - Visual: Spent vs Remaining bars
  - Total budget label
  - Export & Refresh buttons

- 🏢 **Active Projects Grid:**
  - Filter by: Category, Status
  - Sort by: Name, Budget, Progress, Status
  - Project cards showing:
    - Project name & category
    - Status badge (On Track / At Risk)
    - Budget, Spent, Remaining
    - Progress bar %
    - "View Details →" CTA button
    - Action icons (Edit, Archive, More)

- 🚨 **Critical Alerts Section:**
  - High-priority alerts from all projects
  - Color-coded: Warning (yellow) / Danger (red)
  - Quick action buttons: Review, Analyze, Dismiss
  - Alert count badge

---

#### **TRANG DỰ ÁN (Project Workspace)**

**Project Detail Page with 6 Tabs:**

**Tab 1: Overview**
- Project description
- Key metadata: PM, Timeline, Category, Location
- Status indicator
- Progress timeline with phases

**Tab 2: Timeline & Phases**
- Phase list (GĐ1, GĐ2, GĐ3)
- Phase status icons: ✓ completed, ● active, ○ pending
- Phase dates & descriptions
- Milestone tracking

**Tab 3: Budget**
- Budget item form to add items
- Budget breakdown table:
  - Item name (Labor, Hardware, Services, etc)
  - Allocation amount
  - Spent amount
  - Remaining amount
  - Health bar (color-coded: Green/Yellow/Red)
- Budget summary: Total, Spent, Remaining
- Over-budget indicator (if applicable)

**Tab 4: Team & Responsibility**
- Team member cards (Avatar, Name, Role)
- PM assignment
- Approver chain (Who approves what)
- Contact info & escalation contacts
- Add/Remove team members

**Tab 5: Directives**
- Open directives (awaiting PM action)
- Completed directives (with dates)
- Create directive button
- Directive status badges
- Priority indicators

**Tab 6: History & Updates**
- Changelog of all updates
- Who changed what, when
- Update approval status
- Change history (before/after)
- Comments & notes

---

#### **ADDITIONAL PAGES NEEDED:**

**Budget Tracking Page**
- Summary cards: Total Budget, Spent, Remaining, Variance
- Filter by: Category, Period
- Sort by: Name, Variance %, Spent
- Data table:
  - Project name
  - Category
  - Budget, Spent, Remaining
  - Variance % (color-coded)
  - Status badge
- Totals row
- Variance alerts

**Approvals Page**
- Status filter: All, Pending, Approved, Rejected
- Approval queue showing:
  - Update title & description
  - Project & submitter
  - Change details
  - Budget impact (if any)
- Action buttons: Approve, Request Changes, Reject
- Status footer messages
- Only show buttons for pending items

**Directives Page**
- Status filter: All, Open, In-Progress, Completed
- Directive cards showing:
  - Title & description
  - Priority (High/Medium/Low) badge
  - Status badge
  - Issued by & deadline
  - Assigned PM
- Action buttons (based on status):
  - Open: Mark In-Progress, Mark Completed
  - In-Progress: Mark Completed
  - Completed: Footer with date
- Create directive button & modal form

**Analytics Page**
- 4 KPI cards with trend indicators:
  - Total Budget
  - Total Spent (with % trend)
  - Remaining Budget
  - At-Risk Projects count
- Monthly spending trend chart (6-month bars)
- Category performance table:
  - Category, Project count, Budget, Spent
  - Progress bar
  - Status indicator (Alert/Good)
- Export buttons: PDF, Excel, Email, Schedule

**Header Navigation**
- Logo: 🌟 twendee (gradient text)
- Nav buttons: Dashboard, Budget, Approvals, Directives, Analytics
- Active state indicator (gradient underline)
- Settings button (future)
- User menu

---

## 🎯 FEATURE ORGANIZATION BY TYPE

| Feature Type | Location | Implementation |
|---|---|---|
| **Progress Tracking** | Dashboard, Project Detail (Tab 1-2), Analytics | Timeline, Phase status, Progress bar |
| **Responsibility** | Project Detail (Tab 4), Directives | RACI matrix, Assignment forms |
| **Decision/Directive Mgmt** | Directives page, Project Detail (Tab 5) | Create form, Status tracking, Compliance |
| **Budget Management** | Budget Tracking, Project Detail (Tab 3), Analytics | Budget items, Variance alerts, KPIs |
| **Cost Control** | Budget Tracking, Project Detail (Tab 3), Dashboard | Alerts, Forecasts, Burn rate |
| **Financial KPIs** | Dashboard (stats), Analytics | Health %, Cost variance, Efficiency ratios |

---

## 📊 SUMMARY TABLE

| Page | Primary Function | Key Features |
|------|---|---|
| **Dashboard** | Portfolio overview | 6 KPI cards, Budget bar, Projects grid, Alerts |
| **Project Detail** | Deep dive into project | 6 tabs (Overview, Timeline, Budget, Team, Directives, History) |
| **Budget Tracking** | Financial monitoring | Summary cards, Table, Variance alerts, Sorting |
| **Approvals** | Approval workflow | Queue, Approve/Reject buttons, Status updates |
| **Directives** | Executive directives | Create form, Status tracking, Compliance monitoring |
| **Analytics** | Performance insights | KPI cards, Charts, Category breakdown, Exports |

---

## 📱 NAVIGATION STRUCTURE

```
Header:
├─ Logo / Home
├─ Dashboard (Portfolio View)
├─ Budget (Budget Tracking)
├─ Approvals (+ pending count badge)
├─ Directives (+ open count badge)
├─ Analytics (Reports & Insights)
├─ Settings (Future - Admin only)
└─ User menu (Profile, Logout)
```

---

## ✅ IMPLEMENTATION STATUS

**Core Requirement Analysis:**
- ✅ Theo dõi tiến độ (Progress Tracking) → Dashboard + Project Detail
- ✅ Giao cho ai thực hiện (Responsibility) → Project Detail Tab 4 + Directives
- ✅ Chỉ đạo từ ban điều hành (Directives) → Directives page + Project Detail Tab 5
- ✅ Quản trị ngân sách (Budget Management) → Budget Tracking + Project Detail Tab 3 + Analytics
- ✅ Cảnh báo sớm (Early Alerts) → Dashboard alerts + Budget page alerts
- ✅ KPI tài chính (Financial KPIs) → Dashboard stats + Analytics page
- ✅ Dashboard cấp tập đoàn (Portfolio Dashboard) → Dashboard page
- ✅ Trang dự án (Project Workspace) → Project Detail page with 6 tabs

---

**Status:** Requirements analyzed and mapped to features ✅  
**Next:** Backend API integration for real data

Tất cả yêu cầu đã được phân tích và lập kế hoạch! 🎉
