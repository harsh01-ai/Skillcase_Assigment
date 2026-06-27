# Skillcase_Assigment
Skillcase Assigment
# Skillcase Assignment – Reels Clone

## 📌 Overview

A full-stack Reels Clone application built as part of the Skillcase internship assignment.

The application allows users to register, log in securely, browse a reels-style video feed, like videos, comment on them, and bookmark their favorite content.

---

## 🚀 Features

### Authentication

* User Registration
* User Login
* JWT Authentication
* Protected Routes
* Logout

### Video Feed

* Vertical reels-style scrolling
* Auto play/pause videos
* Responsive UI

### Social Features

* Like videos
* Comment on videos
* Bookmark videos
* View comments

### UI

* Modern Login & Register pages
* Loading spinner
* Animations using Framer Motion
* Responsive design

---

## 🛠 Tech Stack

### Frontend

* React.js
* React Router
* Redux Toolkit
* Axios
* Framer Motion
* CSS

### Backend

* Node.js
* Express.js
* PostgreSQL
* JWT
* bcrypt

---

## 📂 Project Structure

```
skillcase-assignment/
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── middlewares/
│   ├── db/
│   └── server.js
│
├── frontend/
│   ├── src/
│   ├── components/
│   ├── pages/
│   ├── redux/
│   └── App.jsx
│
└── README.md
```

---

## ⚙️ Installation

### Clone the repository

```bash
git clone <https://github.com/harsh01-ai/Skillcase_Assigment.git>
```

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 🔑 Environment Variables

Create a `.env` file inside the backend folder.

```
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

---

## 📡 API Endpoints

### Authentication

* POST /auth/register
* POST /auth/login

### Videos

* GET /videos
* GET /videos/:id

### Social

* POST /videos/:id/like
* POST /videos/:id/comment
* GET /videos/:id/comments
* POST /videos/:id/bookmark

---



## 🌟 Future Improvements

* Video Upload
* User Profiles
* Search
* Infinite Scrolling
* Follow System
* Real-time Notifications

---

## 👨‍💻 Author

Harshvardhan Singh Chauhan
