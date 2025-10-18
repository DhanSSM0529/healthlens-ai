import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { Users, AlertTriangle, Activity, Heart, Wind } from 'lucide-react';
import { doctorAPI } from '../services/api';
import toast from 'react-hot-toast';
import { formatDistanceToNow } from '../utils/dateUtils';

const DoctorDashboard = () => {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [patientDetails, setPatientDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('overview');

  useEffect(() => {
    fetchDashboardData();
    fetchPatients();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await doctorAPI.getDashboard();
      setDashboardData(response.data);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
      toast.error('Failed to load dashboard data');
    }
  };

  const fetchPatients = async () => {
    try {
      const response = await doctorAPI.getPatients();
      setPatients(response.data);
    } catch (error) {
      console.error('Error fetching patients:', error);
      toast.error('Failed to load patients');
    } finally {
      setLoading(false);
    }
  };

  const fetchPatientDetails = async (patientId) => {
    try {
      setLoading(true);
      const response = await doctorAPI.getPatientDetails(patientId);
      setPatientDetails(response.data);
      setSelectedPatient(patientId);
      setView('patient-detail');
    } catch (error) {
      console.error('Error fetching patient details:', error);
      toast.error('Failed to load patient details');
    } finally {
      setLoading(false);
    }
  };

  const getHealthStatus = (latestHealth) => {
    if (!latestHealth) return 'unknown';
    if (latestHealth.anomalyDetected) return 'critical';
    return 'normal';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'critical':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'normal':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  if (loading && !dashboardData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Doctor Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome, Dr. {user?.name}</p>
        </div>

        {view === 'overview' ? (
          <>
            {dashboardData && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="card bg-gradient-to-br from-blue-50 to-blue-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 font-medium">Total Patients</p>
                      <p className="text-3xl font-bold text-gray-900">{dashboardData.totalPatients}</p>
                    </div>
                    <Users className="h-12 w-12 text-blue-600" />
                  </div>
                </div>

                <div className="card bg-gradient-to-br from-yellow-50 to-yellow-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 font-medium">Active Alerts</p>
                      <p className="text-3xl font-bold text-gray-900">{dashboardData.activeAlerts}</p>
                    </div>
                    <AlertTriangle className="h-12 w-12 text-yellow-600" />
                  </div>
                </div>

                <div className="card bg-gradient-to-br from-red-50 to-red-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 font-medium">Critical Alerts</p>
                      <p className="text-3xl font-bold text-gray-900">{dashboardData.criticalAlerts}</p>
                    </div>
                    <Activity className="h-12 w-12 text-red-600" />
                  </div>
                </div>
              </div>
            )}

            {dashboardData?.recentAnomalies && dashboardData.recentAnomalies.length > 0 && (
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Anomalies (24h)</h2>
                <div className="card">
                  <div className="space-y-4">
                    {dashboardData.recentAnomalies.map((anomaly) => (
                      <div
                        key={anomaly._id}
                        className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200"
                      >
                        <div className="flex items-center space-x-4">
                          <AlertTriangle className="h-6 w-6 text-red-600" />
                          <div>
                            <p className="font-medium text-gray-900">
                              {anomaly.userId?.name || 'Unknown Patient'}
                            </p>
                            <p className="text-sm text-gray-600">
                              {anomaly.anomalyDetails?.message || 'Anomaly detected'}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              {formatDistanceToNow(anomaly.timestamp)} ago
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => fetchPatientDetails(anomaly.userId._id)}
                          className="btn-primary text-sm"
                        >
                          View Details
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">All Patients</h2>
              <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contact</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Latest Vitals</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Alerts</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {patients.map((patient) => (
                        <tr key={patient._id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div>
                              <p className="font-medium text-gray-900">{patient.name}</p>
                              <p className="text-sm text-gray-500">
                                {patient.age ? `${patient.age} years` : 'Age N/A'} • {patient.gender || 'N/A'}
                              </p>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <p className="text-sm text-gray-900">{patient.email}</p>
                            <p className="text-sm text-gray-500">{patient.phone || 'No phone'}</p>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {patient.latestHealth ? (
                              <div className="text-sm">
                                <div className="flex items-center space-x-2">
                                  <Heart className="h-4 w-4 text-red-500" />
                                  <span>{patient.latestHealth.vitals.heartRate} bpm</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Wind className="h-4 w-4 text-blue-500" />
                                  <span>{patient.latestHealth.vitals.oxygenLevel}%</span>
                                </div>
                              </div>
                            ) : (
                              <span className="text-sm text-gray-500">No data</span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(getHealthStatus(patient.latestHealth))}`}>
                              {getHealthStatus(patient.latestHealth).toUpperCase()}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {patient.unreadAlerts > 0 ? (
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                {patient.unreadAlerts} unresolved
                              </span>
                            ) : (
                              <span className="text-sm text-gray-500">None</span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <button
                              onClick={() => fetchPatientDetails(patient._id)}
                              className="text-primary-600 hover:text-primary-700 font-medium text-sm"
                            >
                              View Details
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div>
            <button
              onClick={() => setView('overview')}
              className="mb-6 text-primary-600 hover:text-primary-700 font-medium"
            >
              ← Back to Overview
            </button>

            {patientDetails && (
              <div className="space-y-6">
                <div className="card">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">{patientDetails.patient.name}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-medium">{patientDetails.patient.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Age</p>
                      <p className="font-medium">{patientDetails.patient.age || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Gender</p>
                      <p className="font-medium capitalize">{patientDetails.patient.gender || 'N/A'}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="card bg-blue-50">
                    <p className="text-sm text-gray-600">Avg Heart Rate</p>
                    <p className="text-2xl font-bold text-gray-900">{patientDetails.stats.avgHeartRate} bpm</p>
                  </div>
                  <div className="card bg-green-50">
                    <p className="text-sm text-gray-600">Avg Temperature</p>
                    <p className="text-2xl font-bold text-gray-900">{patientDetails.stats.avgTemperature} °C</p>
                  </div>
                  <div className="card bg-purple-50">
                    <p className="text-sm text-gray-600">Total Readings</p>
                    <p className="text-2xl font-bold text-gray-900">{patientDetails.stats.totalReadings}</p>
                  </div>
                  <div className="card bg-red-50">
                    <p className="text-sm text-gray-600">Anomalies</p>
                    <p className="text-2xl font-bold text-gray-900">{patientDetails.stats.anomalyCount}</p>
                  </div>
                </div>

                <div className="card">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Alerts</h3>
                  {patientDetails.alerts.length === 0 ? (
                    <p className="text-gray-500">No alerts for this patient</p>
                  ) : (
                    <div className="space-y-3">
                      {patientDetails.alerts.slice(0, 5).map((alert) => (
                        <div key={alert._id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="font-medium text-gray-900">{alert.message}</p>
                              <p className="text-sm text-gray-500 mt-1">{formatDistanceToNow(alert.createdAt)} ago</p>
                            </div>
                            <span className={`px-2 py-1 text-xs rounded ${alert.severity === 'critical' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>
                              {alert.severity}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorDashboard;
