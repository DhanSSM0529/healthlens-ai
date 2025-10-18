# 🚀 HealthLens AI - Complete Setup Guide

This guide will walk you through setting up the entire HealthLens AI application from scratch.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **Python** (v3.8 or higher) - [Download](https://www.python.org/)
- **MongoDB Atlas Account** (Free tier works) - [Sign up](https://www.mongodb.com/cloud/atlas)
- **Git** (optional) - [Download](https://git-scm.com/)

## 🗂️ Project Structure

```
healthlens-ai/
├── backend/          # Node.js Express server
├── ai-service/       # Python Flask AI service
├── frontend/         # React application
└── README.md
```

## 🔧 Step-by-Step Setup

### 1️⃣ MongoDB Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account and log in
3. Create a new cluster (free tier M0)
4. Click "Connect" → "Connect your application"
5. Copy the connection string (it looks like: `mongodb+srv://username:password@cluster.mongodb.net/...`)
6. Replace `<password>` with your actual password
7. Replace `myFirstDatabase` with `healthlens`

### 2️⃣ Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
# Copy from .env.example and fill in your values
cp .env.example .env

# Edit .env file with your MongoDB URI and other settings
# MONGODB_URI=your_mongodb_connection_string
# JWT_SECRET=your_secret_key_here
# PORT=5000
# AI_SERVICE_URL=http://localhost:5001

# Seed demo users (optional but recommended)
npm run seed

# Start the backend server
npm run dev
```

The backend should now be running on `http://localhost:5000`

### 3️⃣ AI Service Setup

```bash
# Navigate to ai-service directory
cd ai-service

# Create virtual environment (recommended)
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env

# Start the AI service
python app.py
```

The AI service should now be running on `http://localhost:5001`

### 4️⃣ Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env file
# VITE_API_URL=http://localhost:5000
# VITE_WS_URL=http://localhost:5000

# Start the frontend development server
npm run dev
```

The frontend should now be running on `http://localhost:5173`

## 🎯 Testing the Application

### Demo Accounts

After running the seed script, you can use these accounts:

**Patient Account:**
- Email: `patient@healthlens.com`
- Password: `patient123`

**Doctor Account:**
- Email: `doctor@healthlens.com`
- Password: `doctor123`

### Testing Real-Time Monitoring

1. Log in as a patient
2. Click "Start Monitoring" button
3. Watch as simulated health data appears in real-time
4. The system will automatically detect anomalies and show alerts

## 🐛 Troubleshooting

### Backend won't start
- Check if MongoDB connection string is correct
- Ensure port 5000 is not in use
- Verify all environment variables are set

### AI Service errors
- Make sure Python virtual environment is activated
- Check if all dependencies are installed: `pip list`
- Ensure port 5001 is not in use

### Frontend issues
- Clear browser cache
- Check if backend and AI service are running
- Verify .env file has correct URLs
- Try deleting `node_modules` and running `npm install` again

### WebSocket connection fails
- Ensure backend server is running
- Check CORS settings in backend
- Verify firewall isn't blocking WebSocket connections

## 📱 Using the Application

### Patient Dashboard
1. **Start Monitoring**: Click the button to begin real-time health data simulation
2. **View Vitals**: See current heart rate, temperature, oxygen level, and blood pressure
3. **Check Trends**: View historical data in interactive charts
4. **Review Alerts**: Get notified when anomalies are detected
5. **Recommendations**: Receive AI-powered health recommendations

### Doctor Dashboard
1. **Overview**: See total patients, active alerts, and critical cases
2. **Patient List**: View all patients with their latest vitals
3. **Patient Details**: Click on any patient to see detailed health information
4. **Monitor Alerts**: Track and resolve patient alerts

## 🚀 Production Deployment

### Backend Deployment (Heroku/Railway/Render)
1. Set environment variables in your hosting platform
2. Ensure MongoDB Atlas allows connections from anywhere (0.0.0.0/0)
3. Update CORS_ORIGIN to your frontend URL

### AI Service Deployment
1. Can be deployed to same platform as backend
2. Update AI_SERVICE_URL in backend .env

### Frontend Deployment (Vercel/Netlify)
1. Build the project: `npm run build`
2. Deploy the `dist` folder
3. Set environment variables for API URLs

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Socket.io Documentation](https://socket.io/docs/)
- [Flask Documentation](https://flask.palletsprojects.com/)

## 💡 Tips

- Keep all three services (backend, AI, frontend) running simultaneously
- Use separate terminal windows for each service
- Check browser console for any errors
- Monitor backend logs for API requests
- The simulation updates every 5 seconds when active

## 🆘 Need Help?

If you encounter any issues:
1. Check the console logs in all three services
2. Verify all environment variables are set correctly
3. Ensure all dependencies are installed
4. Check if all ports are available (5000, 5001, 5173)

---

**Happy Coding! 🎉**
