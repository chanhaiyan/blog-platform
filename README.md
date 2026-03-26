# Personal Blog Platform

A simple full-stack blog application where users can register, log in, create posts, and comment on posts.

This project is built to practice building a full stack application using Node.js, Express, MongoDB, and React.

---

# Tech Stack

Frontend
- React
- Vite
- Axios
- React Router

Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

---

# Features

Authentication
- User registration
- User login with JWT
- Logout
- Protected routes

Posts
- Create post
- Edit post
- Delete post
- View all posts
- View post detail
- Search posts by title
- Filter posts by category
- Pagination

Comments
- Add comment
- Delete comment

Profile
- View user profile
- View all posts created by the user
- Manage own posts

---

# Project Structure

blog-platform
│
├── backend
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── middleware
│   └── server.js
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── App.jsx
│   │   └── main.jsx

---

# Installation

Clone the repository

git clone https://github.com/yourusername/blog-platform.git

---

# Backend Setup

Go to backend folder

cd backend

Install dependencies

npm install

Create .env file

PORT=3000
MONGO_URI=mongodb://localhost:27017/blog-platform
JWT_SECRET=your_secret_key

Run server

node server.js

---

# Frontend Setup

Go to frontend folder

cd frontend

Install dependencies

npm install

Run development server

npm run dev

Open browser

http://localhost:5173

---

# API Endpoints

Authentication

POST /api/auth/register  
POST /api/auth/login  

Users

GET /api/users/profile  

Posts

POST /api/posts  
GET /api/posts  
GET /api/posts/:id  
PUT /api/posts/:id  
DELETE /api/posts/:id  
GET /api/posts/my-posts  

Comments

POST /api/posts/:postId/comments  
DELETE /api/comments/:id  

---

# Future Improvements

- Improve UI design
- Add image upload
- Add post editing page UI
- Add role-based authorization
- Deploy to cloud

---

# Author

Nguyen Hai Yen + ChatGPT