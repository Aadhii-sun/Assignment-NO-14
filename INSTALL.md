# Installation Instructions

## ⚡ Quick Install

### Step 1: Install Backend Dependencies

Open PowerShell and run:

```powershell
cd "c:\Users\adith\OneDrive\Desktop\Aadhii\Assignment core\Assignment NO 14 MERN\backend"
npm install
```

### Step 2: Install Frontend Dependencies

```powershell
cd "c:\Users\adith\OneDrive\Desktop\Aadhii\Assignment core\Assignment NO 14 MERN\frontend\vite-project"
npm install
```

---

## 🚀 Run the Application

### Terminal 1 - Start Backend:

```powershell
cd "c:\Users\adith\OneDrive\Desktop\Aadhii\Assignment core\Assignment NO 14 MERN\backend"
npm start
```

**Expected Output:**
```
✅ Server running on port 5000
MongoDB connected: demo2.vhl9ehj.mongodb.net
```

### Terminal 2 - Start Frontend:

```powershell
cd "c:\Users\adith\OneDrive\Desktop\Aadhii\Assignment core\Assignment NO 14 MERN\frontend\vite-project"
npm run dev
```

**Expected Output:**
```
VITE v7.1.7  ready in 500 ms

➜  Local:   http://localhost:5173/
```

---

## 🌐 Access the Application

Open your browser and go to: **http://localhost:5173**

---

## ✅ Verify Installation

1. **Backend Check:**
   - Visit: http://localhost:5000/api/health
   - Should see: `{"status":"OK","message":"CRM API is running"}`

2. **Frontend Check:**
   - Visit: http://localhost:5173
   - Should see the Login page

---

## 🐛 Troubleshooting

### Issue: "npm: command not found"
**Solution:** Install Node.js from https://nodejs.org

### Issue: "Port 5000 already in use"
**Solution:** 
- Stop any other process using port 5000
- Or change PORT in backend/.env

### Issue: "Port 5173 already in use"
**Solution:**
- Stop any other Vite server
- Or the port will auto-increment to 5174

### Issue: "Cannot find module"
**Solution:**
```powershell
# Delete node_modules and reinstall
rm -r node_modules
npm install
```

---

## 📦 What Gets Installed

### Backend Dependencies:
- express - Web framework
- mongoose - MongoDB ODM
- bcryptjs - Password hashing
- jsonwebtoken - JWT authentication
- express-validator - Input validation
- cors - Cross-origin requests
- helmet - Security headers
- morgan - Request logging
- dotenv - Environment variables
- cookie-parser - Cookie parsing

### Frontend Dependencies:
- react - UI library
- react-dom - React DOM rendering
- react-router-dom - Client-side routing
- axios - HTTP client
- tailwindcss - CSS framework
- vite - Build tool

---

**Installation complete!** 🎉
