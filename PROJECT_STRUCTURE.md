# 📁 Freelance Platform - Full Project Structure

```
freelance-platform/
│
├── 📦 ROOT CONFIG FILES
│   ├── package.json (monorepo root)
│   ├── pnpm-workspace.yaml (or .npmrc)
│   ├── .gitignore
│   ├── .env.example
│   ├── README.md
│   ├── docker-compose.yml
│   └── Makefile (scripts)
│
│
├── 🛠️ BACKEND (NestJS)
│   │
│   └── apps/
│       └── api/
│           │
│           ├── src/
│           │   ├── main.ts
│           │   ├── app.module.ts
│           │   │
│           │   ├── 👤 auth/
│           │   │   ├── auth.module.ts
│           │   │   ├── auth.service.ts
│           │   │   ├── auth.controller.ts
│           │   │   ├── jwt.strategy.ts
│           │   │   ├── dto/
│           │   │   │   ├── login.dto.ts
│           │   │   │   └── register.dto.ts
│           │   │   └── guards/
│           │   │       └── jwt.guard.ts
│           │   │
│           │   ├── 👥 users/
│           │   │   ├── users.module.ts
│           │   │   ├── users.service.ts
│           │   │   ├── users.controller.ts
│           │   │   ├── dto/
│           │   │   │   ├── create-user.dto.ts
│           │   │   │   ├── update-user.dto.ts
│           │   │   │   └── user-profile.dto.ts
│           │   │   └── entities/
│           │   │       └── user.entity.ts
│           │   │
│           │   ├── 💼 jobs/
│           │   │   ├── jobs.module.ts
│           │   │   ├── jobs.service.ts
│           │   │   ├── jobs.controller.ts
│           │   │   ├── dto/
│           │   │   │   ├── create-job.dto.ts
│           │   │   │   ├── update-job.dto.ts
│           │   │   │   └── search-job.dto.ts
│           │   │   └── entities/
│           │   │       └── job.entity.ts
│           │   │
│           │   ├── 📦 orders/
│           │   │   ├── orders.module.ts
│           │   │   ├── orders.service.ts
│           │   │   ├── orders.controller.ts
│           │   │   ├── dto/
│           │   │   │   ├── create-order.dto.ts
│           │   │   │   └── update-order.dto.ts
│           │   │   └── entities/
│           │   │       └── order.entity.ts
│           │   │
│           │   ├── 💰 payments/
│           │   │   ├── payments.module.ts
│           │   │   ├── payments.service.ts
│           │   │   ├── payments.controller.ts
│           │   │   ├── blockchain/
│           │   │   │   ├── escrow.service.ts
│           │   │   │   ├── contract-abi.ts
│           │   │   │   └── web3.service.ts
│           │   │   └── dto/
│           │   │       └── payment.dto.ts
│           │   │
│           │   ├── ⚖️ disputes/
│           │   │   ├── disputes.module.ts
│           │   │   ├── disputes.service.ts
│           │   │   ├── disputes.controller.ts
│           │   │   ├── jobs/
│           │   │   │   ├── auto-resolve.job.ts
│           │   │   │   └── dispute-notification.job.ts
│           │   │   └── dto/
│           │   │       └── create-dispute.dto.ts
│           │   │
│           │   ├── ⭐ ratings/
│           │   │   ├── ratings.module.ts
│           │   │   ├── ratings.service.ts
│           │   │   ├── ratings.controller.ts
│           │   │   └── dto/
│           │   │       └── create-rating.dto.ts
│           │   │
│           │   ├── 🆔 kyc/
│           │   │   ├── kyc.module.ts
│           │   │   ├── kyc.service.ts
│           │   │   ├── kyc.controller.ts
│           │   │   ├── providers/
│           │   │   │   └── kyc-provider.service.ts
│           │   │   └── dto/
│           │   │       └── submit-kyc.dto.ts
│           │   │
│           │   ├── 💬 messages/
│           │   │   ├── messages.module.ts
│           │   │   ├── messages.service.ts
│           │   │   ├── messages.gateway.ts (WebSocket)
│           │   │   ├── messages.controller.ts
│           │   │   └── dto/
│           │   │       └── create-message.dto.ts
│           │   │
│           │   ├── 📊 admin/
│           │   │   ├── admin.module.ts
│           │   │   ├── admin.service.ts
│           │   │   ├── admin.controller.ts
│           │   │   └── dto/
│           │   │       └── admin-stats.dto.ts
│           │   │
│           │   ├── 🔐 prisma/ (Database)
│           │   │   ├── prisma.service.ts
│           │   │   └── schema.prisma
│           │   │
│           │   ├── ⚙️ common/
│           │   │   ├── decorators/
│           │   │   │   └── current-user.decorator.ts
│           │   │   ├── filters/
│           │   │   │   └── exception.filter.ts
│           │   │   ├── interceptors/
│           │   │   │   └── logging.interceptor.ts
│           │   │   ├── pipes/
│           │   │   │   └── validation.pipe.ts
│           │   │   ├── guards/
│           │   │   │   └── roles.guard.ts
│           │   │   ├── middleware/
│           │   │   │   └── auth.middleware.ts
│           │   │   └── utils/
│           │   │       ├── crypto.util.ts
│           │   │       ├── fee-calculator.util.ts
│           │   │       └── validators.util.ts
│           │   │
│           │   ├── 📧 mail/
│           │   │   ├── mail.module.ts
│           │   │   ├── mail.service.ts
│           │   │   └── templates/
│           │   │       ├── order-confirmation.html
│           │   │       ├── dispute-notification.html
│           │   │       └── kyc-approved.html
│           │   │
│           │   └── 🔍 logger/
│           │       ├── logger.module.ts
│           │       └── logger.service.ts
│           │
│           ├── test/
│           │   ├── orders.spec.ts
│           │   ├── payments.spec.ts
│           │   └── disputes.spec.ts
│           │
│           ├── prisma/
│           │   ├── schema.prisma
│           │   └── migrations/
│           │       └── [timestamp]_init/
│           │
│           ├── .env.example
│           ├── package.json
│           ├── tsconfig.json
│           └── nest-cli.json
│
│
├── 🎨 FRONTEND (React + Web3)
│   │
│   └── apps/
│       └── web/
│           │
│           ├── src/
│           │   ├── main.jsx
│           │   ├── App.jsx
│           │   ├── index.css
│           │   │
│           │   ├── 🏠 pages/
│           │   │   ├── Home.jsx
│           │   │   ├── JobDetail.jsx
│           │   │   ├── JobsList.jsx
│           │   │   ├── OrderDetail.jsx
│           │   │   ├── OrdersList.jsx
│           │   │   ├── DisputeCenter.jsx
│           │   │   ├── Profile.jsx
│           │   │   ├── KycUpload.jsx
│           │   │   └── Dashboard.jsx
│           │   │
│           │   ├── 🧩 components/
│           │   │   ├── Layout/
│           │   │   │   ├── Header.jsx
│           │   │   │   ├── Sidebar.jsx
│           │   │   │   ├── Footer.jsx
│           │   │   │   └── Layout.jsx
│           │   │   │
│           │   │   ├── Jobs/
│           │   │   │   ├── JobCard.jsx
│           │   │   │   ├── JobFilter.jsx
│           │   │   │   ├── JobList.jsx
│           │   │   │   └── JobCreateForm.jsx
│           │   │   │
│           │   │   ├── Orders/
│           │   │   │   ├── OrderCard.jsx
│           │   │   │   ├── OrderTimeline.jsx
│           │   │   │   ├── FeeBreakdown.jsx
│           │   │   │   └── OrderActions.jsx
│           │   │   │
│           │   │   ├── Payments/
│           │   │   │   ├── PaymentForm.jsx
│           │   │   │   ├── WalletConnect.jsx
│           │   │   │   └── EscrowStatus.jsx
│           │   │   │
│           │   │   ├── Disputes/
│           │   │   │   ├── DisputeForm.jsx
│           │   │   │   ├── DisputeCard.jsx
│           │   │   │   └── DisputeTimeline.jsx
│           │   │   │
│           │   │   ├── Ratings/
│           │   │   │   ├── RatingForm.jsx
│           │   │   │   ├── RatingDisplay.jsx
│           │   │   │   └── StarRating.jsx
│           │   │   │
│           │   │   ├── Chat/
│           │   │   │   ├── ChatWindow.jsx
│           │   │   │   ├── ChatMessage.jsx
│           │   │   │   └── ChatInput.jsx
│           │   │   │
│           │   │   ├── KYC/
│           │   │   │   ├── KycForm.jsx
│           │   │   │   ├── KycStatus.jsx
│           │   │   │   └── DocumentUpload.jsx
│           │   │   │
│           │   │   └── Common/
│           │   │       ├── Button.jsx
│           │   │       ├── Modal.jsx
│           │   │       ├── Loading.jsx
│           │   │       ├── Notification.jsx
│           │   │       └── Card.jsx
│           │   │
│           │   ├── 🎣 hooks/
│           │   │   ├── useAuth.js
│           │   │   ├── useOrders.js
│           │   │   ├── useWeb3.js
│           │   │   ├── useWallet.js
│           │   │   ├── useFetch.js
│           │   │   └── useLocalStorage.js
│           │   │
│           │   ├── 🔄 context/
│           │   │   ├── AuthContext.jsx
│           │   │   ├── Web3Context.jsx
│           │   │   ├── NotificationContext.jsx
│           │   │   └── UserContext.jsx
│           │   │
│           │   ├── 📡 services/
│           │   │   ├── api.js (axios instance)
│           │   │   ├── orderService.js
│           │   │   ├── jobService.js
│           │   │   ├── paymentService.js
│           │   │   ├── disputeService.js
│           │   │   ├── ratingService.js
│           │   │   ├── web3Service.js
│           │   │   └── walletService.js
│           │   │
│           │   ├── 🎨 styles/
│           │   │   ├── globals.css
│           │   │   ├── variables.css
│           │   │   ├── components/
│           │   │   │   ├── buttons.css
│           │   │   │   ├── cards.css
│           │   │   │   └── forms.css
│           │   │   └── pages/
│           │   │       ├── orders.css
│           │   │       ├── jobs.css
│           │   │       └── disputes.css
│           │   │
│           │   ├── 🔧 utils/
│           │   │   ├── constants.js
│           │   │   ├── formatters.js
│           │   │   ├── validators.js
│           │   │   ├── hash.js
│           │   │   └── web3Utils.js
│           │   │
│           │   └── assets/
│           │       ├── images/
│           │       ├── icons/
│           │       └── fonts/
│           │
│           ├── public/
│           │   └── index.html
│           │
│           ├── .env.example
│           ├── package.json
│           ├── vite.config.js
│           └── tailwind.config.js (optional)
│
│
├── 📝 SMART CONTRACTS (Solidity)
│   │
│   └── contracts/
│       │
│       ├── src/
│       │   ├── FreelanceEscrow.sol
│       │   ├── PlatformToken.sol (optional)
│       │   ├── RatingRegistry.sol (optional, onchain ratings)
│       │   └── interfaces/
│       │       └── IERC20.sol
│       │
│       ├── test/
│       │   ├── FreelanceEscrow.test.ts
│       │   ├── PaymentFlow.test.ts
│       │   └── DisputeResolution.test.ts
│       │
│       ├── scripts/
│       │   ├── deploy.ts
│       │   └── verify.ts
│       │
│       ├── .env.example
│       ├── hardhat.config.ts
│       ├── package.json
│       └── README.md
│
│
├── 🧪 SHARED (Shared Libraries)
│   │
│   └── packages/
│       │
│       ├── contracts-abi/
│       │   ├── src/
│       │   │   ├── FreelanceEscrow.json
│       │   │   └── index.ts
│       │   └── package.json
│       │
│       ├── types/
│       │   ├── src/
│       │   │   ├── order.types.ts
│       │   │   ├── user.types.ts
│       │   │   ├── job.types.ts
│       │   │   └── index.ts
│       │   └── package.json
│       │
│       ├── utils/
│       │   ├── src/
│       │   │   ├── fee-calculator.ts
│       │   │   ├── hash-generator.ts
│       │   │   └── index.ts
│       │   └── package.json
│       │
│       └── ui-kit/ (optional shared components)
│           ├── src/
│           │   ├── Button.tsx
│           │   ├── Modal.tsx
│           │   └── index.ts
│           └── package.json
│
│
├── 📚 DOCUMENTATION
│   │
│   ├── README.md
│   ├── API.md
│   ├── ARCHITECTURE.md
│   ├── DEPLOYMENT.md
│   ├── SMART_CONTRACT.md
│   └── API_ENDPOINTS.md
│
│
├── 🐳 DOCKER
│   │
│   ├── Dockerfile.backend
│   ├── Dockerfile.frontend
│   └── docker-compose.yml
│
│
└── ⚙️ CI/CD
    │
    └── .github/
        └── workflows/
            ├── backend-test.yml
            ├── frontend-test.yml
            ├── contract-test.yml
            ├── deploy-dev.yml
            └── deploy-prod.yml
```

