# 💬 Quora-Style Posts App

A lightweight, Quora-inspired web application built around **RESTful APIs**. Users can browse a feed of posts, open any post in a detailed view, edit existing posts, and delete posts they no longer want. Each post shows the **username** of the author along with the **content** they published.

**[📂 Source Code](https://github.com/AayushRaj7160/Quora-Post)**


## 📖 About the Project

This project demonstrates the practical use of **REST architecture** and full **CRUD operations** in a server-rendered web application. Posts are displayed in a clean row-by-row feed, and every action (view, edit, delete) maps to a standard HTTP method and route.

It was built to strengthen core back-end fundamentals: routing, HTTP methods, request handling, templating, and RESTful API design.

---

## ✨ Features

- 📰 **Post feed**: all posts listed row by row
- 👤 **Username & content**: each post displays its author and text
- 🔍 **Detail view**: open any post on its own page
- ✏️ **Edit post**: update the content of an existing post
- 🗑️ **Delete post**: permanently remove a post
- ➕ **Create post**: publish a new post with a username and content
- 🔗 **RESTful routing**: clean, predictable URLs following REST conventions

---

## 🛠️ Built With

- **HTML5 & CSS3**: structure and styling
- **JavaScript**: client-side and server-side logic
- **Node.js & Express.js**: server and routing
- **EJS**: server-side templating
- **Method-Override**: enables `PATCH` and `DELETE` from HTML forms

> 📝 *Update this list to match your actual stack.*

---

## 🔌 REST API Routes

| Method | Route | Description |
|--------|-------|-------------|
| `GET` | `/posts` | View all posts |
| `GET` | `/posts/new` | Show form to create a post |
| `POST` | `/posts` | Create a new post |
| `GET` | `/posts/:id` | View a single post in detail |
| `GET` | `/posts/:id/edit` | Show form to edit a post |
| `PATCH` | `/posts/:id` | Update a post |
| `DELETE` | `/posts/:id` | Delete a post |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- npm (comes with Node.js)

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/AayushRaj7160/Quora-Clone.git
   ```
2. Navigate into the project directory
   ```bash
   cd Quora-Clone
   ```
3. Install dependencies
   ```bash
   npm install
   ```
4. Start the server
   ```bash
   node index.js
   ```
5. Open your browser and visit
   ```
   http://localhost:8080/posts
   ```

---

## 📁 Project Structure

```
Quora-Clone/
├── views/              # EJS templates (index, show, new, edit)
├── public/             # Static assets (CSS, JS)
├── index.js            # Express server and REST routes
├── package.json
└── README.md
```

---

## 🗺️ Roadmap

- [ ] Connect a database (MongoDB / MySQL) for persistent storage
- [ ] Add user authentication (sign up / login)
- [ ] Add comments and upvotes on posts
- [ ] Add search and category filters
- [ ] Add input validation and error handling

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 👤 Author

**Aayush Raj**

- GitHub: [@AayushRaj7160](https://github.com/AayushRaj7160)
