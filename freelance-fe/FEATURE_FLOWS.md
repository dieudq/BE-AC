# 🎭 Feature Flows by Role

---

## 👔 CLIENT FLOWS

### 1. CREATE JOB FLOW

```
CLIENT LOGIN
  ↓
Header → Click "My Jobs"
  ↓
MY JOBS PAGE
  ├─ View: Jobs you created
  ├─ Status filters: OPEN, IN_PROGRESS, COMPLETED
  └─ Button: "➕ Create New Job"
  ↓
CREATE JOB FORM
  ├─ Job Title (required)
  ├─ Description (required)
  ├─ Category: Web Dev, Design, Writing, etc.
  ├─ Tier: STANDARD (20%), PREMIUM (15%), DELUXE (10%)
  ├─ Budget: $ amount
  ├─ Timeline: 1 week, 2 weeks, 1 month, etc.
  └─ Button: "Create Job"
  ↓
JOB CREATED ✅
  ├─ Appears in "My Jobs" list
  ├─ Status: OPEN
  ├─ Waiting for freelancer bids
  └─ Can edit or delete
```

### 2. MANAGE JOB BIDS FLOW

```
MY JOBS PAGE
  ↓
Click "View Bids" on job
  ↓
JOB BIDS PAGE (Detail)
  ├─ Job Info:
  │   ├─ Title, Description
  │   ├─ Budget, Tier, Timeline
  │   └─ Status: OPEN
  ├─ Freelancer Bids List:
  │   ├─ Freelancer name & avatar
  │   ├─ Rating (⭐⭐⭐⭐⭐)
  │   ├─ Bid amount ($)
  │   ├─ Proposal message
  │   └─ Button: "Select & Hire"
  ├─ Top Right Actions:
  │   ├─ ✏️ Edit Job (change details)
  │   └─ 🗑️ Delete Job
  └─ No bids yet? Message: "Waiting for freelancers..."
```

### 3. HIRE FREELANCER FLOW

```
JOB BIDS PAGE
  ↓
Click "Select & Hire" on freelancer
  ↓
ORDER CREATED ✅
  ├─ Job status: OPEN → IN_PROGRESS
  ├─ Order status: PENDING_PAYMENT
  ├─ Freelancer assigned
  └─ Redirect to Order Detail
```

### 4. ORDER MANAGEMENT (CLIENT) FLOW

```
ORDERS PAGE
  ↓
Click on order
  ↓
ORDER DETAIL PAGE

STEP 1: PENDING_PAYMENT
  ├─ Status: Waiting for payment
  ├─ Info: Freelancer assigned
  └─ Action Button: "💳 Lock Payment"
  ↓
Click "Lock Payment"
  ├─ Payment locked in escrow
  ├─ Status: PAYMENT_CONFIRMED
  └─ Freelancer notified
  ↓

STEP 2: PAYMENT_CONFIRMED
  ├─ Status: Waiting for freelancer to start
  ├─ Info: Payment is locked
  └─ Wait for freelancer
  ↓

STEP 3: IN_PROGRESS
  ├─ Status: Freelancer is working
  ├─ Timeline: Shows work started date
  ├─ Action Buttons:
  │   ├─ "💬 Request Revision" (if needed)
  │   └─ "⚠️ Open Dispute" (if problem)
  └─ Wait for submission
  ↓

STEP 4: SUBMITTED
  ├─ Status: Freelancer submitted work
  ├─ Info: Check deliverables
  ├─ Action Buttons:
  │   ├─ "✅ Approve & Release Payment"
  │   ├─ "💬 Request Revision"
  │   └─ "⚠️ Open Dispute"
  └─ Review work
  ↓

STEP 5: COMPLETED ✅
  ├─ Status: Order completed
  ├─ Payment: Released to freelancer
  ├─ Action Buttons:
  │   ├─ "⭐ Rate Freelancer" (if not rated)
  │   └─ "⚠️ Open Dispute" (for disputes)
  └─ Can rate and leave feedback
```

### 5. PAYMENT BREAKDOWN (CLIENT VIEW)

```
ORDER DETAIL PAGE shows:

PAYMENT BREAKDOWN CARD:
  ├─ Job Amount: $1000
  ├─ + Platform Fee (5%): $50
  ├─ ────────────────────
  └─ Total You Pay: $1050
  
Freelancer Receives:
  ├─ Job Amount: $1000
  ├─ - Commission (Tier %):
  │   ├─ STANDARD: -$200 (20%)
  │   ├─ PREMIUM: -$150 (15%)
  │   └─ DELUXE: -$100 (10%)
  └─ Freelancer Gets: $800-900
```