---

## 📋 Key Files to Create First

### 1️⃣ Root package.json
```json
{
  "name": "freelance-platform",
  "version": "1.0.0",
  "description": "Web3 Freelance Platform",
  "private": true,
  "workspaces": [
    "apps/*",
    "packages/*",
    "contracts"
  ],
  "scripts": {
    "dev": "pnpm -r --parallel run dev",
    "build": "pnpm -r run build",
    "test": "pnpm -r run test",
    "lint": "pnpm -r run lint"
  }
}
```

### 2️⃣ Backend API Structure
```
apps/api/src/
├── modules/ (instead of individual folders)
│   ├── auth/
│   ├── users/
│   ├── jobs/
│   ├── orders/
│   ├── payments/
│   ├── disputes/
│   ├── ratings/
│   ├── kyc/
│   ├── messages/
│   └── admin/
├── database/
│   ├── prisma/
│   └── migrations/
├── config/
├── common/
└── main.ts
```

### 3️⃣ Frontend Structure
```
apps/web/src/
├── pages/
├── components/
├── hooks/
├── context/
├── services/
├── styles/
├── utils/
└── main.jsx
```

---

## 🚀 Setup Commands

```bash
# 1. Initialize monorepo
pnpm create turbo@latest freelance-platform

# 2. Setup workspace
cd freelance-platform

# 3. Install dependencies
pnpm install

# 4. Backend setup
cd apps/api
nest new . || npx @nestjs/cli@latest new .
pnpm add @prisma/client prisma

# 5. Frontend setup
cd apps/web
pnpm create vite . --template react
pnpm add react-router-dom axios web3 ethers

# 6. Contracts setup
cd contracts
pnpm init
pnpm add -D hardhat @openzeppelin/contracts

# 7. Run development
pnpm dev
```

