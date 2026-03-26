# 🎭 Role-Based Access Control (RBAC)

## 3 ROLES

### 1️⃣ CLIENT ROLE

**Permissions:**
- ✅ Create jobs
- ✅ View job bids from freelancers
- ✅ Hire freelancers
- ✅ Lock payment in escrow
- ✅ Approve & release payment
- ✅ Request revisions
- ✅ Rate freelancers
- ✅ Open disputes
- ✅ View profile & wallet
- ✅ Withdraw earnings (from disputes/refunds)
- ❌ Browse jobs
- ❌ Submit proposals
- ❌ View other clients' jobs in job list

**Pages Accessible:**
- 🏠 Home
- 📝 My Jobs (create, manage, view bids)
- 📦 Orders (view as client)
- ⚠️ Disputes
- 👤 Profile
- Header: Logo, Orders, Disputes, Profile, Wallet, Logout

---

### 2️⃣ FREELANCER ROLE

**Permissions:**
- ✅ Browse jobs from other clients
- ✅ Submit proposals/bids
- ✅ View submitted proposals
- ✅ Start work on accepted jobs
- ✅ Submit completed work
- ✅ Request revision replies
- ✅ Rate clients
- ✅ Open disputes
- ✅ View profile & wallet
- ✅ Withdraw earnings
- ❌ Create jobs
- ❌ View other freelancers' proposals
- ❌ Access "My Jobs" page

**Pages Accessible:**
- 🏠 Home
- 🔍 Browse Jobs (find jobs, apply)
- 📦 Orders (view as freelancer)
- ⚠️ Disputes
- 👤 Profile
- Header: Logo, Browse Jobs, Orders, Disputes, Profile, Wallet, Logout

---

### 3️⃣ ADMIN ROLE

**Permissions:**
- ✅ View all users
- ✅ View all jobs
- ✅ View all orders
- ✅ View all disputes
- ✅ Resolve disputes (manual)
- ✅ Approve/reject KYC verification
- ✅ Suspend/ban users
- ✅ View platform statistics
- ✅ View transaction history
- ❌ Create jobs
- ❌ Submit proposals
- ❌ Access client/freelancer features

**Pages Accessible:**
- 📊 Admin Dashboard
- 👥 Users Management
- 📋 All Jobs
- 📦 All Orders
- ⚠️ Disputes (resolve)
- 📈 Analytics
- Header: Logo, Admin navigation, Logout

---

## 🔄 NAVIGATION DIFFERENCES

### CLIENT HEADER
```
Logo | Home | My Jobs | Orders | Disputes | Profile | 👤 User | 🚪 Logout
```

### FREELANCER HEADER
```
Logo | Home | Browse Jobs | Orders | Disputes | Profile | 👤 User | 🚪 Logout
```

### ADMIN HEADER
```
Logo | Dashboard | Users | Jobs | Orders | Disputes | Analytics | 👤 Admin | 🚪 Logout
```

---

## 🔐 LOGIN FLOW

### Login Page

```
Login Form:
  ├─ Email (or Wallet Address for Web3)
  ├─ Password (or Connect Wallet)
  ├─ Radio: Select Role
  │   ├─ ◉ Client
  │   ├─ ◉ Freelancer
  │   └─ ◉ Admin (admin@freelance.com only)
  └─ Button: "Login" / "Connect Wallet"

After Login:
  └─ Redirect to role-specific dashboard
     ├─ Client → My Jobs or Orders
     ├─ Freelancer → Browse Jobs
     └─ Admin → Admin Dashboard
```

---

## 📊 USER OBJECT (localStorage)

```javascript
{
  id: 'user_1',
  name: 'John Client',
  email: 'client@example.com',
  wallet: '0x742d35Cc6634C0532925a3b844Bc9e7595f42e9e',
  avatar: '👤',
  role: 'CLIENT', // or 'FREELANCER' or 'ADMIN'
  kycStatus: 'APPROVED', // PENDING, REJECTED
  
  // Client specific
  clientRating: 4.8,
  jobsCreated: 5,
  
  // Freelancer specific
  freelancerRating: 4.9,
  jobsCompleted: 12,
  skills: ['Web Dev', 'React', 'Node.js'],
  
  // Admin specific
  adminLevel: 'SUPER', // SUPER, MODERATOR
}
```

---

## 🎯 PAGE ACCESS BY ROLE

| Page | Client | Freelancer | Admin |
|------|--------|-----------|-------|
| Home | ✅ | ✅ | ✅ |
| My Jobs | ✅ | ❌ | ❌ |
| Browse Jobs | ❌ | ✅ | ❌ |
| Job Bids | ✅ | ❌ | ✅ |
| Orders | ✅ | ✅ | ✅ (view all) |
| Disputes | ✅ | ✅ | ✅ (manage) |
| Profile | ✅ | ✅ | ✅ (admin profile) |
| Admin Dashboard | ❌ | ❌ | ✅ |
| Users Management | ❌ | ❌ | ✅ |
| Analytics | ❌ | ❌ | ✅ |

---

## 🚀 IMPLEMENTATION STEPS

### 1. Update User Mock Data

