# 🎨 Freelance Platform - FE Only (React)

## 📁 Simple Project Structure

```
freelance-platform-fe/
│
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── App.css
│   │
│   ├── 📄 pages/
│   │   ├── Home.jsx
│   │   ├── JobsList.jsx
│   │   ├── JobDetail.jsx
│   │   ├── OrdersList.jsx
│   │   ├── OrderDetail.jsx
│   │   ├── DisputeCenter.jsx
│   │   └── Profile.jsx
│   │
│   ├── 🧩 components/
│   │   ├── Layout/
│   │   │   ├── Header.jsx
│   │   │   ├── Header.css
│   │   │   └── Footer.jsx
│   │   ├── Jobs/
│   │   │   ├── JobCard.jsx
│   │   │   └── JobCard.css
│   │   ├── Orders/
│   │   │   ├── OrderCard.jsx
│   │   │   ├── OrderTimeline.jsx
│   │   │   ├── FeeBreakdown.jsx
│   │   │   └── OrderActions.jsx
│   │   ├── Payments/
│   │   │   ├── PaymentForm.jsx
│   │   │   └── EscrowInfo.jsx
│   │   ├── Disputes/
│   │   │   ├── DisputeForm.jsx
│   │   │   └── DisputeCard.jsx
│   │   ├── Ratings/
│   │   │   └── RatingForm.jsx
│   │   └── Common/
│   │       ├── Modal.jsx
│   │       ├── Loading.jsx
│   │       └── NotificationToast.jsx
│   │
│   ├── 🔧 utils/
│   │   ├── mock-data.js
│   │   ├── hash-generator.js
│   │   ├── fee-calculator.js
│   │   ├── constants.js
│   │   └── formatters.js
│   │
│   ├── 🎨 styles/
│   │   ├── globals.css
│   │   ├── variables.css
│   │   └── components/
│   │       ├── buttons.css
│   │       ├── cards.css
│   │       └── forms.css
│   │
│   └── assets/
│       ├── images/
│       └── icons/
│
├── public/
│   └── index.html
│
├── .env.example
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 Setup Commands

```bash
# 1. Create Vite project
npm create vite@latest freelance-platform-fe -- --template react
cd freelance-platform-fe

# 2. Install dependencies
npm install react-router-dom

# 3. Start dev server
npm run dev
```

---

## 📦 package.json

```json
{
  "name": "freelance-platform-fe",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.0",
    "vite": "^5.0.0"
  }
}
```

---

## 🗂️ Key Files I'll Create:

1. ✅ **App.jsx** - Main app with routing
2. ✅ **pages/** - All page components
3. ✅ **components/** - Reusable UI components
4. ✅ **utils/mock-data.js** - Mock data
5. ✅ **utils/hash-generator.js** - Hash logic
6. ✅ **utils/fee-calculator.js** - Fee logic
7. ✅ **styles/** - All CSS files

Bạn muốn tôi tạo ngay cái này không? 🚀