---

## 📊 Database Schema File

**apps/api/prisma/schema.prisma**
(Copy từ file design.md trước)

---

## 🎯 Environment Files

### .env.example (Root)
```
# Backend
DATABASE_URL=postgresql://user:password@localhost:5432/freelance
JWT_SECRET=your_jwt_secret
NODE_ENV=development

# Blockchain
BLOCKCHAIN_RPC=https://sepolia.infura.io/v3/...
ESCROW_CONTRACT_ADDRESS=0x...
PRIVATE_KEY=0x...

# Frontend
VITE_API_URL=http://localhost:3001
VITE_WEB3_RPC=https://sepolia.infura.io/v3/...

# KYC
KYC_API_KEY=xxx

# Mail
MAIL_HOST=smtp.gmail.com
MAIL_USER=xxx
MAIL_PASSWORD=xxx
```

---

## 🔧 Development Workflow

```bash
# Terminal 1: Backend
cd apps/api
pnpm run dev

# Terminal 2: Frontend  
cd apps/web
pnpm run dev

# Terminal 3: Watch contracts
cd contracts
pnpm run watch

# Terminal 4: Database
docker-compose up postgres
```

---

## 📦 Git Structure

```bash
# Clone & Setup
git clone <repo>
cd freelance-platform

# Install all dependencies
pnpm install

# Run everything
pnpm dev

# Build all
pnpm build

# Deploy
pnpm deploy:dev
```

---

Bạn muốn tôi tạo các file cụ thể không? (e.g., package.json, schema.prisma, routes, etc.) 🚀
