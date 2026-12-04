# 🚀 Express.js CRUD Application

A beginner-friendly **Social Media Posts Management System** built using Node.js, Express.js and EJS. This project demonstrates the fundamentals of backend development, HTTP methods, RESTful routing, middleware, dynamic templates and CRUD operations.

---

## 📌 Project Overview

This application allows users to manage social media posts through a simple web interface.

Users can create, view, update and delete posts.

The project is designed to understand how a backend application handles HTTP requests, processes user input and dynamically renders HTML using EJS.

## ✨ Features

- **Create Posts:** Create new posts using a username and content.
- **Read All Posts:** Display all available posts.
- **Read Single Post:** View individual posts using unique IDs.
- **Update Posts:** Edit existing post content.
- **Delete Posts:** Remove posts from the application.
- **Unique Identification:** Generate unique IDs using UUID.
- **Input Validation:** Prevent empty usernames and post content.
- **Dynamic Rendering:** Render dynamic HTML pages using EJS.
- **Static File Serving:** Serve CSS and other static assets using Express.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime environment |
| Express.js | Backend web framework |
| EJS | Dynamic HTML templating |
| UUID | Generate unique post identifiers |
| HTML5 | Web page structure |
| CSS3 | Styling |
| Git | Version control |
| GitHub | Source code hosting |

---

## 📂 Project Structure

```text
REST_CLASS/
│
├── PUBLIC/
│   └── style.css
│
├── VIEWS/
│   ├── edit.ejs
│   ├── header.ejs
│   ├── index.ejs
│   ├── new.ejs
│   └── show.ejs
│
├── index.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

---

## ⚙️ Installation & Setup

Follow these instructions to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/amtechofficial/express-crud-app.git
```

### 2. Navigate to the Project Directory

```bash
cd express-crud-app
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Server

```bash
node index.js
```

### 5. Open in Browser

Visit:

```text
http://localhost:8080
```

The application should now be running locally.

---

## 📡 Application Routes

The application implements CRUD functionality through the following Express routes.

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Redirect
