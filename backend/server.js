import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';
import connectDB from './config/database.js';
import authRoutes from './routes/authRoutes.js';
import healthDataRoutes from './routes/healthDataRoutes.js';
import alertRoutes from './routes/alertRoutes.js';
import doctorRoutes from './routes/doctorRoutes.js';
import HealthDataSimulator from './utils/healthDataSimulator.js';
import HealthData from './models/HealthData.js';
import Alert from './models/Alert.js';
import axios from 'axios';

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();
const httpServer = createServer(app);

// Socket.io setup
const io = new Server(httpServer, {
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Make io accessible to routes
app.use((req, res, next) => {
  req.io = io;
  next();
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/health-data', healthDataRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/doctor', doctorRoutes);

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'HealthLens API is running' });
});

// Socket.io connection handling
const connectedUsers = new Map();
const simulator = new HealthDataSimulator();

io.on('connection', (socket) => {
  console.log(`✅ Client connected: ${socket.id}`);

  // User authentication and room joining
  socket.on('authenticate', (userId) => {
    socket.join(userId);
    connectedUsers.set(socket.id, userId);
    console.log(`User ${userId} authenticated and joined room`);
  });

  // Start health data simulation
  socket.on('start-simulation', async ({ userId }) => {
    console.log(`Starting simulation for user: ${userId}`);
    
    const intervalId = setInterval(async () => {
      try {
        // Generate simulated health data
        const healthData = simulator.generateNormalData(userId);
        
        // Save to database
        const savedData = await HealthData.create(healthData);

        // Check for anomalies using AI service
        try {
          const aiResponse = await axios.post(
            `${process.env.AI_SERVICE_URL}/api/detect-anomaly`,
            {
              vitals: healthData.vitals,
              userId: userId,
            },
            { timeout: 5000 }
          );

          if (aiResponse.data.anomaly_detected) {
            savedData.anomalyDetected = true;
            savedData.anomalyDetails = {
              type: aiResponse.data.anomaly_type,
              severity: aiResponse.data.severity,
              message: aiResponse.data.message,
              recommendations: aiResponse.data.recommendations,
            };
            await savedData.save();

            // Create alert
            const alert = await Alert.create({
              userId: userId,
              healthDataId: savedData._id,
              type: aiResponse.data.anomaly_type,
              severity: aiResponse.data.severity,
              message: aiResponse.data.message,
              recommendations: aiResponse.data.recommendations,
            });

            // Emit anomaly alert
            io.to(userId).emit('anomaly-alert', {
              healthData: savedData,
              anomaly: aiResponse.data,
              alert: alert,
            });
          }
        } catch (aiError) {
          console.error('AI Service Error:', aiError.message);
          // Continue without AI detection if service is unavailable
        }

        // Emit real-time health data
        io.to(userId).emit('health-data-update', savedData);
      } catch (error) {
        console.error('Simulation error:', error.message);
      }
    }, 5000); // Update every 5 seconds

    // Store interval ID for cleanup
    socket.data.simulationInterval = intervalId;
  });

  // Stop health data simulation
  socket.on('stop-simulation', () => {
    if (socket.data.simulationInterval) {
      clearInterval(socket.data.simulationInterval);
      socket.data.simulationInterval = null;
      console.log('Simulation stopped');
    }
  });

  // Manual health data submission
  socket.on('submit-health-data', async ({ userId, vitals }) => {
    try {
      const healthData = await HealthData.create({
        userId,
        vitals,
        timestamp: new Date(),
      });

      // Check for anomalies
      try {
        const aiResponse = await axios.post(
          `${process.env.AI_SERVICE_URL}/api/detect-anomaly`,
          { vitals, userId },
          { timeout: 5000 }
        );

        if (aiResponse.data.anomaly_detected) {
          healthData.anomalyDetected = true;
          healthData.anomalyDetails = {
            type: aiResponse.data.anomaly_type,
            severity: aiResponse.data.severity,
            message: aiResponse.data.message,
            recommendations: aiResponse.data.recommendations,
          };
          await healthData.save();

          const alert = await Alert.create({
            userId: userId,
            healthDataId: healthData._id,
            type: aiResponse.data.anomaly_type,
            severity: aiResponse.data.severity,
            message: aiResponse.data.message,
            recommendations: aiResponse.data.recommendations,
          });

          io.to(userId).emit('anomaly-alert', {
            healthData,
            anomaly: aiResponse.data,
            alert,
          });
        }
      } catch (aiError) {
        console.error('AI Service Error:', aiError.message);
      }

      io.to(userId).emit('health-data-update', healthData);
      socket.emit('data-submitted', { success: true, data: healthData });
    } catch (error) {
      socket.emit('data-submitted', { success: false, error: error.message });
    }
  });

  // Disconnect handling
  socket.on('disconnect', () => {
    if (socket.data.simulationInterval) {
      clearInterval(socket.data.simulationInterval);
    }
    const userId = connectedUsers.get(socket.id);
    connectedUsers.delete(socket.id);
    console.log(`❌ Client disconnected: ${socket.id} (User: ${userId})`);
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!', error: err.message });
});

const PORT = process.env.PORT || 5000;

httpServer.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════════════════════╗
  ║                                                       ║
  ║   🏥 HealthLens AI Backend Server                    ║
  ║                                                       ║
  ║   Server running on port ${PORT}                       ║
  ║   Environment: ${process.env.NODE_ENV || 'development'}                      ║
  ║   WebSocket: Enabled                                  ║
  ║                                                       ║
  ╚═══════════════════════════════════════════════════════╝
  `);
});

export default app;
