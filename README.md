<div align="center">

# 🔭 GitScope

### Explore GitHub Like Never Before

[![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-7.3-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Express](https://img.shields.io/badge/Express-5.2-000000?logo=express&logoColor=white)](https://expressjs.com)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/atlas)
[![License](https://img.shields.io/badge/License-ISC-blue.svg)](LICENSE)

**GitScope** is a full-stack GitHub explorer that lets you search users, view detailed profiles, browse repositories, star your favorites, and track your browsing history — all through a sleek, dark-themed interface.

[Features](#-features) · [Tech Stack](#-tech-stack) · [Getting Started](#-getting-started) · [API Endpoints](#-api-endpoints) · [Project Structure](#-project-structure) · [Screenshots](#-screenshots)

</div>

---

## 🌐 Live Deployment

| Service | URL |
|---------|-----|
| **Frontend (Vercel)** | [https://git-scope-seven.vercel.app](https://git-scope-seven.vercel.app) |
| **Backend (Render)** | [https://gitscope-ga7h.onrender.com](https://gitscope-ga7h.onrender.com) |

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🔍 **User Search** | Search GitHub users by username or name in real-time using the GitHub API |
| 👤 **Profile View** | Detailed profile cards showing bio, stats (repos, followers, following), location, company, blog, and more |
| 📦 **Repository Browser** | Browse a user's latest repositories with language, stars, and fork counts |
| ⭐ **Star & Save** | Bookmark repositories to your personal starred list, persisted in MongoDB |
| 🗑️ **Manage Starred** | Remove repositories from your starred collection anytime |
| 🕐 **Recently Viewed** | Automatically tracks profiles you've visited with view counts and timestamps |
| 🌙 **Dark Theme** | Fully custom dark UI with blue/purple gradient accents and glassmorphism effects |
| 📱 **Responsive** | Works seamlessly on desktop, tablet, and mobile devices |
| 🔔 **Toast Notifications** | Real-time feedback for all user actions (star, delete, errors) |

---

## 🛠 Tech Stack

### Frontend
- **React 19** — UI library with functional components and hooks
- **Vite 7** — Lightning-fast build tool and dev server
- **React Router v7** — Client-side routing (SPA)
- **Axios** — HTTP client for API requests
- **React Icons** — Icon library (Feather Icons, GitHub Octicons)
- **React Hot Toast** — Toast notification system
- **Pure CSS** — Custom styling with CSS variables, animations, and glassmorphism (no Tailwind)

### Backend
- **Express 5** — Minimal Node.js web framework
- **Mongoose 9** — MongoDB ODM for data modeling
- **MongoDB Atlas** — Cloud-hosted NoSQL database
- **Axios** — Server-side HTTP requests to GitHub API
- **CORS** — Cross-origin resource sharing
- **dotenv** — Environment variable management

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher
- A **MongoDB Atlas** account ([free tier available](https://www.mongodb.com/atlas))

### 1. Clone the Repository

```bash
git clone https://github.com/murali-krishna-palla/GitScope.git
cd GitScope
```

### 2. Set Up the Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```

> **MongoDB Atlas Setup:**
> 1. Create a free cluster at [MongoDB Atlas](https://cloud.mongodb.com)
> 2. Create a database user with read/write permissions
> 3. Whitelist your IP address under **Network Access** (or allow `0.0.0.0/0` for development)
> 4. Copy the connection string and replace `your_mongodb_atlas_connection_string`

Start the backend server:

```bash
npm run dev
```

The API will be running at `http://localhost:5000`

> **Production API:** [https://gitscope-ga7h.onrender.com](https://gitscope-ga7h.onrender.com)

### 3. Set Up the Frontend

```bash
cd frontend
npm install
npm run dev
```

The app will be running at `http://localhost:5173`

> **Production App:** [https://git-scope-seven.vercel.app](https://git-scope-seven.vercel.app)

---

## 📡 API Endpoints

All endpoints are prefixed with `/api`

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/search-users/:query` | Search GitHub users by username/name |
| `GET` | `/api/user/:username` | Get detailed GitHub user profile |
| `GET` | `/api/user/:username/repos` | Get user's latest 10 repositories |
| `GET` | `/api/recent-profiles` | Get 10 most recently viewed profiles |
| `POST` | `/api/star-repo` | Star/bookmark a repository |
| `GET` | `/api/starred-repos` | Get all starred repositories |
| `DELETE` | `/api/star-repo/:id` | Remove a starred repository |

### Example: Star a Repository

```bash
POST /api/star-repo
Content-Type: application/json

{
  "repo_name": "react",
  "owner": "facebook",
  "language": "JavaScript",
  "stars": 225000,
  "repo_url": "https://github.com/facebook/react"
}
```

---

## 📁 Project Structure

```
GitScope/
├── backend/
│   ├── config/
│   │   └── db.js               # MongoDB connection setup
│   ├── controllers/
│   │   └── gitController.js    # Route handlers (search, profile, repos, star)
│   ├── models/
│   │   ├── StarredRepo.js      # Mongoose schema for starred repos
│   │   └── ViewedProfile.js    # Mongoose schema for viewed profiles
│   ├── routes/
│   │   └── githubRoutes.js     # Express route definitions
│   ├── .env                    # Environment variables (not committed)
│   ├── package.json
│   └── server.js               # Express app entry point
│
├── frontend/
│   ├── public/
│   │   └── gitscope.svg        # Custom favicon
│   ├── src/
│   │   ├── api/
│   │   │   └── github.js       # Axios API layer
│   │   ├── components/
│   │   │   ├── EmptyState.jsx   # Reusable empty/error state
│   │   │   ├── Footer.jsx       # App footer
│   │   │   ├── Loader.jsx       # Animated loading spinner
│   │   │   ├── Navbar.jsx       # Sticky navigation bar
│   │   │   ├── RepoCard.jsx     # Repository display card
│   │   │   ├── SearchBar.jsx    # Search input with submit
│   │   │   └── UserCard.jsx     # User search result card
│   │   ├── pages/
│   │   │   ├── Home.jsx         # Landing page with search
│   │   │   ├── Profile.jsx      # User profile + repositories
│   │   │   ├── Recent.jsx       # Recently viewed profiles
│   │   │   └── Starred.jsx      # Starred repositories list
│   │   ├── App.jsx              # Root component with routing
│   │   ├── App.css              # App layout styles
│   │   ├── main.jsx             # Entry point
│   │   └── index.css            # Global styles & CSS variables
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## 🎨 Screenshots

### Home Page
> Search GitHub users with an elegant hero section and quick access cards

### Profile Page
> Detailed profile card with stats, metadata, and a grid of latest repositories

### Starred Repos
> Manage your bookmarked repositories with one-click delete

### Recently Viewed
> Track which profiles you've explored with view counts and timestamps

---

## 🗄 Database Models

### StarredRepo
| Field | Type | Description |
|-------|------|-------------|
| `repo_name` | String | Repository name |
| `owner` | String | Repository owner username |
| `language` | String | Primary programming language |
| `stars` | Number | Star count at time of saving |
| `repo_url` | String | Direct link to GitHub repo |
| `starred_date` | Date | When the repo was starred |

### ViewedProfile
| Field | Type | Description |
|-------|------|-------------|
| `username` | String | GitHub username |
| `avatar_url` | String | Profile avatar URL |
| `bio` | String | User bio |
| `view_count` | Number | How many times profile was viewed |
| `last_viewed` | Date | Last time profile was accessed |

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the ISC License.

---

<div align="center">

**Built with ❤️ by [Murali Krishna Palla](https://github.com/murali-krishna-palla)**

</div>
