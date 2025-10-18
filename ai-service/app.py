from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from dotenv import load_dotenv
from models.anomaly_detector import AnomalyDetector
from utils.recommendations import RecommendationEngine

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)

# Initialize AI models
anomaly_detector = AnomalyDetector()
recommendation_engine = RecommendationEngine()

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'OK',
        'message': 'HealthLens AI Service is running'
    }), 200

@app.route('/api/detect-anomaly', methods=['POST'])
def detect_anomaly():
    try:
        data = request.get_json()
        vitals = data.get('vitals')
        user_id = data.get('userId')

        if not vitals:
            return jsonify({'error': 'Vitals data is required'}), 400

        # Detect anomalies
        result = anomaly_detector.detect(vitals)

        # Generate recommendations if anomaly detected
        if result['anomaly_detected']:
            recommendations = recommendation_engine.generate_recommendations(
                result['anomaly_type'],
                result['severity'],
                vitals
            )
            result['recommendations'] = recommendations

        return jsonify(result), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/analyze-trends', methods=['POST'])
def analyze_trends():
    try:
        data = request.get_json()
        health_data = data.get('healthData', [])

        if not health_data:
            return jsonify({'error': 'Health data is required'}), 400

        # Analyze trends
        trends = anomaly_detector.analyze_trends(health_data)

        return jsonify(trends), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/recommendations', methods=['POST'])
def get_recommendations():
    try:
        data = request.get_json()
        vitals = data.get('vitals')
        health_history = data.get('healthHistory', [])

        if not vitals:
            return jsonify({'error': 'Vitals data is required'}), 400

        # Generate personalized recommendations
        recommendations = recommendation_engine.generate_personalized_recommendations(
            vitals,
            health_history
        )

        return jsonify({'recommendations': recommendations}), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    port = int(os.getenv('FLASK_PORT', 5001))
    print(f"""
    ╔═══════════════════════════════════════════════════════╗
    ║                                                       ║
    ║   🤖 HealthLens AI Service                           ║
    ║                                                       ║
    ║   AI Service running on port {port}                    ║
    ║   Anomaly Detection: Active                           ║
    ║   Recommendation Engine: Active                       ║
    ║                                                       ║
    ╚═══════════════════════════════════════════════════════╝
    """)
    app.run(host='0.0.0.0', port=port, debug=True)
