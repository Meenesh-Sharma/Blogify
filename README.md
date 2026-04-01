# 🚀 Blogify

A modern full-stack blogging platform where users can create, read, update, and manage articles.  
Built with **Next.js, Node.js, MongoDB, and shadcn/ui**, Blogify helps developers share knowledge and build their personal brand.

---



## 📌 Features

- ✍️ Create, edit, and delete articles (CRUD)
- 🧠 Rich text editor (TipTap)
- ❤️ Like & 🔖 Save articles
- 👤 User profiles
- 👥 Follow / Unfollow users
- 🔍 Search articles & users
- 📄 Pagination (optimized performance)
- 🎨 Modern UI with shadcn/ui
- 🔐 Authentication with JWT

---

## 🛠 Tech Stack

### Frontend
- ⚛️ Next.js (App Router)
- 🎨 Tailwind CSS
- 🧩 shadcn/ui
- ✍️ TipTap Editor
- 📡 Axios

### Backend
- 🟢 Node.js
- 🚀 Express.js
- 🍃 MongoDB (Mongoose)
- 🔐 JWT Authentication

---

## 📂 Project Structure


Blogify/
│
├── frontend/ # Next.js app
│ ├── app/
│ ├── components/
│ └── ...
│
├── backend/ # Node.js API
│ ├── routes/
│ ├── models/
│ ├── controllers/
│ └── ...
│
└── README.md



## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/blogify.git
cd blogify


2️⃣ Setup Backend
cd backend
npm install

Create .env file:

PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key

Run server:
   npm run dev/ nodemon server.js 


3️⃣ Setup Frontend
cd frontend
npm install

Create .env.local:
NEXT_PUBLIC_API_URL=http://localhost:5000/api

Run app:
   npm run dev

## 🎨 UI Components (shadcn/ui)

This project uses **shadcn/ui** for building modern, accessible, and reusable UI components.

### 📦 Installed Components

- Button
- Card
- Input
- Avatar
- Dialog (Modal)
- Pagination
- Label
- Textarea

---

### ⚙️ Installation

To add shadcn/ui to your project:

```bash
npx shadcn-ui@latest init

npx shadcn@latest  add button textarea tabs sheet separator input label dropdown-menu dialog card badge avatar alert-dialog




