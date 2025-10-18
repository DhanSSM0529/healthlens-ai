import User from '../models/User.js';
import HealthData from '../models/HealthData.js';
import Alert from '../models/Alert.js';

// @desc    Get all patients
// @route   GET /api/doctor/patients
// @access  Private (Doctor)
export const getPatients = async (req, res) => {
  try {
    const patients = await User.find({ role: 'patient' })
      .select('-password')
      .sort({ createdAt: -1 });

    // Get latest health data for each patient
    const patientsWithHealth = await Promise.all(
      patients.map(async (patient) => {
        const latestHealth = await HealthData.findOne({ userId: patient._id })
          .sort({ timestamp: -1 });
        
        const unreadAlerts = await Alert.countDocuments({
          userId: patient._id,
          isResolved: false,
        });

        return {
          ...patient.toObject(),
          latestHealth,
          unreadAlerts,
        };
      })
    );

    res.json(patientsWithHealth);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get patient details
// @route   GET /api/doctor/patients/:id
// @access  Private (Doctor)
export const getPatientDetails = async (req, res) => {
  try {
    const patient = await User.findById(req.params.id).select('-password');

    if (!patient || patient.role !== 'patient') {
      return res.status(404).json({ message: 'Patient not found' });
    }

    // Get recent health data
    const healthData = await HealthData.find({ userId: patient._id })
      .sort({ timestamp: -1 })
      .limit(50);

    // Get alerts
    const alerts = await Alert.find({ userId: patient._id })
      .sort({ createdAt: -1 })
      .limit(20);

    // Calculate statistics
    const stats = await getPatientStats(patient._id);

    res.json({
      patient,
      healthData,
      alerts,
      stats,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get patient health statistics
// @route   GET /api/doctor/patients/:id/stats
// @access  Private (Doctor)
export const getPatientStats = async (patientId, days = 7) => {
  try {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const healthData = await HealthData.find({
      userId: patientId,
      timestamp: { $gte: startDate },
    });

    const stats = {
      totalReadings: healthData.length,
      anomalyCount: 0,
      avgHeartRate: 0,
      avgTemperature: 0,
      avgOxygenLevel: 0,
      avgSystolic: 0,
      avgDiastolic: 0,
    };

    if (healthData.length > 0) {
      healthData.forEach((data) => {
        stats.avgHeartRate += data.vitals.heartRate;
        stats.avgTemperature += data.vitals.temperature;
        stats.avgOxygenLevel += data.vitals.oxygenLevel;
        stats.avgSystolic += data.vitals.bloodPressure.systolic;
        stats.avgDiastolic += data.vitals.bloodPressure.diastolic;
        if (data.anomalyDetected) stats.anomalyCount++;
      });

      stats.avgHeartRate = (stats.avgHeartRate / healthData.length).toFixed(1);
      stats.avgTemperature = (stats.avgTemperature / healthData.length).toFixed(1);
      stats.avgOxygenLevel = (stats.avgOxygenLevel / healthData.length).toFixed(1);
      stats.avgSystolic = Math.round(stats.avgSystolic / healthData.length);
      stats.avgDiastolic = Math.round(stats.avgDiastolic / healthData.length);
    }

    return stats;
  } catch (error) {
    throw error;
  }
};

// @desc    Get all unresolved alerts
// @route   GET /api/doctor/alerts
// @access  Private (Doctor)
export const getAllAlerts = async (req, res) => {
  try {
    const alerts = await Alert.find({ isResolved: false })
      .populate('userId', 'name email phone')
      .populate('healthDataId')
      .sort({ createdAt: -1 })
      .limit(50);

    res.json(alerts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Assign doctor to patient
// @route   PUT /api/doctor/patients/:id/assign
// @access  Private (Doctor)
export const assignDoctorToPatient = async (req, res) => {
  try {
    const patient = await User.findById(req.params.id);

    if (!patient || patient.role !== 'patient') {
      return res.status(404).json({ message: 'Patient not found' });
    }

    patient.assignedDoctor = req.user._id;
    await patient.save();

    res.json({ message: 'Doctor assigned successfully', patient });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get dashboard statistics
// @route   GET /api/doctor/dashboard
// @access  Private (Doctor)
export const getDoctorDashboard = async (req, res) => {
  try {
    const totalPatients = await User.countDocuments({ role: 'patient' });
    const activeAlerts = await Alert.countDocuments({ isResolved: false });
    const criticalAlerts = await Alert.countDocuments({
      isResolved: false,
      severity: 'critical',
    });

    // Get patients with recent anomalies
    const recentAnomalies = await HealthData.find({
      anomalyDetected: true,
      timestamp: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
    })
      .populate('userId', 'name email')
      .sort({ timestamp: -1 })
      .limit(10);

    res.json({
      totalPatients,
      activeAlerts,
      criticalAlerts,
      recentAnomalies,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
