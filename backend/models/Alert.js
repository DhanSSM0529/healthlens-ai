import mongoose from 'mongoose';

const alertSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    healthDataId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'HealthData',
      required: true,
    },
    type: {
      type: String,
      enum: ['heart_rate', 'temperature', 'oxygen', 'blood_pressure', 'multiple'],
      required: true,
    },
    severity: {
      type: String,
      enum: ['low', 'medium', 'high', 'critical'],
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    recommendations: [String],
    isRead: {
      type: Boolean,
      default: false,
    },
    isResolved: {
      type: Boolean,
      default: false,
    },
    resolvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    resolvedAt: {
      type: Date,
    },
    notes: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient querying
alertSchema.index({ userId: 1, createdAt: -1 });
alertSchema.index({ isRead: 1, isResolved: 1 });

const Alert = mongoose.model('Alert', alertSchema);

export default Alert;
