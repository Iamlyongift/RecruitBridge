# Recruit-Bridge API 🌉

> Connecting recruiters with top talent — a full-featured recruitment platform backend built with Node.js, Express, MongoDB, and real-time communication via Socket.io.

![Node.js](https://img.shields.io/badge/Node.js-v22%2B-brightgreen?logo=node.js)
![Express](https://img.shields.io/badge/Express-v4%2B-black?logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-green?logo=mongodb)
![Socket.io](https://img.shields.io/badge/Socket.io-v4%2B-black?logo=socket.io)
![JWT](https://img.shields.io/badge/Auth-JWT%20%2B%20OAuth2-orange?logo=jsonwebtokens)
![Swagger](https://img.shields.io/badge/Docs-Swagger%20UI-85EA2D?logo=swagger)
![License](https://img.shields.io/badge/License-ISC-blue)

---

## What is Recruit-Bridge?

Recruit-Bridge is a backend API powering a modern recruitment platform that bridges the gap between recruiters and job seekers. It handles the full recruitment lifecycle — from talent sourcing and candidate profiling to shortlisting, real-time messaging, and subscription management — all backed by secure JWT and OAuth2 authentication.

---

## Features

- **Authentication & Authorization** — JWT-based auth with Google and LinkedIn OAuth2 login
- **Talent Sourcing** — Recruiters can discover and source candidates based on profiles
- **Job Seeker Profiles** — Candidates manage rich profiles, settings, and dashboards
- **Shortlisting** — Recruiters can shortlist and track promising candidates
- **Real-time Messaging** — Recruiter ↔ candidate chat powered by Socket.io with conversation history
- **Subscription Management** — Tiered subscription plans for recruiters
- **Email Notifications** — Transactional emails via Nodemailer
- **API Documentation** — Interactive Swagger UI at `/api-docs`
- **Security** — Helmet, CORS, session management, and input validation

---

## Tech Stack

| Layer          | Technology                                       |
| -------------- | ------------------------------------------------ |
| Runtime        | Node.js v22+                                     |
| Framework      | Express.js                                       |
| Database       | MongoDB + Mongoose                               |
| Authentication | JWT, Passport.js, Google OAuth2, LinkedIn OAuth2 |
| Real-time      | Socket.io                                        |
| Email          | Nodemailer                                       |
| File Uploads   | Multer + Cloudinary                              |
| Validation     | Joi / express-validator                          |
| Documentation  | Swagger UI + swagger-jsdoc                       |
| Dev Tools      | Nodemon, Morgan                                  |

---

## Prerequisites

- Node.js v18+
- MongoDB (local instance or [MongoDB Atlas](https://www.mongodb.com/atlas))
- A `.env` file configured (see below)

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Iamlyongift/Recruit_Bridge.git
cd Recruit-Bridge
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory:

```dotenv
# Server
PORT=5000
NODE_ENV=development

# Database
MONGO_URI=your_mongodb_connection_string

# Authentication
JWT_SECRET=your_jwt_secret_key
SESSION_SECRET=your_session_secret

# OAuth - Google
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# OAuth - LinkedIn
LINKEDIN_CLIENT_ID=your_linkedin_client_id
LINKEDIN_CLIENT_SECRET=your_linkedin_client_secret

# Frontend
FRONTEND_URL=http://localhost:3000

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Email
MAIL_HOST=smtp.your-email-provider.com
MAIL_USER=your_email
MAIL_PASS=your_email_password
```

### 4. Start the server

```bash
# Development (with hot reload)
npm run dev

# Production
npm start
```

Server runs at `http://localhost:5000`

---

## API Endpoints

### Auth

| Method | Endpoint           | Description                 | Auth   |
| ------ | ------------------ | --------------------------- | ------ |
| POST   | `/api/auth/signup` | Register a new user         | Public |
| POST   | `/api/auth/login`  | Login with email & password | Public |
| GET    | `/auth/google`     | Google OAuth login          | Public |
| GET    | `/auth/linkedin`   | LinkedIn OAuth login        | Public |

### Talent Sourcing

| Method | Endpoint             | Description                  | Auth      |
| ------ | -------------------- | ---------------------------- | --------- |
| GET    | `/api/source-talent` | Browse and filter candidates | Protected |

### Job Seeker

| Method  | Endpoint                  | Description               | Auth      |
| ------- | ------------------------- | ------------------------- | --------- |
| GET/PUT | `/api/job-seeker-profile` | Manage job seeker profile | Protected |
| GET     | `/api/dashboard`          | Job seeker dashboard data | Protected |
| GET/PUT | `/api/settings`           | Account settings          | Protected |
| GET     | `/api/candidate`          | Candidate routes          | Protected |

### Recruiter

| Method   | Endpoint            | Description                   | Auth      |
| -------- | ------------------- | ----------------------------- | --------- |
| GET/POST | `/api/shortlist`    | Manage shortlisted candidates | Protected |
| GET/POST | `/api/subscription` | Manage subscription plans     | Protected |

### Profile

| Method  | Endpoint       | Description                | Auth      |
| ------- | -------------- | -------------------------- | --------- |
| GET/PUT | `/api/profile` | General profile management | Protected |

---

## Project Structure

```
src/
├── configs/          # DB connection, Passport strategies
├── controllers/      # Route handler logic
├── docs/             # Swagger configuration
├── guards/           # Auth guards / middleware
├── helpers/          # Utility helpers
├── middleware/        # Error handling, auth middleware
├── models/           # Mongoose schemas
├── routes/           # Express route definitions
├── services/         # Business logic layer
└── utils/
    ├── config/       # App config utilities
    ├── enums/        # Constants and enums
    ├── functions/    # Reusable functions
    └── validator/    # Input validation schemas
```

---

## Real-time Chat

Recruit-Bridge uses Socket.io for real-time messaging between recruiters and candidates.

**Events:**

| Event                    | Direction       | Description              |
| ------------------------ | --------------- | ------------------------ |
| `joinRoom`               | Client → Server | Join a conversation room |
| `sendMessage`            | Client → Server | Send a message           |
| `receiveMessage`         | Server → Client | Receive a new message    |
| `getConversationHistory` | Client → Server | Fetch past messages      |

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m 'feat: add some feature'`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

---
