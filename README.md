# Project Title  
### Todo List Webapp

A full-stack MERN simple application that is used to manage daily tasks. 
This project is divided into two folders `frontend` (React) and `backend` (Express + Node.js).  

---
## 📷 Screenshots
![screenshot_1](https://github.com/muneeb-91/MERN_Todo_List_WebApp/blob/96f1d8064ca7cecc4b812338e7d2a708b00c1cc3/screenshots/screenshot_1.png)
![screenshot_2](https://github.com/muneeb-91/MERN_Todo_List_WebApp/blob/96f1d8064ca7cecc4b812338e7d2a708b00c1cc3/screenshots/screenshot_2.png)
---

## 📂 Project Structure  

```bash
root
├── backend # Express server (API)
└── frontend # React client
```
---

## 🚀 Getting Started  

### 1️⃣ Clone the Repository  

```bash
git clone https://github.com/muneeb-91/MERN_Todo_List_WebApp.git
cd MERN_Todo_List_WebApp
```

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```
#### Create .env file inside backend

```bash
MONGO_URI= your_mongoDB_connection_string
PORT= your_backend_port
```

#### Run the backend
With nodemon:

```bash
nodemon server.js
```
OR with "dev" script:
```bash
npm run dev
```
OR normally with:
```bash
node server.js
```
### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
```
#### Create .env file inside frontend

```bash
VITE_BACKEND_URL= your_backend_url_with_same_port
```
#### Run the frontend

```bash
npm run dev
```
Frontend will run at httplocalhost5173

---

## 📸 Features

**→ Simple and User-friendly UI**

**→ All crud operations**

**→ Responsive according to screen sizes**

**→ Easy to use**

---

## ⚙️ Tech Stack

**→ Frontend React, Vite, TailwindCSS**

**→ Backend Node.js, Express**
