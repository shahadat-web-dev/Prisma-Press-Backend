# Prisma Press Backend 📰

A modern RESTful Backend API for a blogging platform built with **Node.js**, **Express.js**, **TypeScript**, **Prisma ORM**, and **PostgreSQL**. The project includes secure authentication, role-based authorization, post management, comments, voting, premium content, Stripe payment integration, and admin moderation.

---


## 📊 ER Diagram

![ER Diagram](./ERD.png)


## 📊 ER Diagram

ER Diagram:
https://drawsql.app/teams/shahadat-hossain1/diagrams/prisma-press-backend-erd


## 🚀 Features

- 🔐 JWT Authentication (Access & Refresh Token)
- 👤 User Registration & Login
- 🛡️ Role Based Authorization (User & Admin)
- ✍️ CRUD Operations for Posts
- 💬 Comment System
- 👍 Upvote & Downvote Posts
- 👁️ View Count Tracking
- ⭐ Premium Content Support
- 💳 Stripe Subscription Payment
- 📂 Category Management
- 🔍 Search, Filter & Pagination
- 🛠️ Admin Dashboard APIs
- 🚫 Content Moderation
- 📄 API Validation
- ⚡ Error Handling Middleware
- 📚 Prisma ORM
- 🗄️ PostgreSQL Database

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- Prisma ORM
- JWT
- Bcrypt
- Stripe
- Zod
- Cloudinary
- Cookie Parser
- CORS

---

## 📁 Project Structure

```
src/
│
├── app/
│   ├── modules/
│   ├── middlewares/
│   ├── routes/
│   ├── utils/
│   ├── config/
│   └── lib/
│
├── generated/
│
├── prisma/
│
└── server.ts
```

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory.

```env
PORT=5000

DATABASE_URL=

JWT_ACCESS_SECRET=
JWT_ACCESS_EXPIRES_IN=1d

JWT_REFRESH_SECRET=
JWT_REFRESH_EXPIRES_IN=365d

BCRYPT_SALT_ROUNDS=10

STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=

CLIENT_URL=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

---

## 📦 Installation

Clone the repository

```bash
git clone https://github.com/your-username/prisma-press-backend.git
```

Move to the project directory

```bash
cd prisma-press-backend
```

Install dependencies

```bash
npm install
```

Generate Prisma Client

```bash
npx prisma generate
```

Run Database Migration

```bash
npx prisma migrate dev
```

Start Development Server

```bash
npm run dev
```

---

## 📜 Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run prisma:generate
npm run prisma:migrate
npm run prisma:studio
```

---

## 🔑 API Modules

### Authentication
- Register
- Login
- Refresh Token
- Logout

### Users
- Get Profile
- Update Profile

### Posts
- Create Post
- Get All Posts
- Get Single Post
- Update Post
- Delete Post

### Comments
- Create Comment
- Update Comment
- Delete Comment
- Moderate Comment

### Votes
- Upvote
- Downvote

### Categories
- Create Category
- Update Category
- Delete Category
- Get Categories

### Subscription
- Create Checkout Session
- Stripe Webhook

### Admin
- Manage Users
- Moderate Posts
- Moderate Comments

---

## 🗄️ Database

The project uses **PostgreSQL** with **Prisma ORM**.

Main Models:

- User
- Profile
- Post
- Category
- Comment
- Vote
- Subscription
- Payment

---

## 🔒 Authentication

Protected routes use JWT Authentication.

```
Authorization: Bearer <access_token>
```

---

## 🧪 API Testing

Use:

- Postman
- Thunder Client
- Insomnia

---

## 📌 Future Improvements

- Email Verification
- Password Reset
- Notifications
- Bookmark System
- Follow Authors
- Reading History
- Analytics Dashboard

---

## 👨‍💻 Author

**Shahadat Hossain**

GitHub:
https://github.com/shahadat-web-dev

---

## 📄 License

This project is developed for educational purposes under the Programming Hero Backend Course.