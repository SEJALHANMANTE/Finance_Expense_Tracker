# 💰 Personal Budget & Expense Tracker (AI-Powered)

An intelligent **MERN stack budgeting application** that helps users track their daily income and expenses with AI assistance, interactive charts, and role-based access (Admin + User).

---

## 🧭 Overview

This project allows users to:
- Track expenses and income with detailed categories  
- Get AI-generated transaction entries using natural language (via OpenRouter)  
- Visualize reports and spending patterns  
- Perform full CRUD operations on all entries  

---

## 🧱 Tech Stack

| Layer | Technology |
|-------|-------------|
| **Frontend** | React (Vite) + Axios + Bootstrap + Chart.js |
| **Backend** | Node.js + Express.js + MongoDB (Mongoose) |
| **Database** | MongoDB Atlas |
| **AI Integration** | OpenRouter API (LLM-powered Assistant) |
| **Auth** | JWT (JSON Web Token) |
| **Styling** | Bootstrap 5 + Custom CSS |

---

## ⚙️ Features

### 👤 User Module
- Register and log in securely using JWT authentication  
- Add, edit, or delete personal transactions  
- AI-powered entry using natural language (“Add ₹300 for lunch today”)  
- View all transactions in a clean, tabular layout  
- Generate reports with pie charts and summaries  

### 🤖 Smart AI Assistant
- Uses **OpenRouter API** to process natural language expense inputs  
- Automatically extracts:
  - Type (income / expense)  
  - Category (Food, Bills, Transport, etc.)  
  - Amount and note  
  - Date (auto-detects "today" / "yesterday")  
- Supports multiple transactions in one message  


### 📊 Reports Module
- Interactive **Pie Chart** visualization by category  
- Shows total **income, expenses, and balance**  
- Auto-refreshes when transactions are updated  

---

## 🧰 Installation and Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/<your-username>/Finance_Expense_Tracker.git
cd Finance_Expense_Tracker
```

### 2️⃣ Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file inside `/backend` with:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxx
```

Run the backend:
```bash
npm run dev
```

Server will start at `http://localhost:5000`

---

### 3️⃣ Frontend Setup
```bash
cd ../frontend
npm install
```

Create a `.env` file inside `/frontend` with:
```env
VITE_API_URL=http://localhost:5000/api
VITE_OPENROUTER_KEY=sk-or-v1-xxxxxxxxxxxx
```

Run the frontend:
```bash
npm run dev
```

App runs at: `http://localhost:5173`

---

## 🧠 Using the AI Smart Assistant

Example inputs for Smart Assistant:
```
I spent ₹350 on cab, ₹25 on breakfast today
I received ₹10,000 salary yesterday
Paid ₹500 for electricity and ₹200 for dinner
```

The assistant will automatically extract and insert structured transactions into the dashboard.

---

## 🔐 Role-Based Access

| Role | Access |
|------|--------|
| **User** | Can create, read, update, delete own transactions |


---

## 🧩 CRUD Operations Summary

| Operation | Description | Status |
|------------|--------------|--------|
| **Create** | Add transactions manually or via AI | ✅ |
| **Read** | Fetch transactions & reports | ✅ |
| **Update** | Edit existing transaction | ✅ |
| **Delete** | Remove a transaction | ✅ |

---

## 📸 Screenshots (Add later)

| Section | Preview |
|----------|----------|
| Home     | ![alt text](image-1.png)
| Login / Register | *(screenshot here)* |
| Dashboard | ![alt text](image-2.png) |
| Smart Assistant | ![alt text](image-3.png) |
| Reports | ![alt text](image.png) |


---

## 📦 Folder Structure

```
Finance_Expense_Tracker/
│
├── backend/
│   ├── server.js
│   ├── authRoutes.js
│   ├── transactionRoutes.js
│   ├── adminRoutes.js
│   ├── middleware.js
│   ├── models/
│   └── .env
│
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── Dashboard.jsx
    │   ├── Reports.jsx
    │   ├── SmartAssistant.jsx
    │   ├── AdminDashboard.jsx
    │   └── api.js
    └── .env
```

---

## 💡 Future Enhancements
- 📄 Bank statement PDF upload + AI categorization  
- 💬 Voice input for AI assistant  
- 📈 Weekly/monthly analytics dashboard  
- ☁️ Cloud deployment (Render + Vercel)  

---

## 🙌 Credits
- Developed by **Sejal Hanmante**  
- M.Tech AI & ML, Symbiosis International University (2024–26)  
- AI-powered budgeting assistant using OpenRouter & MERN stack  

---

## 📜 License
This project is licensed under the **MIT License** — feel free to fork and modify.

---

> ⭐ *If you found this project useful, please consider starring the repo on GitHub!*
