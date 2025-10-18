import { io } from 'socket.io-client';

const WS_URL = import.meta.env.VITE_WS_URL || 'http://localhost:5000';

class SocketService {
  constructor() {
    this.socket = null;
    this.connected = false;
  }

  connect(userId) {
    if (this.socket?.connected) {
      return this.socket;
    }

    this.socket = io(WS_URL, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    this.socket.on('connect', () => {
      console.log('✅ WebSocket connected');
      this.connected = true;
      if (userId) {
        this.socket.emit('authenticate', userId);
      }
    });

    this.socket.on('disconnect', () => {
      console.log('❌ WebSocket disconnected');
      this.connected = false;
    });

    this.socket.on('connect_error', (error) => {
      console.error('WebSocket connection error:', error);
    });

    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.connected = false;
    }
  }

  startSimulation(userId) {
    if (this.socket) {
      this.socket.emit('start-simulation', { userId });
    }
  }

  stopSimulation() {
    if (this.socket) {
      this.socket.emit('stop-simulation');
    }
  }

  submitHealthData(userId, vitals) {
    if (this.socket) {
      this.socket.emit('submit-health-data', { userId, vitals });
    }
  }

  onHealthDataUpdate(callback) {
    if (this.socket) {
      this.socket.on('health-data-update', callback);
    }
  }

  onAnomalyAlert(callback) {
    if (this.socket) {
      this.socket.on('anomaly-alert', callback);
    }
  }

  offHealthDataUpdate() {
    if (this.socket) {
      this.socket.off('health-data-update');
    }
  }

  offAnomalyAlert() {
    if (this.socket) {
      this.socket.off('anomaly-alert');
    }
  }

  isConnected() {
    return this.connected && this.socket?.connected;
  }
}

const socketService = new SocketService();

export default socketService;
