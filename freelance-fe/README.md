# 🚀 Freelance Platform - Frontend Only

A complete React frontend mockup for a Web3-based freelance platform with full order flow, fee calculation, and hash simulation.

## 📁 Project Structure

```
freelance-fe/
├── src/
│   ├── pages/
│   │   ├── Home.jsx                    # Landing page
│   │   ├── JobsList.jsx               # Browse jobs
│   │   ├── JobDetail.jsx              # Job details + freelancer selection
│   │   ├── OrdersList.jsx             # My orders list
│   │   ├── OrderDetail.jsx            # Complete order flow (MAIN PAGE)
│   │   ├── DisputeCenter.jsx          # Dispute management
│   │   └── Profile.jsx                # User profile
│   │
│   ├── components/
│   │   └── Layout/
│   │       ├── Header.jsx
│   │       └── Footer.jsx
│   │
│   ├── utils/
│   │   ├── mock-data.js               # Fake data
│   │   ├── hash-generator.js          # Hash simulation
│   │   ├── fee-calculator.js          # Fee calculation logic
│   │   └── constants.js               # App constants
│   │
│   ├── styles/
│   │   ├── globals.css
│   │   ├── pages/
│   │   └── components/
│   │
│   ├── App.jsx                         # Router setup
│   ├── main.jsx                        # Entry point
│   └── index.css                       # Base styles
│
├── public/
│   └── index.html
│
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 Quick Start

### 1️⃣ Install Dependencies
```bash
npm install
```

### 2️⃣ Run Development Server
```bash
npm run dev
```

Server opens at: **http://localhost:3000**

### 3️⃣ Build for Production
```bash
npm run build
```

---

## 📊 Pages Overview

### **Home** (`/`)
Landing page with features overview

### **Jobs** (`/jobs`)
Browse and filter available jobs by category and tier

### **Job Detail** (`/jobs/:jobId`)
- View job details
- Select freelancer
- See fee breakdown
- Create order

### **Orders** (`/orders`)
List all your orders with status

### **Order Detail** (`/order/:orderId`) - **MAIN FLOW**
Complete order lifecycle:
1. **PENDING_PAYMENT** - Lock payment in escrow
2. **PAYMENT_CONFIRMED** - Freelancer can start
3. **IN_PROGRESS** - Freelancer is working
4. **SUBMITTED** - Freelancer submits work
5. **COMPLETED** - Client approves + rates

Features:
- ✅ Dynamic fee calculation by tier
- ✅ Hash generation (escrow, tx, payment)
- ✅ Request revisions
- ✅ Open disputes
- ✅ Rate work
- ✅ Timeline tracking

### **Disputes** (`/disputes?orderId=...`)
Open and track disputes with:
- Dispute reason selection
- Description
- Auto-resolve info
- Refund calculation

### **Profile** (`/profile`)
User information and settings

---

## 💰 Fee Structure

### STANDARD Tier
- Base: $100
- Client Fee: 5% = $5
- Freelancer Commission: 20% = $20
- **Client Pays: $105**
- **Freelancer Gets: $80**
- Platform Revenue: $25

### PREMIUM Tier
- Client Fee: 5% = $5
- Freelancer Commission: 15% = $15
- **Client Pays: $105**
- **Freelancer Gets: $85**
- Platform Revenue: $20

### DELUXE Tier
- Client Fee: 5% = $5
- Freelancer Commission: 10% = $10
- **Client Pays: $105**
- **Freelancer Gets: $90**
- Platform Revenue: $15

---

## 🔐 Hash Simulation

All hashes are simulated (for demo purposes):

### Generated Hashes:
1. **Escrow Hash** - Unique escrow address
   ```
   escrow_a1b2c3d4e5f6g7h8...
   ```

2. **Transaction Hash** - Blockchain tx
   ```
   0xa1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6...
   ```

3. **Payment Hash** - Payment confirmation
   ```
   pay_a1b2c3d4e5f6g7...
   ```

4. **Dispute Hash** - Dispute reference
   ```
   dispute_a1b2c3d4e5f6g7h8...
   ```

5. **Rating Hash** - Rating reference (onchain)
   ```
   rating_a1b2c3d4e5f6g7h8...
   ```

---

## 🎯 Test Flow

### 1. Create an Order
1. Go to `/jobs`
2. Click "View & Bid"
3. Select a freelancer
4. Click "Create Order"

### 2. Lock Payment
1. On order detail, click "Lock Payment in Escrow"
2. See escrow & tx hashes generated
3. Status changes to PAYMENT_CONFIRMED

### 3. Complete Work
1. Click "Start Work" (simulating freelancer)
2. Click "Submit Work"
3. As client, click "Approve & Release Payment"

### 4. Rate the Work
1. After completion, rate with ⭐
2. Add feedback
3. Submit rating

### 5. Open a Dispute (Optional)
1. On order, click "Open Dispute"
2. Select reason and description
3. See refund calculation
4. Check dispute timeline

---

## 📦 Technologies

- **React 18** - UI library
- **React Router** - Navigation
- **Vite** - Build tool
- **Vanilla CSS** - Styling

---

## 🔄 Data Persistence

All orders are saved to `localStorage` and persist across page refreshes:

```javascript
localStorage.getItem('freelance_orders')
```

---

## 🎨 Customization

### Change Mock Data
Edit `src/utils/mock-data.js`:
- Users
- Jobs
- Freelancers
- Orders

### Modify Fee Rates
Edit `src/utils/fee-calculator.js`:
- Tier percentages
- Dispute fee amount

### Adjust Hashing
Edit `src/utils/hash-generator.js`:
- Hash algorithms
- Hash formats

---

## ⚡ Key Features Implemented

✅ Complete order lifecycle
✅ Dynamic fee calculation by tier
✅ Hash simulation (escrow, tx, payment)
✅ Dispute system with auto-resolve
✅ Revision requests
✅ Rating system (5-star + feedback)
✅ Timeline tracking
✅ Responsive design
✅ Local storage persistence
✅ Wallet address display

---

## 📝 Notes

This is a **frontend-only mockup**. For production:

1. Replace `mock-data.js` with real API calls
2. Use actual cryptographic hashing (Web3.js, ethers.js)
3. Integrate with blockchain (contract calls)
4. Implement real authentication
5. Add WebSocket for real-time updates
6. Deploy to production server

---

## 🚀 Next Steps

1. **Backend Integration**
   - Replace mock data with API calls
   - Add authentication
   - Real database

2. **Blockchain Integration**
   - Web3.js or ethers.js
   - Smart contract calls
   - Real transaction hashing

3. **UI/UX Improvements**
   - More detailed animations
   - Better error handling
   - Loading states

4. **Features to Add**
   - Real-time chat
   - File upload
   - Video calls
   - Notifications
   - KYC verification flow

---

## 📞 Support

For questions or issues, check the code comments or create an issue.

Happy coding! 🎉