```javascript
// Mock different user types
const users = {
  'user_1': { role: 'CLIENT', name: 'John Client', ... },
  'user_2': { role: 'FREELANCER', name: 'Jane Dev', ... },
  'user_3': { role: 'ADMIN', name: 'Admin User', ... }
}
```

### 2. Create Role-Based Routes

```javascript
// App.jsx routing
const routes = [
  { path: '/', element: <Home /> }, // All roles
  { path: '/my-jobs', element: <PrivateRoute role="CLIENT"><MyJobs /></PrivateRoute> },
  { path: '/browse-jobs', element: <PrivateRoute role="FREELANCER"><BrowseJobs /></PrivateRoute> },
  { path: '/admin', element: <PrivateRoute role="ADMIN"><AdminDashboard /></PrivateRoute> },
  // ... more routes
]
```

### 3. Update Header Component

```javascript
// Header shows different nav based on user.role
function Header({ user }) {
  return (
    <header>
      {user.role === 'CLIENT' && <ClientNav />}
      {user.role === 'FREELANCER' && <FreelancerNav />}
      {user.role === 'ADMIN' && <AdminNav />}
    </header>
  )
}
```

### 4. Create PrivateRoute Component

```javascript
// Protects pages, redirects if wrong role
function PrivateRoute({ role, children }) {
  const user = getCurrentUser()
  
  if (!user) return <Navigate to="/login" />
  if (user.role !== role) return <Navigate to="/" />
  
  return children
}
```

---

## 🔄 FEATURE DIFFERENCES

### CLIENTS SEE IN ORDERS:
- 💳 Lock Payment
- ✅ Approve & Release Payment
- 💬 Request Revision
- ⭐ Rate Freelancer
- ⚠️ Open Dispute

### FREELANCERS SEE IN ORDERS:
- ⚙️ Start Work
- 📤 Submit Work
- 💬 Reply to Revision
- ⭐ Rate Client
- ⚠️ Open Dispute

### ADMIN SEES IN ORDERS:
- 📊 View order details
- 💰 View payment breakdown
- ⚠️ Resolve disputes
- 🔍 View all user activity
- 🚫 Cancel/refund orders if needed

---

## 📦 ORDERS FILTERING

### CLIENT SEES:
- Orders where client_id = current_user.id
- Can see freelancer details
- Can manage own jobs/payments

### FREELANCER SEES:
- Orders where freelancer_id = current_user.id
- Can see client details
- Can submit work/reply revisions

### ADMIN SEES:
- ALL orders
- Can see both parties
- Can resolve disputes
- Can view payment history

---

## 💰 PAYMENT FLOW BY ROLE

### CLIENT:
- Sees: Job amount + 5% platform fee
- Pays: Full amount to escrow
- Receives: Refund if dispute resolved in favor

### FREELANCER:
- Sees: Job amount - commission%
- Receives: Payment after client approval
- Earns: Commission goes to platform

### ADMIN:
- Sees: All payments, fees, commissions
- Can: Adjust fees, refund amounts, resolve disputes
- Tracks: Revenue, transaction history

---

## 🔐 ADMIN-ONLY ACTIONS

```
✅ Suspend/ban user account
✅ Resolve disputed payments
✅ Approve/reject KYC documents
✅ View all user wallets & transactions
✅ Override order status
✅ View platform analytics
✅ Manage commission rates
✅ Create admin announcements
```

---

## 🎪 EXAMPLE USER SCENARIOS

### Scenario 1: Client John Creates a Job

```
John (CLIENT) logs in
  → My Jobs page
  → Create new job (only clients see this)
  → View bids from freelancers
  → Hire freelancer
  → Lock payment
  → Approve when done
  → Rate freelancer
```

### Scenario 2: Freelancer Jane Finds Work

```
Jane (FREELANCER) logs in
  → Browse Jobs page (only freelancers see this)
  → Find John's job
  → Submit proposal
  → John accepts
  → Start work
  → Submit completed work
  → Rate John
```

### Scenario 3: Admin Resolves Dispute

```
Admin (ADMIN) logs in
  → Disputes page (can see all)
  → View John vs Jane dispute
  → Review evidence
  → Make decision (refund/release/split)
  → Dispute resolved
```

---

## 📝 MOCK DATA SETUP

```javascript
// Different users for each role
const mockUsers = {
  'user_1': {
    id: 'user_1',
    name: 'Alice Client',
    email: 'alice@example.com',
    role: 'CLIENT',
    wallet: '0x1234...',
    clientRating: 4.8,
    kycStatus: 'APPROVED'
  },
  'user_2': {
    id: 'user_2',
    name: 'Bob Developer',
    email: 'bob@example.com',
    role: 'FREELANCER',
    wallet: '0x5678...',
    freelancerRating: 4.9,
    skills: ['React', 'Node.js'],
    kycStatus: 'APPROVED'
  },
  'user_3': {
    id: 'user_3',
    name: 'Admin User',
    email: 'admin@freelance.com',
    role: 'ADMIN',
    wallet: '0x9999...',
    adminLevel: 'SUPER',
    kycStatus: 'APPROVED'
  }
}
```

---

**Last Updated**: 2026-03-24 16:45 GMT+7
**Status**: Ready for implementation
