import HealthData from '../models/HealthData.js';
import Alert from '../models/Alert.js';
import axios from 'axios';

// @desc    Get health data for a user
// @route   GET /api/health-data
// @access  Private
export const getHealthData = async (req, res) => {
  try {
    const { limit = 50, startDate, endDate } = req.query;
    
    const query = { userId: req.user._id };
    
    if (startDate || endDate) {
      query.timestamp = {};
      if (startDate) query.timestamp.$gte = new Date(startDate);
      if (endDate) query.timestamp.$lte = new Date(endDate);
    }

    const healthData = await HealthData.find(query)
      .sort({ timestamp: -1 })
      .limit(parseInt(limit));

    res.json(healthData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get latest health data
// @route   GET /api/health-data/latest
// @access  Private
export const getLatestHealthData = async (req, res) => {
  try {
    const healthData = await HealthData.findOne({ userId: req.user._id })
      .sort({ timestamp: -1 });

    if (!healthData) {
      return res.status(404).json({ message: 'No health data found' });
    }

    res.json(healthData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create health data entry
// @route   POST /api/health-data
// @access  Private
export const createHealthData = async (req, res) => {
  try {
    const { vitals } = req.body;

    // Create health data entry
    const healthData = await HealthData.create({
      userId: req.user._id,
      vitals,
      timestamp: new Date(),
    });

    // Check for anomalies using AI service
    try {
      const aiResponse = await axios.post(
        `${process.env.AI_SERVICE_URL}/api/detect-anomaly`,
        {
          vitals,
          userId: req.user._id.toString(),
        }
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

        // Create alert
        await Alert.create({
          userId: req.user._id,
          healthDataId: healthData._id,
          type: aiResponse.data.anomaly_type,
          severity: aiResponse.data.severity,
          message: aiResponse.data.message,
          recommendations: aiResponse.data.recommendations,
        });

        // Emit socket event for real-time alert
        if (req.io) {
          req.io.to(req.user._id.toString()).emit('anomaly-alert', {
            healthData,
            anomaly: aiResponse.data,
          });
        }
      }
    } catch (aiError) {
      console.error('AI Service Error:', aiError.message);
      // Continue without AI detection if service is unavailable
    }

    res.status(201).json(healthData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get health statistics
// @route   GET /api/health-data/stats
// @access  Private
export const getHealthStats = async (req, res) => {
  try {
    const { days = 7 } = req.query;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));

    const healthData = await HealthData.find({
      userId: req.user._id,
      timestamp: { $gte: startDate },
    }).sort({ timestamp: 1 });

    // Calculate averages
    const stats = {
      avgHeartRate: 0,
      avgTemperature: 0,
      avgOxygenLevel: 0,
      avgSystolic: 0,
      avgDiastolic: 0,
      totalReadings: healthData.length,
      anomalyCount: 0,
      dataPoints: healthData,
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

    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete health data entry
// @route   DELETE /api/health-data/:id
// @access  Private
export const deleteHealthData = async (req, res) => {
  try {
    const healthData = await HealthData.findById(req.params.id);

    if (!healthData) {
      return res.status(404).json({ message: 'Health data not found' });
    }

    // Check if user owns this data or is a doctor
    if (
      healthData.userId.toString() !== req.user._id.toString() &&
      req.user.role !== 'doctor'
    ) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await healthData.deleteOne();
    res.json({ message: 'Health data removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
