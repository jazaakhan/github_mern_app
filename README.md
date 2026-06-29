# 🐙 GitHub MERN App

> A full-stack MERN application that authenticates users via **GitHub OAuth** and displays their GitHub profile data — built with MongoDB, Express, React, and Node.js.

![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Passport](https://img.shields.io/badge/Passport.js-34E27A?style=for-the-badge&logo=passport&logoColor=white)
![License](https://img.shields.io/badge/License-ISC-blue?style=for-the-badge)


---

## ✨ Features

- 🔐 **GitHub OAuth 2.0** authentication via Passport.js
- 👤 View authenticated user's GitHub profile information
- 🗄️ **MongoDB** session & user data persistence
- ⚡ **Express 5** backend with RESTful API
- ⚛️ **React** frontend with a clean UI
- 🔄 Full-stack monorepo with a single `npm run dev` command

---

## 🛠️ Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React, CSS                        |
| Backend   | Node.js, Express 5                |
| Database  | MongoDB, Mongoose                 |
| Auth      | Passport.js, passport-github2     |
| Session   | express-session                   |
| Dev Tools | Nodemon, dotenv                   |

---

## 📁 Project Structure

```
github_mern_app/
├── backend/
│   ├── server.js         # Express entry point
│   ├── routes/           # API routes
│   ├── models/           # Mongoose models
│   └── passport/         # Passport OAuth config
├── frontend/
│   ├── src/
│   │   ├── components/   # React components
│   │   └── App.jsx       # Root component
│   └── public/
├── .env.example
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [MongoDB](https://www.mongodb.com/) (local or [Atlas](https://www.mongodb.com/cloud/atlas))
- A [GitHub OAuth App](https://github.com/settings/developers) (see below)

### 1. Clone the Repository

```bash
git clone https://github.com/jazaakhan/github_mern_app.git
cd github_mern_app
```

### 2. Set Up GitHub OAuth App

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click **New OAuth App**
3. Fill in:
   - **Homepage URL**: `http://localhost:5000`
   - **Authorization callback URL**: `http://localhost:5000/auth/github/callback`
4. Copy your **Client ID** and **Client Secret**


### 3. Install & Run

```bash
# Install all dependencies (root + frontend)
npm run build

# Start development server
npm run dev
```

---

## 🔑 Environment Variables

| Variable              | Description                              | Required |
|-----------------------|------------------------------------------|----------|
| `MONGO_URI`           | MongoDB connection string                | ✅       |
| `GITHUB_CLIENT_ID`    | GitHub OAuth App Client ID               | ✅       |
| `GITHUB_CLIENT_SECRET`| GitHub OAuth App Client Secret           | ✅       |
| `SESSION_SECRET`      | Secret key for express-session           | ✅       |
| `CLIENT_URL`          | Frontend URL (for CORS)                  | ✅       |
| `PORT`                | Backend port (default: 5000)             | ❌       |

---

## 📡 API Endpoints

| Method | Endpoint                    | Description                        | Auth Required |
|--------|-----------------------------|------------------------------------|---------------|
| GET    | `/auth/github`              | Redirect to GitHub OAuth login     | No            |
| GET    | `/auth/github/callback`     | GitHub OAuth callback URL          | No            |
| GET    | `/auth/logout`              | Log out and destroy session        | Yes           |
| GET    | `/api/user`                 | Get current authenticated user     | Yes           |

---

## 📦 Available Scripts

From the project root:

| Command         | Description                                         |
|-----------------|-----------------------------------------------------|
| `npm run dev`   | Start backend in development mode (with nodemon)    |
| `npm run build` | Install all dependencies & build React frontend     |
| `npm start`     | Start backend in production mode                    |

---

## 🌐 Deployment

### Backend (Render / Railway)

1. Set all environment variables in your hosting platform
2. Set **Build Command**: `npm run build`
3. Set **Start Command**: `npm start`
4. Update your GitHub OAuth App's callback URL to your production domain

### Frontend

The React frontend is built into `frontend/dist` and served by the Express server in production.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📝 License

This project is licensed under the **ISC License**.

---

## 👤 Author

**Jazaa Khan**

- GitHub: [@jazaakhan](https://github.com/jazaakhan)

---

> ⭐ If you found this project helpful, please consider giving it a star!
