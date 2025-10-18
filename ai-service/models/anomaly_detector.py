import numpy as np
from sklearn.ensemble import IsolationForest
from sklearn.preprocessing import StandardScaler

class AnomalyDetector:
    def __init__(self):
        # Normal ranges for vital signs
        self.normal_ranges = {
            'heartRate': (60, 100),
            'temperature': (36.1, 37.2),
            'oxygenLevel': (95, 100),
            'systolic': (90, 120),
            'diastolic': (60, 80),
            'respiratoryRate': (12, 20)
        }
        
        # Critical thresholds
        self.critical_thresholds = {
            'heartRate': (40, 150),
            'temperature': (35, 39.5),
            'oxygenLevel': (85, 100),
            'systolic': (70, 180),
            'diastolic': (40, 120),
            'respiratoryRate': (8, 30)
        }

    def detect(self, vitals):
        """
        Detect anomalies in vital signs using rule-based and statistical methods
        """
        anomalies = []
        severity_scores = []
        
        # Extract vitals
        heart_rate = vitals.get('heartRate', 0)
        temperature = vitals.get('temperature', 0)
        oxygen_level = vitals.get('oxygenLevel', 0)
        systolic = vitals.get('bloodPressure', {}).get('systolic', 0)
        diastolic = vitals.get('bloodPressure', {}).get('diastolic', 0)
        respiratory_rate = vitals.get('respiratoryRate', 16)

        # Check heart rate
        hr_anomaly = self._check_vital('heartRate', heart_rate)
        if hr_anomaly:
            anomalies.append(hr_anomaly)
            severity_scores.append(hr_anomaly['severity_score'])

        # Check temperature
        temp_anomaly = self._check_vital('temperature', temperature)
        if temp_anomaly:
            anomalies.append(temp_anomaly)
            severity_scores.append(temp_anomaly['severity_score'])

        # Check oxygen level
        o2_anomaly = self._check_vital('oxygenLevel', oxygen_level)
        if o2_anomaly:
            anomalies.append(o2_anomaly)
            severity_scores.append(o2_anomaly['severity_score'])

        # Check blood pressure
        bp_anomaly = self._check_blood_pressure(systolic, diastolic)
        if bp_anomaly:
            anomalies.append(bp_anomaly)
            severity_scores.append(bp_anomaly['severity_score'])

        # Check respiratory rate
        rr_anomaly = self._check_vital('respiratoryRate', respiratory_rate)
        if rr_anomaly:
            anomalies.append(rr_anomaly)
            severity_scores.append(rr_anomaly['severity_score'])

        # Determine overall result
        if not anomalies:
            return {
                'anomaly_detected': False,
                'message': 'All vital signs are within normal range',
                'vitals_status': 'normal'
            }

        # Get most severe anomaly
        max_severity_idx = severity_scores.index(max(severity_scores))
        primary_anomaly = anomalies[max_severity_idx]

        # Determine anomaly type
        if len(anomalies) > 1:
            anomaly_type = 'multiple'
        else:
            anomaly_type = primary_anomaly['type']

        # Determine severity level
        max_score = max(severity_scores)
        if max_score >= 4:
            severity = 'critical'
        elif max_score >= 3:
            severity = 'high'
        elif max_score >= 2:
            severity = 'medium'
        else:
            severity = 'low'

        return {
            'anomaly_detected': True,
            'anomaly_type': anomaly_type,
            'severity': severity,
            'message': self._generate_message(anomalies),
            'anomalies': anomalies,
            'recommendations': []  # Will be filled by recommendation engine
        }

    def _check_vital(self, vital_name, value):
        """Check if a vital sign is outside normal range"""
        normal_min, normal_max = self.normal_ranges[vital_name]
        critical_min, critical_max = self.critical_thresholds[vital_name]

        if value < critical_min or value > critical_max:
            severity_score = 4
            status = 'critical'
        elif value < normal_min or value > normal_max:
            # Calculate how far from normal
            if value < normal_min:
                deviation = (normal_min - value) / normal_min
            else:
                deviation = (value - normal_max) / normal_max
            
            if deviation > 0.3:
                severity_score = 3
                status = 'high'
            elif deviation > 0.15:
                severity_score = 2
                status = 'medium'
            else:
                severity_score = 1
                status = 'low'
        else:
            return None

        return {
            'type': vital_name.replace('Rate', '_rate').replace('Level', '_level').lower(),
            'value': value,
            'normal_range': f"{normal_min}-{normal_max}",
            'severity_score': severity_score,
            'status': status
        }

    def _check_blood_pressure(self, systolic, diastolic):
        """Check blood pressure levels"""
        sys_normal = self.normal_ranges['systolic']
        dia_normal = self.normal_ranges['diastolic']
        sys_critical = self.critical_thresholds['systolic']
        dia_critical = self.critical_thresholds['diastolic']

        sys_abnormal = systolic < sys_normal[0] or systolic > sys_normal[1]
        dia_abnormal = diastolic < dia_normal[0] or diastolic > dia_normal[1]

        if not (sys_abnormal or dia_abnormal):
            return None

        # Determine severity
        if (systolic < sys_critical[0] or systolic > sys_critical[1] or
            diastolic < dia_critical[0] or diastolic > dia_critical[1]):
            severity_score = 4
            status = 'critical'
        elif systolic > 140 or diastolic > 90:
            severity_score = 3
            status = 'high'
        elif systolic < 90 or diastolic < 60:
            severity_score = 3
            status = 'high'
        else:
            severity_score = 2
            status = 'medium'

        return {
            'type': 'blood_pressure',
            'value': f"{systolic}/{diastolic}",
            'normal_range': f"{sys_normal[0]}-{sys_normal[1]}/{dia_normal[0]}-{dia_normal[1]}",
            'severity_score': severity_score,
            'status': status
        }

    def _generate_message(self, anomalies):
        """Generate a human-readable message about detected anomalies"""
        if len(anomalies) == 1:
            anomaly = anomalies[0]
            vital_name = anomaly['type'].replace('_', ' ').title()
            return f"Abnormal {vital_name} detected: {anomaly['value']} (Normal: {anomaly['normal_range']})"
        else:
            vital_names = [a['type'].replace('_', ' ').title() for a in anomalies]
            return f"Multiple abnormal readings detected: {', '.join(vital_names)}"

    def analyze_trends(self, health_data):
        """Analyze trends in historical health data"""
        if len(health_data) < 5:
            return {
                'trend': 'insufficient_data',
                'message': 'Not enough data to analyze trends'
            }

        # Extract time series data
        heart_rates = [d['vitals']['heartRate'] for d in health_data]
        temperatures = [d['vitals']['temperature'] for d in health_data]
        oxygen_levels = [d['vitals']['oxygenLevel'] for d in health_data]

        trends = {
            'heart_rate': self._calculate_trend(heart_rates),
            'temperature': self._calculate_trend(temperatures),
            'oxygen_level': self._calculate_trend(oxygen_levels),
            'overall_health': 'stable'
        }

        # Determine overall health trend
        anomaly_count = sum(1 for d in health_data if d.get('anomalyDetected', False))
        anomaly_rate = anomaly_count / len(health_data)

        if anomaly_rate > 0.5:
            trends['overall_health'] = 'declining'
        elif anomaly_rate > 0.3:
            trends['overall_health'] = 'concerning'
        else:
            trends['overall_health'] = 'stable'

        return trends

    def _calculate_trend(self, values):
        """Calculate trend direction for a series of values"""
        if len(values) < 3:
            return 'stable'

        # Simple linear regression
        x = np.arange(len(values))
        y = np.array(values)
        
        # Calculate slope
        slope = np.polyfit(x, y, 1)[0]

        if abs(slope) < 0.1:
            return 'stable'
        elif slope > 0:
            return 'increasing'
        else:
            return 'decreasing'