### 6. REQUEST REVISION FLOW

```
ORDER DETAIL PAGE (IN_PROGRESS or SUBMITTED)
  ↓
Click "💬 Request Revision"
  ↓
REVISION FORM:
  ├─ Message: What needs to change?
  ├─ Details: Be specific
  └─ Button: "Send Revision Request"
  ↓
REVISION REQUEST SENT ✅
  ├─ Status: REVISION_REQUESTED
  ├─ Freelancer notified
  ├─ Timeline: Shows revision request
  └─ Wait for freelancer reply
```

### 7. RATE FREELANCER FLOW

```
ORDER COMPLETED
  ↓
ORDER DETAIL PAGE
  ↓
RATING SECTION:
  ├─ Stars: Click 1-5 to rate
  ├─ Message: Optional feedback
  └─ Button: "Submit Rating"
  ↓
RATING SAVED ✅
  ├─ Updates freelancer's profile
  ├─ Visible to other clients
  └─ Shows in your Orders history
```

### 8. OPEN DISPUTE FLOW

```
ANY ORDER STATUS
  ↓
Click "⚠️ Open Dispute"
  ↓
DISPUTE FORM:
  ├─ Reason: Why are you disputing?
  ├─ Message: Explain the issue
  ├─ Evidence: Describe what happened
  └─ Button: "Open Dispute"
  ↓
DISPUTE OPENED ✅
  ├─ Status: OPEN
  ├─ Freelancer notified
  ├─ 7-day countdown starts
  ├─ Redirect to Disputes page
  └─ Show in dispute list

DISPUTE CENTER PAGE:
  ├─ View all your disputes
  ├─ Status: OPEN / RESOLVED
  ├─ Timeline: Days remaining
  └─ Resolution: (after 7 days or admin resolves)
```

---

## 🎨 FREELANCER FLOWS

### 1. BROWSE JOBS FLOW

```
FREELANCER LOGIN
  ↓
Header → Click "Browse Jobs"
  ↓
BROWSE JOBS PAGE
  ├─ View: All jobs from other clients
  ├─ Filters:
  │   ├─ Category
  │   ├─ Budget range
  │   ├─ Timeline
  │   └─ Tier level
  ├─ Job Cards Show:
  │   ├─ Title, Client name
  │   ├─ Budget, Timeline
  │   ├─ Client rating
  │   ├─ Status badge: "✓ Applied" (if you bid)
  │   └─ Button: "Apply Now"
  ├─ Excluded: Your own created jobs
  └─ Responsive grid layout
```

### 2. SUBMIT PROPOSAL FLOW

```
BROWSE JOBS PAGE
  ↓
Click "Apply Now" on job
  ↓
PROPOSAL FORM (Inline):
  ├─ Your Bid Amount: $ (required)
  ├─ Message: "Why you're a good fit" (required)
  └─ Button: "Submit Proposal"
  ↓
PROPOSAL SUBMITTED ✅
  ├─ Status badge changes to: "✓ Applied"
  ├─ Proposal saved
  └─ "View Proposal" button appears
```

### 3. VIEW PROPOSAL FLOW

```
BROWSE JOBS PAGE
  ↓
Click "View Proposal" (if already applied)
  ↓
PROPOSAL DETAIL MODAL:
  ├─ Your Bid Amount: $X
  ├─ Your Message
  ├─ Status: PENDING / ACCEPTED
  ├─ If ACCEPTED:
  │   └─ Message: "Client accepted! Check Orders."
  └─ Button: "Close"
```

### 4. ORDERS FLOW (FREELANCER) - ACCEPTED

```
FREELANCER LOGIN
  ↓
Header → Click "Orders"
  ↓
ORDERS PAGE
  ├─ View: Orders where you're the freelancer
  ├─ Filters: By status, date, client
  └─ Order cards with brief info
```

### 5. START WORK FLOW

```
ORDERS PAGE
  ↓
Click on order
  ↓
ORDER DETAIL PAGE (PAYMENT_CONFIRMED status)
  ├─ Job Info: Title, Client, Budget
  ├─ Status: Payment is locked, ready to start
  ├─ Timeline: Empty (waiting for you to start)
  ├─ Action Button: "⚙️ Start Work"
  └─ Click "Start Work"
  ↓
WORK STARTED ✅
  ├─ Status: IN_PROGRESS
  ├─ Timeline: "Work started on DATE"
  └─ Start working on the job
```

