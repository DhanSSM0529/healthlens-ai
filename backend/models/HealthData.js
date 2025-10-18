import mongoose from 'mongoose';

const healthDataSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    vitals: {
      heartRate: {
        type: Number,
        required: true,
        min: 0,
        max: 300,
      },
      temperature: {
        type: Number,
        required: true,
        min: 30,
        max: 45,
      },
      oxygenLevel: {
        type: Number,
        required: true,
        min: 0,
        max: 100,
      },
      bloodPressure: {
        systolic: {
          type: Number,
          required: true,
          min: 0,
          max: 300,
        },
        diastolic: {
          type: Number,
          required: true,
          min: 0,
          max: 200,
        },
      },
      respiratoryRate: {
        type: Number,
        min: 0,
        max: 100,
      },
    },
    anomalyDetected: {
      type: Boolean,
      default: false,
    },
    anomalyDetails: {
      type: {
        type: String,
        enum: ['heart_rate', 'temperature', 'oxygen', 'blood_pressure', 'multiple'],
      },
      severity: {
        type: String,
        enum: ['low', 'medium', 'high', 'critical'],
      },
      message: String,
      recommendations: [String],
    },
    timestamp: {
      type: Date,
      default: Date.now,
      index: true,
    },
    deviceId: {
      type: String,
      default: 'simulator',
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient querying
healthDataSchema.index({ userId: 1, timestamp: -1 });

const HealthData = mongoose.model('HealthData', healthDataSchema);

export default HealthData;
