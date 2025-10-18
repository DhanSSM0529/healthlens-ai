// Simulates realistic health data with occasional anomalies

class HealthDataSimulator {
  constructor() {
    this.baselineData = {
      heartRate: 75,
      temperature: 37.0,
      oxygenLevel: 98,
      systolic: 120,
      diastolic: 80,
      respiratoryRate: 16,
    };
  }

  // Generate random variation within normal range
  generateNormalData(userId) {
    const variation = Math.random() * 0.3 + 0.85; // 0.85 to 1.15 multiplier
    const anomalyChance = Math.random();

    let heartRate = this.baselineData.heartRate + (Math.random() - 0.5) * 20;
    let temperature = this.baselineData.temperature + (Math.random() - 0.5) * 1;
    let oxygenLevel = this.baselineData.oxygenLevel + (Math.random() - 0.5) * 4;
    let systolic = this.baselineData.systolic + (Math.random() - 0.5) * 20;
    let diastolic = this.baselineData.diastolic + (Math.random() - 0.5) * 15;
    let respiratoryRate = this.baselineData.respiratoryRate + (Math.random() - 0.5) * 4;

    // 10% chance of anomaly
    if (anomalyChance < 0.1) {
      const anomalyType = Math.floor(Math.random() * 4);
      switch (anomalyType) {
        case 0: // High heart rate
          heartRate = 110 + Math.random() * 30;
          break;
        case 1: // Fever
          temperature = 38.5 + Math.random() * 2;
          break;
        case 2: // Low oxygen
          oxygenLevel = 88 + Math.random() * 5;
          break;
        case 3: // High blood pressure
          systolic = 145 + Math.random() * 25;
          diastolic = 95 + Math.random() * 15;
          break;
      }
    }

    return {
      userId,
      vitals: {
        heartRate: Math.round(heartRate * 10) / 10,
        temperature: Math.round(temperature * 10) / 10,
        oxygenLevel: Math.round(oxygenLevel * 10) / 10,
        bloodPressure: {
          systolic: Math.round(systolic),
          diastolic: Math.round(diastolic),
        },
        respiratoryRate: Math.round(respiratoryRate),
      },
      timestamp: new Date(),
      deviceId: 'simulator',
    };
  }

  // Generate data with specific anomaly for testing
  generateAnomalyData(userId, anomalyType) {
    const data = this.generateNormalData(userId);

    switch (anomalyType) {
      case 'high_heart_rate':
        data.vitals.heartRate = 125 + Math.random() * 20;
        break;
      case 'low_heart_rate':
        data.vitals.heartRate = 45 + Math.random() * 10;
        break;
      case 'fever':
        data.vitals.temperature = 38.5 + Math.random() * 2;
        break;
      case 'hypothermia':
        data.vitals.temperature = 34 + Math.random() * 2;
        break;
      case 'low_oxygen':
        data.vitals.oxygenLevel = 85 + Math.random() * 8;
        break;
      case 'high_bp':
        data.vitals.bloodPressure.systolic = 150 + Math.random() * 30;
        data.vitals.bloodPressure.diastolic = 100 + Math.random() * 15;
        break;
      case 'low_bp':
        data.vitals.bloodPressure.systolic = 80 + Math.random() * 10;
        data.vitals.bloodPressure.diastolic = 50 + Math.random() * 10;
        break;
    }

    return data;
  }
}

export default HealthDataSimulator;