### 6. SUBMIT WORK FLOW

```
ORDER DETAIL PAGE (IN_PROGRESS status)
  ↓
When work is complete:
  ↓
Click "📤 Submit Work"
  ↓
SUBMIT FORM:
  ├─ Message: "Work completed! Details:"
  ├─ Deliverables: Link to files/portfolio
  └─ Button: "Submit for Approval"
  ↓
WORK SUBMITTED ✅
  ├─ Status: SUBMITTED
  ├─ Client notified
  ├─ Timeline: "Work submitted on DATE"
  └─ Wait for client to approve

CLIENT REVIEWS:
  ├─ Approves: Payment released ✅
  ├─ Requests revision: Back to IN_PROGRESS
  └─ Opens dispute: Dispute started
```

### 7. REPLY TO REVISION FLOW

```
ORDER DETAIL PAGE (REVISION_REQUESTED status)
  ↓
See revision request from client
  ↓
Click "💬 Reply to Revision"
  ↓
REVISION REPLY FORM:
  ├─ Client Request: "Change color to blue"
  ├─ Your Reply: "Done! Here's the new version"
  ├─ Upload: New files/link
  └─ Button: "Submit Revised Work"
  ↓
REVISION SUBMITTED ✅
  ├─ Status: IN_PROGRESS (back to working)
  ├─ Timeline: "Revision submitted on DATE"
  └─ Client reviews again
```

### 8. RATE CLIENT FLOW

```
ORDER COMPLETED
  ↓
ORDER DETAIL PAGE
  ↓
RATING SECTION:
  ├─ Rate Client: 1-5 stars
  ├─ Message: "How was working with this client?"
  └─ Button: "Submit Rating"
  ↓
RATING SAVED ✅
  ├─ Updates your profile rating average
  ├─ Visible to other freelancers
  └─ Client sees your rating
```

### 9. OPEN DISPUTE FLOW (FREELANCER)

```
ANY ORDER STATUS
  ↓
Click "⚠️ Open Dispute"
  ↓
DISPUTE FORM:
  ├─ Reason: "Client hasn't paid / isn't responding"
  ├─ Message: Explain the issue
  ├─ Evidence: What happened?
  └─ Button: "Open Dispute"
  ↓
DISPUTE OPENED ✅
  ├─ Status: OPEN
  ├─ Client notified
  ├─ 7-day countdown
  └─ Admin will review and decide

DISPUTES PAGE:
  ├─ View all your disputes
  ├─ Status: OPEN / RESOLVED
  ├─ Timeline: Days remaining
  └─ Resolution type: Refund / Release / Split
```

---

## ⚙️ ADMIN FLOWS

### 1. ADMIN LOGIN & DASHBOARD

```
ADMIN LOGIN
  ├─ Email: admin@freelance.com
  ├─ Password: (admin credentials)
  └─ Role: ADMIN
  ↓
ADMIN DASHBOARD
  ├─ View:
  │   ├─ Total Users: 1,234
  │   ├─ Total Jobs: 5,678
  │   ├─ Active Orders: 234
  │   ├─ Open Disputes: 12
  │   ├─ Platform Revenue: $45,678
  │   └─ Weekly Stats: Charts/graphs
  └─ Quick Links:
      ├─ Recent disputes needing resolution
      ├─ Suspended accounts
      └─ KYC pending approvals
```

### 2. RESOLVE DISPUTES FLOW

