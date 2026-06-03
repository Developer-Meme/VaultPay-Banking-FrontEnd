<div align="center">

<img src="public/vaultpay-logo.svg" alt="VaultPay Logo" width="64" height="64" />

# VaultPay — Secure Banking Dashboard

**A premium fintech frontend built with React, Vite & Tailwind CSS**

[![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6-646cff?style=flat-square&logo=vite)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

</div>

---

## ✨ Overview

VaultPay is a fully responsive, production-grade banking frontend with a cyberpunk-inspired aesthetic. It features smooth animations, rich data visualizations, light/dark theming, and a complete UI for managing finances — all powered by local mock data with zero backend dependency.

---

## 🌗 Theme Preview

### 🌙 Dark Mode
![VaultPay Dark Mode](docs/dark-mode.png)

### ☀️ Light Mode
![VaultPay Light Mode](docs/light-mode.png)

### 📊 Analytics Dashboard
![VaultPay Analytics](docs/analytics-dark.png)

---

## 🚀 Features

| Feature | Description |
|---|---|
| 🏠 **Dashboard** | Financial overview with balance, income/expense summary, mini charts, and recent activity |
| 💳 **Cards** | Cyberpunk-themed virtual card visuals with freeze/unfreeze controls and usage stats |
| 📋 **Transactions** | Searchable, filterable, paginated table with brand-accurate SVG icons (Spotify, Netflix, Amazon, Uber…) |
| 📊 **Analytics** | Income vs expenses chart, category donut, cash flow bars and weekly spending trends |
| 💰 **Budget** | Per-category spending progress bars with AI-powered savings tips |
| 🔁 **Transfers** | Send money flow with recipient selector and recent contacts |
| 🔔 **Notifications** | Grouped alerts for transactions, security events, and budget warnings |
| ⚙️ **Settings** | Profile editing, security toggles (2FA, biometrics), notification preferences |
| 🌗 **Light / Dark Theme** | Fully themed across every page, toggleable via the header |
| 🔐 **Auth Pages** | Login, Register, Forgot Password, Reset Password — all local, no backend needed |

---

## 🛠 Tech Stack

- **React 19** — UI library
- **Vite 6** — lightning-fast dev server & build tool
- **Tailwind CSS 3** — utility-first styling
- **shadcn/ui** — accessible component primitives (Radix UI)
- **Framer Motion** — smooth page and element animations
- **Recharts** — responsive financial data charts
- **Lucide React** — icon set
- **React Router v6** — client-side routing
- **TanStack Query** — async state management

---

## 📁 Project Structure

```
src/
├── components/
│   ├── cards/          # Cyberpunk card art SVGs
│   ├── dashboard/      # Dashboard-specific widgets
│   ├── layout/         # Sidebar, TopBar, DashboardLayout
│   └── shared/         # Reusable: TransactionIcon, StatusBadge, PageHeader…
├── lib/
│   ├── AuthContext.jsx  # Local auth (localStorage)
│   ├── ThemeContext.jsx # Dark/light theme
│   ├── mockData.js      # All sample data
│   └── query-client.js
├── pages/
│   ├── Dashboard.jsx
│   ├── Transactions.jsx
│   ├── Analytics.jsx
│   ├── Budget.jsx
│   ├── Cards.jsx
│   ├── Transfer.jsx
│   ├── Notifications.jsx
│   ├── SettingsPage.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── ForgotPassword.jsx
│   └── ResetPassword.jsx
└── App.jsx
```

---

## ⚡ Quick Start

```bash
# 1. Clone the repo
git clone https://github.com/your-username/vaultpay.git
cd vaultpay

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) — log in with **any email and password**.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🎨 Design Highlights

- **Cyberpunk card art** — each card features a hand-crafted SVG scene: neon cityscape, retrowave sunset, or matrix rain terminal
- **Brand icons** — transactions display real SVG brand marks (Spotify green, Netflix red, Amazon orange, Uber black) instead of generic emojis
- **Smooth animations** — every page, card, and list item uses Framer Motion enter/exit transitions
- **Responsive** — fully functional from mobile (375px) up to wide desktop

---

## 🔐 Authentication

VaultPay uses **local auth** — no backend required. Credentials are stored in `localStorage`. To log in:

- Any valid email format + any password → you're in
- Session persists on refresh until you log out

---

## 📄 License

MIT © [Victor Meme](https://github.com/your-username)

---

<div align="center">
  <sub>Crafted with precision by <strong>Victor Meme</strong> · Premium Fintech Dashboard · Production Ready</sub>
</div>
