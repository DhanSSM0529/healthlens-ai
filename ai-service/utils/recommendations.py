class RecommendationEngine:
    def __init__(self):
        self.recommendations_db = {
            'heartrate': {
                'high': [
                    'Take deep breaths and try to relax',
                    'Avoid caffeine and stimulants',
                    'Practice meditation or yoga',
                    'Consult your doctor if symptoms persist',
                    'Monitor your heart rate regularly'
                ],
                'low': [
                    'Consult your doctor immediately',
                    'Avoid strenuous activities',
                    'Stay hydrated',
                    'Monitor symptoms closely'
                ]
            },
            'temperature': {
                'high': [
                    'Take fever-reducing medication (as prescribed)',
                    'Stay hydrated with plenty of fluids',
                    'Rest and avoid physical exertion',
                    'Use cool compresses to reduce body temperature',
                    'Seek medical attention if fever persists above 39°C'
                ],
                'low': [
                    'Warm up gradually with blankets',
                    'Drink warm fluids',
                    'Seek immediate medical attention',
                    'Avoid cold environments'
                ]
            },
            'oxygen': {
                'low': [
                    'Sit upright to improve breathing',
                    'Practice deep breathing exercises',
                    'Ensure proper ventilation in your room',
                    'Seek immediate medical attention if below 90%',
                    'Avoid smoking and polluted areas',
                    'Consider supplemental oxygen (consult doctor)'
                ]
            },
            'blood_pressure': {
                'high': [
                    'Reduce salt intake in your diet',
                    'Exercise regularly (30 minutes daily)',
                    'Maintain a healthy weight',
                    'Limit alcohol consumption',
                    'Manage stress through relaxation techniques',
                    'Take prescribed medications as directed',
                    'Monitor blood pressure regularly'
                ],
                'low': [
                    'Increase fluid intake',
                    'Eat small, frequent meals',
                    'Avoid sudden position changes',
                    'Increase salt intake (consult doctor first)',
                    'Wear compression stockings if recommended',
                    'Consult your doctor for proper treatment'
                ]
            },
            'respiratoryrate': {
                'high': [
                    'Practice slow, controlled breathing',
                    'Sit in a comfortable position',
                    'Reduce anxiety through relaxation',
                    'Ensure good air quality',
                    'Seek medical help if difficulty breathing persists'
                ],
                'low': [
                    'Seek immediate medical attention',
                    'Ensure airway is clear',
                    'Monitor consciousness level',
                    'Call emergency services if unresponsive'
                ]
            },
            'multiple': [
                'Seek immediate medical attention',
                'Multiple vital signs are abnormal',
                'Do not delay medical consultation',
                'Monitor all symptoms closely',
                'Have someone stay with you',
                'Keep emergency contacts ready'
            ]
        }

        self.general_wellness = [
            'Maintain a balanced diet rich in fruits and vegetables',
            'Exercise regularly for at least 30 minutes daily',
            'Get 7-8 hours of quality sleep each night',
            'Stay hydrated by drinking 8 glasses of water daily',
            'Practice stress management techniques',
            'Avoid smoking and limit alcohol consumption',
            'Schedule regular health check-ups',
            'Maintain a healthy weight'
        ]

    def generate_recommendations(self, anomaly_type, severity, vitals):
        """Generate recommendations based on detected anomaly"""
        recommendations = []

        # Get specific recommendations for the anomaly type
        if anomaly_type == 'multiple':
            recommendations = self.recommendations_db['multiple'].copy()
        else:
            # Determine if high or low
            direction = self._determine_direction(anomaly_type, vitals)
            
            anomaly_key = anomaly_type.replace('_', '').lower()
            if anomaly_key in self.recommendations_db:
                if direction in self.recommendations_db[anomaly_key]:
                    recommendations = self.recommendations_db[anomaly_key][direction].copy()
                else:
                    # If no specific direction, use all recommendations
                    for recs in self.recommendations_db[anomaly_key].values():
                        recommendations.extend(recs)

        # Add severity-based recommendations
        if severity in ['critical', 'high']:
            recommendations.insert(0, '⚠️ URGENT: Seek immediate medical attention')
        
        # Limit to top 5 recommendations
        return recommendations[:5]

    def _determine_direction(self, anomaly_type, vitals):
        """Determine if vital is high or low"""
        normal_ranges = {
            'heart_rate': (60, 100),
            'heartrate': (60, 100),
            'temperature': (36.1, 37.2),
            'oxygen_level': (95, 100),
            'oxygen': (95, 100),
            'blood_pressure': (120, 80),  # systolic reference
            'respiratory_rate': (12, 20),
            'respiratoryrate': (12, 20)
        }

        anomaly_key = anomaly_type.replace('_', '').lower()
        
        if anomaly_key == 'heartrate' or anomaly_key == 'heart_rate':
            value = vitals.get('heartRate', 75)
            normal = normal_ranges.get(anomaly_key, (60, 100))
            return 'high' if value > normal[1] else 'low'
        
        elif anomaly_key == 'temperature':
            value = vitals.get('temperature', 37)
            return 'high' if value > 37.2 else 'low'
        
        elif anomaly_key == 'oxygen' or anomaly_key == 'oxygen_level':
            value = vitals.get('oxygenLevel', 98)
            return 'low'  # Oxygen is typically only concerning when low
        
        elif anomaly_key == 'bloodpressure' or anomaly_key == 'blood_pressure':
            systolic = vitals.get('bloodPressure', {}).get('systolic', 120)
            return 'high' if systolic > 120 else 'low'
        
        elif anomaly_key == 'respiratoryrate' or anomaly_key == 'respiratory_rate':
            value = vitals.get('respiratoryRate', 16)
            return 'high' if value > 20 else 'low'
        
        return 'high'  # Default

    def generate_personalized_recommendations(self, vitals, health_history):
        """Generate personalized wellness recommendations"""
        recommendations = []

        # Analyze current vitals
        heart_rate = vitals.get('heartRate', 75)
        temperature = vitals.get('temperature', 37)
        oxygen_level = vitals.get('oxygenLevel', 98)
        systolic = vitals.get('bloodPressure', {}).get('systolic', 120)

        # Heart rate recommendations
        if 60 <= heart_rate <= 100:
            recommendations.append('✅ Your heart rate is normal. Keep up the good work!')
        
        # Temperature recommendations
        if 36.1 <= temperature <= 37.2:
            recommendations.append('✅ Your body temperature is within normal range.')
        
        # Oxygen level recommendations
        if oxygen_level >= 95:
            recommendations.append('✅ Your oxygen saturation is excellent.')
        
        # Blood pressure recommendations
        if 90 <= systolic <= 120:
            recommendations.append('✅ Your blood pressure is in a healthy range.')

        # Add general wellness tips
        recommendations.extend(self.general_wellness[:3])

        return recommendations[:6]

    def get_diet_recommendations(self, anomaly_type):
        """Get diet-specific recommendations"""
        diet_recommendations = {
            'blood_pressure': [
                'Reduce sodium intake to less than 2,300mg per day',
                'Eat more potassium-rich foods (bananas, spinach)',
                'Include whole grains and lean proteins',
                'Limit processed and fried foods'
            ],
            'heart_rate': [
                'Limit caffeine intake',
                'Eat magnesium-rich foods (nuts, seeds)',
                'Stay hydrated throughout the day',
                'Avoid energy drinks and excessive sugar'
            ],
            'temperature': [
                'Stay well-hydrated with water and electrolytes',
                'Eat light, easily digestible meals',
                'Include vitamin C-rich foods',
                'Avoid heavy, spicy foods'
            ]
        }

        return diet_recommendations.get(anomaly_type, self.general_wellness[:4])
