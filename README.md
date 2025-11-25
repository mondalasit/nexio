# Nexio - Social Media Application

A full-stack social media platform built with React, Node.js, Express, and MongoDB.

## Features

- User authentication (signup/login)
- User profiles with profile pictures
- Friend requests (send, accept, reject)
- Create posts with images
- Like and comment on posts
- News feed showing friends' posts
- Real-time updates

## Project Structure

```
nexio/
├── .devcontainer/
│   └── devcontainer.json
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth/
│   │   │   │   ├── Login.jsx
│   │   │   │   └── Signup.jsx
│   │   │   ├── Feed/
│   │   │   │   ├── Feed.jsx
│   │   │   │   ├── Post.jsx
│   │   │   │   └── CreatePost.jsx
│   │   │   ├── Profile/
│   │   │   │   └── Profile.jsx
│   │   │   ├── Friends/
│   │   │   │   └── FriendRequests.jsx
│   │   │   └── Navbar/
│   │   │       └── Navbar.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── api/
│   │   │   └── axios.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── server/                 # Node.js backend
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Post.js
│   │   └── FriendRequest.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── users.js
│   │   ├── posts.js
│   │   └── friends.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── upload.js
│   ├── uploads/           # Image storage
│   └── server.js
└── docker-compose.yml
```
