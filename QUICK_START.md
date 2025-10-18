# ⚡ HealthLens AI - Quick Start Guide

Get up and running in 5 minutes!

## 🎯 Prerequisites Check

Make sure you have:
- ✅ Node.js installed (`node --version`)
- ✅ Python installed (`python --version`)
- ✅ MongoDB Atlas account ready

## 🚀 Quick Setup (3 Steps)

### Step 1: Backend Setup (2 minutes)

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` file:
```env
MONGODB_URI=your_mongodb_connection_string_here
JWT_SECRET=mysecretkey123
PORT=5000
AI_SERVICE_URL=http://localhost:5001
CORS_ORIGIN=http://localhost:5173
```

```bash
npm run seed    # Create demo users
npm run dev     # Start backend
```

✅ Backend running on http://localhost:5000

---

### Step 2: AI Service Setup (1 minute)

```bash
cd ai-service
pip install -r requirements.txt
python app.py
```

✅ AI Service running on http://localhost:5001

---

### Step 3: Frontend Setup (1 minute)

```bash
cd frontend
npm install
cp .env.example .env
```

Edit `.env` file:
```env
VITE_API_URL=http://localhost:5000
VITE_WS_URL=http://localhost:5000
```

```bash
npm run dev
```

✅ Frontend running on http://localhost:5173

---

## 🎉 You're Ready!

Open http://localhost:5173 in your browser

### Demo Login Credentials

**Patient:**
- Email: `patient@healthlens.com`
- Password: `patient123`

**Doctor:**
- Email: `doctor@healthlens.com`
- Password: `doctor123`

---

## 🎮 Try It Out

1. **Login** as a patient
2. Click **"Start Monitoring"** button
3. Watch real-time health data appear
4. See anomaly detection in action!

---

## 🐛 Quick Troubleshooting

### Backend won't start?
- Check MongoDB connection string
- Make sure port 5000 is free

### AI Service error?
- Install Python dependencies: `pip install -r requirements.txt`
- Check if port 5001 is free

### Frontend issues?
- Clear browser cache
- Check if backend is running
- Verify .env file URLs

---

## 📚 Need More Help?

See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed instructions.

---

**Happy Coding! 🚀**
