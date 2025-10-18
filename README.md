# 🏥 HealthLens AI - Real-Time Anomaly Detection & Wellness Recommendation System

A comprehensive healthcare monitoring platform built with the MERN stack, featuring real-time vital signs visualization, AI-powered anomaly detection, and personalized wellness recommendations.

## 🚀 Features

- **Real-time Health Monitoring**: Live visualization of vital signs (heart rate, temperature, oxygen level, blood pressure)
- **AI Anomaly Detection**: Intelligent detection of abnormal health patterns using machine learning
- **Role-Based Dashboards**: Separate interfaces for Patients and Doctors
- **WebSocket Integration**: Real-time data streaming using Socket.io
- **Personalized Recommendations**: AI-driven wellness tips, diet suggestions, and rest reminders
- **Health Analytics**: Dynamic charts and trend analysis using Recharts
- **Alert System**: Real-time notifications for detected anomalies
- **Simulated IoT Data**: Built-in health data simulator for testing without physical devices

## 🛠️ Tech Stack

### Frontend
- **React 18** with Vite
- **TailwindCSS** for styling
- **Recharts** for data visualization
- **Socket.io-client** for real-time updates
- **React Router** for navigation
- **Axios** for API calls
- **Lucide React** for icons

### Backend (Node.js)
- **Express.js** for REST API
- **MongoDB** with Mongoose ODM
- **Socket.io** for WebSocket connections
- **JWT** for authentication
- **bcryptjs** for password hashing

### AI Module (Python)
- **Flask** for API server
- **NumPy** for numerical computations
- **scikit-learn** for anomaly detection algorithms
- **Flask-CORS** for cross-origin requests

## 📁 Project Structure

```
healthlens-ai/
├── backend/                 # Node.js Express server
│   ├── config/             # Database and environment config
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API routes
│   ├── middleware/         # Authentication middleware
│   ├── controllers/        # Business logic
│   ├── utils/              # Helper functions
│   └── server.js           # Main server file
├── ai-service/             # Python Flask AI service
│   ├── models/             # ML models
│   ├── utils/              # Helper functions
│   └── app.py              # Flask server
├── frontend/               # React application
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── context/        # React context
│   │   ├── services/       # API services
│   │   └── utils/          # Helper functions
│   └── public/
└── README.md
```

## 🔧 Installation & Setup

### Quick Install (Windows)
```bash
# Run the installation script
install.bat

# After setup, start all services
start.bat
```

### Manual Installation

#### Prerequisites
- Node.js (v16 or higher)
- Python (v3.8 or higher)
- MongoDB Atlas account (or local MongoDB)
- npm or yarn

#### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and other settings
npm run seed    # Create demo users
npm run dev     # Start backend server
```

#### 2. AI Service Setup
```bash
cd ai-service
pip install -r requirements.txt
cp .env.example .env
python app.py   # Start AI service
```

#### 3. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
# Edit .env with API URLs
npm run dev     # Start frontend
```

**📖 For detailed instructions, see [QUICK_START.md](./QUICK_START.md) or [SETUP_GUIDE.md](./SETUP_GUIDE.md)**

## 🎯 Usage

### Default Credentials

**Patient Account:**
- Email: patient@healthlens.com
- Password: patient123

**Doctor Account:**
- Email: doctor@healthlens.com
- Password: doctor123

### Running the Application

1. Start MongoDB (if using local instance)
2. Start the AI Service: `cd ai-service && python app.py`
3. Start the Backend: `cd backend && npm run dev`
4. Start the Frontend: `cd frontend && npm run dev`
5. Access the application at `http://localhost:5173`

## 📊 Features Overview

### Patient Dashboard
- Real-time vital signs monitoring
- Personal health history and trends
- Anomaly alerts and notifications
- Wellness recommendations
- Health report generation

### Doctor Dashboard
- Multi-patient monitoring
- Patient list with health status
- Detailed patient analytics
- Anomaly detection overview
- Patient health reports

## 🤖 AI Anomaly Detection

The system uses multiple algorithms to detect anomalies:
- **Isolation Forest**: For detecting outliers in vital signs
- **Statistical Analysis**: Z-score based detection
- **Rule-Based System**: Medical threshold validation

### Detected Anomalies:
- Abnormal heart rate (< 60 or > 100 bpm)
- High/Low blood pressure
- Fever detection (> 38°C)
- Low oxygen saturation (< 95%)

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Protected API routes
- Role-based access control
- CORS configuration

## 📈 Future Enhancements

- [ ] Integration with real IoT wearable devices
- [ ] Advanced ML models (LSTM for time-series prediction)
- [ ] Telemedicine video consultation
- [ ] Mobile app (React Native)
- [ ] Prescription management
- [ ] Appointment scheduling
- [ ] Multi-language support

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Built with ❤️ for healthcare innovation

## 📞 Support

For issues and questions, please open an issue on GitHub.

---

**Note**: This project uses simulated health data for demonstration purposes. For production use with real medical devices, ensure compliance with healthcare regulations (HIPAA, GDPR, etc.).