```
ADMIN DASHBOARD
  ↓
Click "Disputes" section
  ↓
DISPUTES PAGE (ADMIN VIEW)
  ├─ View ALL disputes in system
  ├─ Filter: Status (OPEN/RESOLVED)
  ├─ Column shows:
  │   ├─ Dispute ID
  │   ├─ Client name
  │   ├─ Freelancer name
  │   ├─ Job title
  │   ├─ Reason
  │   ├─ Status
  │   ├─ Days open (out of 7)
  │   └─ Button: "Review & Resolve"
  └─ Click "Review & Resolve"
  ↓
DISPUTE DETAIL PAGE (ADMIN)
  ├─ Client Info: Name, Profile, Rating
  ├─ Freelancer Info: Name, Profile, Rating
  ├─ Job Details: Title, Budget, Tier
  ├─ Order Status: Current state
  ├─ Dispute Info:
  │   ├─ Reason
  │   ├─ Client message
  │   ├─ Freelancer message
  │   └─ Evidence/screenshots
  ├─ Payment Details:
  │   ├─ Amount in dispute
  │   ├─ Freelancer commission
  │   └─ Platform fee
  ├─ Timeline: All messages & events
  └─ Resolution Options:
      ├─ Button: "✅ Release to Freelancer"
      ├─ Button: "🔄 Refund to Client"
      └─ Button: "💰 Split 50-50"
  ↓
Choose Resolution Type
  ↓
RESOLUTION APPLIED ✅
  ├─ Dispute Status: RESOLVED
  ├─ Payment distributed based on choice
  ├─ Both parties notified
  ├─ Email: Confirmation sent to both
  └─ Timeline: Shows resolution date
```

### 3. MANAGE USERS FLOW

```
ADMIN HEADER
  ↓
Click "Users Management"
  ↓
USERS LIST PAGE
  ├─ View: ALL users in system
  ├─ Columns:
  │   ├─ User ID
  │   ├─ Name
  │   ├─ Email
  │   ├─ Role (CLIENT/FREELANCER)
  │   ├─ Rating
  │   ├─ KYC Status
  │   ├─ Account Status (Active/Suspended)
  │   └─ Actions
  ├─ Filters:
  │   ├─ By role
  │   ├─ By KYC status
  │   └─ By account status
  └─ Click user row
  ↓
USER DETAIL PAGE (ADMIN)
  ├─ Profile Info:
  │   ├─ Name, Email, Wallet
  │   ├─ Avatar, Role
  │   └─ KYC Status
  ├─ Stats:
  │   ├─ Jobs created/completed
  │   ├─ Rating
  │   ├─ Total earnings
  │   └─ Account age
  ├─ Activity:
  │   ├─ Recent orders
  │   ├─ Disputes involved
  │   └─ Payment history
  ├─ Admin Actions:
  │   ├─ Button: "✅ Approve KYC"
  │   ├─ Button: "❌ Reject KYC"
  │   ├─ Button: "🚫 Suspend Account"
  │   ├─ Button: "🔓 Unsuspend Account"
  │   └─ Button: "⚠️ Ban User"
  └─ Update user status
```

### 4. APPROVE KYC FLOW

```
USERS MANAGEMENT
  ↓
Filter: KYC Status = "PENDING"
  ↓
List shows pending KYC users
  ↓
Click user
  ↓
USER DETAIL PAGE
  ├─ KYC Status: PENDING
  ├─ View uploaded documents:
  │   ├─ ID card
  │   ├─ Proof of address
  │   └─ Bank details
  ├─ Verification info
  └─ Admin Actions:
      ├─ Button: "✅ Approve KYC"
      └─ Button: "❌ Reject KYC (with reason)"
  ↓
Click "✅ Approve KYC"
  ↓
KYC APPROVED ✅
  ├─ Status: APPROVED
  ├─ User notified via email
  ├─ User can now access full features
  └─ Back to Users List
```

### 5. SUSPEND/BAN USER FLOW

```
USER DETAIL PAGE (ADMIN)
  ↓
If user violates rules:
  ↓
Click "🚫 Suspend Account"
  ↓
SUSPENSION REASON FORM:
  ├─ Reason: (dropdown or text)
  │   ├─ Multiple disputes
  │   ├─ Payment fraud
  │   ├─ Inappropriate behavior
  │   └─ Other: ___
  ├─ Message to user: Explain why
  ├─ Duration: Days (7, 30, permanent)
  └─ Button: "Confirm Suspension"
  ↓
USER SUSPENDED ✅
  ├─ Status: SUSPENDED
  ├─ User cannot:
  │   ├─ Create jobs
  │   ├─ Submit proposals
  │   ├─ Lock/release payments
  │   └─ Access orders
  ├─ Can: View profile, read messages
  ├─ Email: Suspension notice sent
  └─ Admin can unsuspend anytime
```

### 6. VIEW ALL JOBS FLOW

