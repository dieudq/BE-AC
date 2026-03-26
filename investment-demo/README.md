# 💰 Investment Portfolio Management - Demo Showcase

**Project:** SonKim Investor Portal  
**Technology:** Vite + React 18  
**Status:** ✅ Running Live at `http://localhost:5173`

---

## 📊 Features Included

### 1. **Dashboard** 📈
- Tổng quan danh mục: Total invested, current value, gains
- Stats cards with real-time calculations
- Portfolio breakdown chart (phân bổ theo dự án)
- Investment cards with dividend tracking
- KYC status & wallet info display

### 2. **Project Listing** 🏢
- Browse all investment projects
- Filter by status (Active, Coming Soon)
- Progress bars showing raised vs total fund
- Expected return & minimum investment info
- Project cards with "Invest Now" buttons

### 3. **Portfolio Detail** 💼
- Detailed investment table (all positions)
- Summary cards (Total invested, Current value, Gains)
- Dividend schedule (next payout dates)
- Document vault (download contracts)
- Wallet info & KYC status
- Copy wallet address button

---

## 🎨 Design System

### Colors
- **Primary:** #3b82f6 (Blue)
- **Success:** #10b981 (Green)
- **Danger:** #ef4444 (Red)
- **Gray Scale:** 50-900

### Components
- Clean white cards with subtle shadows
- Responsive grid layouts
- Smooth hover effects & transitions
- Progress bars & status badges
- Mobile-optimized tables

---

## 📱 Responsive Design

- **Desktop:** Full layout with 2-3 column grids
- **Tablet:** Adaptive grid (1200px breakpoint)
- **Mobile:** Single column, stacked layout (768px breakpoint)

---

## 🗂️ Project Structure

```
investment-demo/
├── src/
│   ├── App.jsx              (Main app + routing)
│   ├── App.css              (Global styles)
│   ├── components/
│   │   └── Header.jsx       (Navigation header)
│   ├── pages/
│   │   ├── Dashboard.jsx    (Main dashboard)
│   │   ├── ProjectList.jsx  (Browse projects)
│   │   └── PortfolioDetail.jsx (Detailed portfolio)
│   └── styles/
│       ├── header.css
│       └── pages/
│           ├── dashboard.css
│           ├── projects.css
│           └── portfolio.css
├── vite.config.js
├── package.json
└── index.html
```

---

## 📊 Mock Data

### User (Investor)
- Name: Nguyễn Văn A
- Email: investor@sonkim.vn
- Wallet: 0x742d35Cc...595f42e9e
- KYC Status: APPROVED
- Total Invested: ₫5.5B
- Expected Return: ₫6.875B

### Projects (3 samples)
1. **The Berkley** - Căn hộ cao cấp (Active)
2. **SonKim Shophouse** - Shophouse hạng sang (Active)
3. **Riverside Residence** - Biệt thự view sông (Coming Soon)

### Portfolio (2 positions)
1. The Berkley - ₫3.5B invested, ₫3.85B current value
2. SonKim Shophouse - ₫2B invested, ₫2.025B current value

---

## 🚀 Running the Demo

```bash
cd C:\Users\ADMIN\.openclaw\workspace\investment-demo
npm run dev
```

**Server:** http://localhost:5173

---

## 💡 Use Cases

✅ **For SonKim:**
- Showcase to potential investors
- Demo investment platform capabilities
- Marketing & sales presentations
- Client portfolio management reference

✅ **For Development:**
- Foundation for GĐ1 (Investor Management)
- Data model for future tokenization (GĐ2)
- Reusable components & styling system
- Mock data structure for backend API integration

---

## 🔄 Next Steps (GĐ1 Implementation)

1. **Replace mock data** with real API endpoints
2. **Add authentication** (Email + OTP flow)
3. **Implement payment tracking** (upload proof, admin confirmation)
4. **Add event registration** (site visit, investor dinners)
5. **Create admin panel** (for SonKim management)
6. **Notification system** (email/push alerts)
7. **Document vault** (contract storage & download)
8. **Sales contact form** (Zalo/WhatsApp integration)

---

## 🎯 Key Insights for GĐ1 & GĐ2

### Data Model Ready for Tokenization (GĐ2)
- Investor profiles with unique IDs
- Project details with financial metrics
- Investment positions with dates & amounts
- Wallet addresses already tracked
- KYC status integrated
- Dividend/return calculations automated

### Next: Smart Contract Design
- 1 token = 1 suất đầu tư
- Points → Token migration (1:1)
- On-chain share register
- SPV contract per project
- Multi-sig treasury controls

---

**Created:** 2026-03-25 14:48 GMT+7  
**Status:** Production-ready demo showcase ✅
