# NexCareX – AI-Powered Elderly Companion

> Smarter Care, Better Living

A production-quality AI-powered healthcare companion that combines accessibility, machine learning, predictive analytics, and family collaboration into a seamless platform.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## 🔐 Demo Login

Use any of these quick-login buttons on the login page:

| Role | Email | Password |
|------|-------|----------|
| 👴 Elderly User | elderly@demo.com | demo1234 |
| 👨‍👩‍👧 Family Member | family@demo.com | demo1234 |
| 👨‍⚕️ Caregiver | caregiver@demo.com | demo1234 |
| 🛡️ Administrator | admin@demo.com | demo1234 |

## 📦 Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS v4 (glassmorphism, gradients, animations)
- **Animations**: Framer Motion
- **Charts**: Chart.js + react-chartjs-2
- **Routing**: React Router v6
- **Date handling**: date-fns
- **Notifications**: react-hot-toast
- **Icons**: Lucide React

## 🏗 Project Structure

```
src/
├── context/
│   ├── AuthContext.jsx      # JWT auth simulation
│   └── AppContext.jsx       # Dark mode, accessibility, notifications
├── data/
│   └── mockData.js          # Realistic mock data for all features
├── components/
│   └── shared/
│       ├── Navbar.jsx
│       ├── Sidebar.jsx
│       ├── GlassCard.jsx
│       └── HealthScoreRing.jsx
└── pages/
    ├── Landing.jsx           # Full landing page
    ├── auth/
    │   ├── Login.jsx         # With demo role buttons
    │   ├── Register.jsx      # 3-step: Role → Details → OTP
    │   └── ForgotPassword.jsx
    └── dashboard/
        ├── DashboardLayout.jsx
        ├── DashboardIndex.jsx  # Auto-routes by role
        ├── Dashboard.jsx       # Elderly main dashboard
        ├── HealthScore.jsx     # Charts + score rings
        ├── Medicines.jsx       # AI adherence tracking
        ├── AIChat.jsx          # Conversational assistant
        ├── Calendar.jsx        # Smart calendar
        ├── Reports.jsx         # PDF-ready reports
        ├── Reminders.jsx       # Smart escalation system
        ├── FamilyDashboard.jsx # Family monitoring view
        ├── CaregiverDashboard.jsx # Multi-patient view
        ├── AdminPanel.jsx      # ML models + system stats
        └── Settings.jsx        # Accessibility + security
```

## ✨ Key Features

- **AI Routine Learning** — Simulated LSTM-based pattern detection
- **Memory Prediction Engine** — Probability scores for forgetting tasks
- **Anomaly Detection** — Risk scores for behavioral changes
- **Health Score** — 0-100 composite score across 6 dimensions
- **Mood Tracking** — Emoji-based mood logging with AI trend
- **Smart Reminders** — Auto-escalation to caregiver/family
- **Role-Based Dashboards** — Elderly / Family / Caregiver / Admin
- **AI Chat Assistant** — Context-aware health Q&A
- **Accessibility** — Large fonts, dark mode, high contrast
- **Picture-based UI** — Emoji/icon-first navigation

## 🔒 Security Model

- JWT token simulation in localStorage
- Role-based access control (4 roles)
- Protected routes with redirect
- Encrypted password fields
- Session management simulation

## 📊 Backend (For Production)

Production deployment would add:
- **FastAPI** (Python) backend
- **PostgreSQL** + Redis
- **TensorFlow/Scikit-learn** ML models
- **Docker** + Nginx + AWS
- Real JWT authentication
- WebSocket for live notifications
