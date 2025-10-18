import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import VitalCard from '../components/VitalCard';
import AlertCard from '../components/AlertCard';
import { Heart, Thermometer, Wind, Activity, Play, Square, TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import socketService from '../services/socket';
import { healthDataAPI, alertsAPI } from '../services/api';
import toast from 'react-hot-toast';

const PatientDashboard = () => {
  const { user } = useAuth();
  const [currentVitals, setCurrentVitals] = useState(null);
  const [historicalData, setHistoricalData] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [unreadAlerts, setUnreadAlerts] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInitialData();
    setupWebSocket();

    return () => {
      if (isSimulating) {
        socketService.stopSimulation();
      }
      socketService.offHealthDataUpdate();
      socketService.offAnomalyAlert();
    };
  }, []);

  const fetchInitialData = async () => {
    try {
      // Fetch latest health data
      const healthResponse = await healthDataAPI.getHealthData({ limit: 20 });
      setHistoricalData(healthResponse.data.reverse());
      
      if (healthResponse.data.length > 0) {
        setCurrentVitals(healthResponse.data[healthResponse.data.length - 1]);
      }

      // Fetch alerts
      const alertsResponse = await alertsAPI.getAlerts({ limit: 10 });
      setAlerts(alertsResponse.data.alerts);
      setUnreadAlerts(alertsResponse.data.unreadCount);

      // Fetch stats
      const statsResponse = await healthDataAPI.getStats(7);
      setStats(statsResponse.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const setupWebSocket = () => {
    socketService.connect(user._id);

    socketService.onHealthDataUpdate((data) => {
      setCurrentVitals(data);
      setHistoricalData((prev) => {
        const newData = [...prev, data];
        return newData.slice(-20); // Keep last 20 readings
      });
    });

    socketService.onAnomalyAlert((data) => {
      toast.error(`⚠️ Anomaly Detected: ${data.anomaly.message}`, {
        duration: 6000,
      });
      setAlerts((prev) => [data.alert, ...prev]);
      setUnreadAlerts((prev) => prev + 1);
    });
  };

  const toggleSimulation = () => {
    if (isSimulating) {
      socketService.stopSimulation();
      toast.success('Simulation stopped');
    } else {
      socketService.startSimulation(user._id);
      toast.success('Simulation started - Monitoring vitals every 5 seconds');
    }
    setIsSimulating(!isSimulating);
  };

  const handleMarkAsRead = async (alertId) => {
    try {
      await alertsAPI.markAsRead(alertId);
      setAlerts((prev) =>
        prev.map((alert) =>
          alert._id === alertId ? { ...alert, isRead: true } : alert
        )
      );
      setUnreadAlerts((prev) => Math.max(0, prev - 1));
      toast.success('Alert marked as read');
    } catch (error) {
      toast.error('Failed to mark alert as read');
    }
  };

  const handleDeleteAlert = async (alertId) => {
    try {
      await alertsAPI.delete(alertId);
      setAlerts((prev) => prev.filter((alert) => alert._id !== alertId));
      toast.success('Alert deleted');
    } catch (error) {
      toast.error('Failed to delete alert');
    }
  };

  const getVitalStatus = (vital, value) => {
    const ranges = {
      heartRate: { min: 60, max: 100, warning: { min: 50, max: 110 } },
      temperature: { min: 36.1, max: 37.2, warning: { min: 35.5, max: 38 } },
      oxygenLevel: { min: 95, max: 100, warning: { min: 90, max: 100 } },
      systolic: { min: 90, max: 120, warning: { min: 80, max: 140 } },
    };

    const range = ranges[vital];
    if (!range) return 'normal';

    if (value < range.warning.min || value > range.warning.max) return 'danger';
    if (value < range.min || value > range.max) return 'warning';
    return 'normal';
  };

  const formatChartData = () => {
    return historicalData.map((data, index) => ({
      name: `${index + 1}`,
      heartRate: data.vitals.heartRate,
      temperature: data.vitals.temperature,
      oxygen: data.vitals.oxygenLevel,
      systolic: data.vitals.bloodPressure.systolic,
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar unreadAlerts={unreadAlerts} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Patient Dashboard</h1>
            <p className="text-gray-600 mt-1">Welcome back, {user?.name}!</p>
          </div>

          <button
            onClick={toggleSimulation}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-colors ${
              isSimulating
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-green-600 hover:bg-green-700 text-white'
            }`}
          >
            {isSimulating ? (
              <>
                <Square className="h-5 w-5" />
                <span>Stop Monitoring</span>
              </>
            ) : (
              <>
                <Play className="h-5 w-5" />
                <span>Start Monitoring</span>
              </>
            )}
          </button>
        </div>

        {/* Real-time Status */}
        {isSimulating && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex items-center">
            <div className="animate-pulse-slow h-3 w-3 bg-green-600 rounded-full mr-3"></div>
            <span className="text-green-800 font-medium">
              🔴 Live Monitoring Active - Updating every 5 seconds
            </span>
          </div>
        )}

        {/* Current Vitals */}
        {currentVitals && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Current Vital Signs</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <VitalCard
                icon={Heart}
                title="Heart Rate"
                value={currentVitals.vitals.heartRate}
                unit="bpm"
                status={getVitalStatus('heartRate', currentVitals.vitals.heartRate)}
                color="red"
              />
              <VitalCard
                icon={Thermometer}
                title="Temperature"
                value={currentVitals.vitals.temperature}
                unit="°C"
                status={getVitalStatus('temperature', currentVitals.vitals.temperature)}
                color="orange"
              />
              <VitalCard
                icon={Wind}
                title="Oxygen Level"
                value={currentVitals.vitals.oxygenLevel}
                unit="%"
                status={getVitalStatus('oxygenLevel', currentVitals.vitals.oxygenLevel)}
                color="blue"
              />
              <VitalCard
                icon={Activity}
                title="Blood Pressure"
                value={`${currentVitals.vitals.bloodPressure.systolic}/${currentVitals.vitals.bloodPressure.diastolic}`}
                unit="mmHg"
                status={getVitalStatus('systolic', currentVitals.vitals.bloodPressure.systolic)}
                color="purple"
              />
            </div>
          </div>
        )}

        {/* Statistics */}
        {stats && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">7-Day Statistics</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="card bg-gradient-to-br from-blue-50 to-blue-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 font-medium">Avg Heart Rate</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.avgHeartRate} bpm</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-blue-600" />
                </div>
              </div>
              <div className="card bg-gradient-to-br from-green-50 to-green-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 font-medium">Avg Temperature</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.avgTemperature} °C</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-green-600" />
                </div>
              </div>
              <div className="card bg-gradient-to-br from-purple-50 to-purple-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 font-medium">Total Readings</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.totalReadings}</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-purple-600" />
                </div>
              </div>
              <div className="card bg-gradient-to-br from-red-50 to-red-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 font-medium">Anomalies</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.anomalyCount}</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-red-600" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Charts */}
        {historicalData.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Health Trends</h2>
            <div className="card">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={formatChartData()}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="heartRate" stroke="#ef4444" name="Heart Rate" />
                  <Line type="monotone" dataKey="oxygen" stroke="#3b82f6" name="Oxygen %" />
                  <Line type="monotone" dataKey="systolic" stroke="#8b5cf6" name="Systolic BP" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Alerts */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Alerts</h2>
          {alerts.length === 0 ? (
            <div className="card text-center py-12">
              <p className="text-gray-500">No alerts yet. Your vitals are looking good! 🎉</p>
            </div>
          ) : (
            <div className="space-y-4">
              {alerts.map((alert) => (
                <AlertCard
                  key={alert._id}
                  alert={alert}
                  onMarkAsRead={handleMarkAsRead}
                  onDelete={handleDeleteAlert}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
