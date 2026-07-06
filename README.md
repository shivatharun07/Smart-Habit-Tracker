# SurivaX — Smart Habit Tracker 🔥

A premium, gamified, full-stack habit tracking application built with a futuristic **Dark Glassmorphism** design theme. SurivaX is engineered for high-performers to establish, track, and maintain positive habits with high-fidelity analytics and interactive consistency systems.

---

## 🌟 Key Features

- **🎮 Gamified Habit Building**: Earn **XP (Experience Points)** and level up as you complete tasks. Unlock milestone achievement badges (e.g., *Habit Starter*, *Consistency Builder*, *Streak Master*, *Legendary Forger*) that reward your progress.
- **📊 Real-time Growth Analytics**: View interactive visual graphs, tracking current and longest streaks, progress ratios, and completion status.
- **🔒 Enterprise-grade Security**: Full session cookie management, JWT-based user authentication, and robust **CSRF protection** (via Double Submit Cookie patterns).
- **🎨 Futuristic Aesthetic**: Sleek glassmorphic card elements, custom neon accent colors, Bento-grid layouts, and responsive micro-animations powered by **Framer Motion**.

---

## 🛠️ Tech Stack

### Frontend
- **React (Vite)** — High-performance frontend rendering
- **Tailwind CSS** — Fluid custom styling and animations
- **Framer Motion** — Smooth transition effects and micro-interactions
- **Chart.js** — Progress metrics visualization
- **React Icons** — Modern icon pack

### Backend & Database
- **Node.js / Express** — Server runtime and REST API
- **PostgreSQL** — Relational database management
- **CSRF-CSRF** — Strict Double Submit Cookie protection
- **bcryptjs** — Password hashing security

---

## 📂 Project Structure

```filepath
D:\Smart Habit Tracker\
├── Smart Habit Tracker\
│   ├── backend\               # Node.js/Express API Server
│   │   ├── controllers\       # Express request controllers (Auth, Habits)
│   │   ├── middleware\        # Auth verification middleware
│   │   ├── routes\            # API Routes (auth, habits)
│   │   ├── db.js              # PostgreSQL client connection
│   │   ├── server.js          # Main entrypoint, CORS, CSRF, and port configurations
│   │   ├── setup-db.js        # DB initialization script
│   │   └── setup.sql          # DB schema definition & seed values
│   ├── frontend\              # React Frontend Client
│   │   ├── src\
│   │   │   ├── components\    # Reusable UI elements (Navbar, Cards, Badges, Progress)
│   │   │   ├── context\       # Global states (AuthContext, HabitContext)
│   │   │   ├── pages\         # Route components (Dashboard, Analytics, Auth, Landing)
│   │   │   ├── utils\         # Logic handlers (streak calculations, storage helpers)
│   │   │   ├── App.jsx        # Routing configuration
│   │   │   └── main.jsx       # Client entrypoint
│   │   └── tailwind.config.js
│   └── er_diagram.png         # Database schema visual mapping
└── .gitignore
```

---

## ⚙️ Local Development Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v16+ recommended)
- [PostgreSQL](https://www.postgresql.org/) (running locally)

### 1. Database Setup
1. Create a database in PostgreSQL:
   ```sql
   CREATE DATABASE testdb;
   ```
2. Import the schema and seed data:
   ```bash
   # Navigate to the backend directory
   cd "Smart Habit Tracker/backend"
   # Run the SQL setup script
   psql -d testdb -f setup.sql
   ```
   *Alternatively, configure database credentials in your environment variables and execute:*
   ```bash
   node setup-db.js
   ```

### 2. Run Backend API Server
1. Navigate to the backend folder:
   ```bash
   cd "Smart Habit Tracker/backend"
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   node server.js
   ```
   *The backend will run on `http://localhost:5000`.*

### 3. Run Frontend App
1. Navigate to the frontend folder:
   ```bash
   cd "Smart Habit Tracker/frontend"
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   *Open your browser to `http://localhost:5173` to see the application.*

---

## 🗄️ Database Architecture

Below is a summary of the PostgreSQL schema defined in [setup.sql](file:///D:/Smart%20Habit%20Tracker/Smart%20Habit%20Tracker/backend/setup.sql):

- `users`: Tracks profiles, usernames, password hashes, current levels, and accumulated XP.
- `habits`: Stores habit configuration details, category labels, frequencies, and owner reference keys.
- `habit_logs`: Stores completion history statuses (`done`, `skipped`, `pending`) keyed to daily dates.
- `badges`: Reference table containing metadata of gamified achievements.
- `user_badges`: Many-to-many relationship mapping earned awards to users.

*A full visual database layout is available in [er_diagram.png](file:///D:/Smart%20Habit%20Tracker/Smart%20Habit%20Tracker/er_diagram.png).*

---
Built with ❤️ for peak personal optimization.
