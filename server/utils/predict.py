#!/usr/bin/env python3
"""
Prediction utility script for gold price prediction
Called by Node.js backend to make predictions
"""

import sys
import json
import joblib
import pandas as pd
import numpy as np
import os

def predict(input_data):
    """Make prediction using trained model"""
    try:
        # Load model and scaler
        script_dir = os.path.dirname(os.path.abspath(__file__))
        models_dir = os.path.join(script_dir, '../models')
        
        model_path = os.path.join(models_dir, 'gold_price_model.pkl')
        scaler_path = os.path.join(models_dir, 'scaler.pkl')
        metadata_path = os.path.join(models_dir, 'model_metadata.json')
        
        model = joblib.load(model_path)
        scaler = joblib.load(scaler_path)
        
        with open(metadata_path, 'r') as f:
            metadata = json.load(f)
        
        # Prepare input
        features = metadata['features']
        input_df = pd.DataFrame([input_data], columns=features)
        
        # Scale input
        input_scaled = scaler.transform(input_df)
        
        # Make prediction
        prediction = model.predict(input_scaled)[0]
        
        # Calculate confidence based on feature values
        # Check if inputs are within training data range
        confidence = 'High'
        warnings = []
        
        # Load training data to check ranges
        data_path = os.path.join(script_dir, '../../dataset/gold_data.csv')
        df = pd.read_csv(data_path)
        
        for feature in features:
            value = input_data[feature]
            min_val = df[feature].min()
            max_val = df[feature].max()
            
            if value < min_val * 0.8 or value > max_val * 1.2:
                confidence = 'Medium'
                warnings.append(f"{feature} is outside typical range ({min_val:.2f}-{max_val:.2f})")
        
        # Determine trend
        avg_gold = df['gold_price'].mean()
        if prediction > avg_gold * 1.1:
            trend = 'Bullish'
        elif prediction < avg_gold * 0.9:
            trend = 'Bearish'
        else:
            trend = 'Neutral'
        
        # Format result
        result = {
            'predicted_price': round(float(prediction), 2),
            'confidence': confidence,
            'trend': trend,
            'model_info': {
                'type': metadata['model_type'],
                'test_mae': round(metadata['test_mae'], 2),
                'test_r2': round(metadata['test_r2'], 4)
            },
            'warnings': warnings,
            'feature_importance': metadata['feature_importance'][:3]  # Top 3
        }
        
        return result
        
    except Exception as e:
        return {
            'error': str(e),
            'traceback': str(sys.exc_info())
        }

if __name__ == '__main__':
    if len(sys.argv) < 2:
        print(json.dumps({'error': 'No input data provided'}))
        sys.exit(1)
    
    try:
        input_json = sys.argv[1]
        input_data = json.loads(input_json)
        result = predict(input_data)
        print(json.dumps(result))
    except Exception as e:
        print(json.dumps({'error': str(e)}))
        sys.exit(1)