```
ADMIN HEADER
  ↓
Click "All Jobs"
  ↓
JOBS LIST PAGE
  ├─ View: ALL jobs in system
  ├─ Columns:
  │   ├─ Job ID
  │   ├─ Title
  │   ├─ Client name
  │   ├─ Budget
  │   ├─ Status (OPEN/IN_PROGRESS/COMPLETED)
  │   ├─ Tier
  │   ├─ Created date
  │   └─ Actions
  ├─ Filters:
  │   ├─ By status
  │   ├─ By tier
  │   ├─ By budget range
  │   └─ By date
  └─ Click job
  ↓
JOB DETAIL PAGE (ADMIN)
  ├─ Job Info: All details
  ├─ Client Info
  ├─ Freelancer Info (if assigned)
  ├─ All Bids: List of proposals
  ├─ Associated Order: Link to order
  └─ Admin Actions:
      ├─ View full details
      ├─ (No edit - jobs are client's)
      └─ Cancel job (if needed for abuse)
```

### 7. VIEW ALL ORDERS FLOW

```
ADMIN HEADER
  ↓
Click "All Orders"
  ↓
ORDERS LIST PAGE
  ├─ View: ALL orders in system
  ├─ Columns:
  │   ├─ Order ID
  │   ├─ Job Title
  │   ├─ Client name
  │   ├─ Freelancer name
  │   ├─ Budget
  │   ├─ Status
  │   ├─ Payment Status (Locked/Released)
  │   ├─ Created date
  │   └─ Actions
  ├─ Filters:
  │   ├─ By status
  │   ├─ By payment status
  │   └─ By date
  └─ Click order
  ↓
ORDER DETAIL PAGE (ADMIN)
  ├─ All order info visible
  ├─ Payment Breakdown:
  │   ├─ Job amount
  │   ├─ Platform fee
  │   ├─ Freelancer commission
  │   └─ What freelancer gets
  ├─ Blockchain Transactions:
  │   ├─ All TX hashes
  │   ├─ Amounts
  │   └─ Timestamps
  ├─ Timeline: All events
  ├─ Revision requests
  ├─ Ratings
  └─ Admin Actions:
      ├─ View all details
      ├─ Manually release payment (if stuck)
      ├─ Refund client
      └─ View dispute history
```

### 8. ANALYTICS FLOW

```
ADMIN HEADER
  ↓
Click "Analytics"
  ↓
ANALYTICS DASHBOARD
  ├─ Overall Stats:
  │   ├─ Total Users: 1,234
  │   ├─ Total Jobs: 5,678
  │   ├─ Total Orders: 3,456
  │   ├─ Completed: 2,789 (80%)
  │   ├─ Disputes: 12 (0.3%)
  │   └─ Platform Revenue: $45,678
  ├─ Charts & Graphs:
  │   ├─ Jobs by category
  │   ├─ Orders by status
  │   ├─ Revenue over time
  │   ├─ User growth
  │   ├─ Dispute rate
  │   └─ Average ratings
  ├─ Recent Activity:
  │   ├─ New users today
  │   ├─ New jobs posted
  │   ├─ New orders
  │   └─ New disputes
  ├─ Filters:
  │   ├─ Date range
  │   ├─ Category
  │   └─ Region
  └─ Export: Download reports (CSV/PDF)
```

---

## 📋 ROLE SUMMARY

| Action | Client | Freelancer | Admin |
|--------|--------|-----------|-------|
| Create Job | ✅ | ❌ | ❌ |
| Browse Jobs | ❌ | ✅ | ❌ |
| Submit Proposal | ❌ | ✅ | ❌ |
| View Bids | ✅ | ❌ | ✅ (all) |
| Hire Freelancer | ✅ | ❌ | ❌ |
| Lock Payment | ✅ | ❌ | ❌ |
| Start Work | ❌ | ✅ | ❌ |
| Submit Work | ❌ | ✅ | ❌ |
| Approve Payment | ✅ | ❌ | ❌ |
| Request Revision | ✅ | ❌ | ❌ |
| Reply Revision | ❌ | ✅ | ❌ |
| Rate | ✅ | ✅ | ❌ |
| Open Dispute | ✅ | ✅ | ❌ |
| Resolve Dispute | ❌ | ❌ | ✅ |
| Manage Users | ❌ | ❌ | ✅ |
| View Analytics | ❌ | ❌ | ✅ |
| Approve KYC | ❌ | ❌ | ✅ |
| Suspend User | ❌ | ❌ | ✅ |

---

**Last Updated**: 2026-03-24 16:45 GMT+7
**Status**: Complete flows for all 3 roles
