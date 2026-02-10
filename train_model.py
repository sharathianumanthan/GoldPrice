#!/usr/bin/env python3
"""
Gold Price Prediction Model Training Script
Uses Random Forest Regression for better accuracy with multiple features
"""

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
import joblib
import json
import os

def train_model():
    """Train gold price prediction model"""
    
    print("🔨 Training Gold Price Prediction Model...")
    print("=" * 60)
    
    # Load dataset
    script_dir = os.path.dirname(os.path.abspath(__file__))
    data_path = os.path.join(script_dir, 'dataset', 'gold_data.csv')
    df = pd.read_csv(data_path)
    
    print(f"✓ Loaded {len(df)} data points")
    print(f"✓ Date range: {df['date'].min()} to {df['date'].max()}")
    
    # Define features and target
    feature_columns = ['crude_oil', 'inflation_rate', 'interest_rate', 'usd_index', 'sp500', 'cpi']
    target_column = 'gold_price'
    
    X = df[feature_columns]
    y = df[target_column]
    
    # Split data
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, shuffle=True
    )
    
    print(f"✓ Training set: {len(X_train)} samples")
    print(f"✓ Test set: {len(X_test)} samples")
    
    # Scale features
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    # Train Random Forest model
    print("\n🌲 Training Random Forest Regressor...")
    model = RandomForestRegressor(
        n_estimators=200,
        max_depth=15,
        min_samples_split=5,
        min_samples_leaf=2,
        random_state=42,
        n_jobs=-1
    )
    
    model.fit(X_train_scaled, y_train)
    
    # Evaluate model
    y_pred_train = model.predict(X_train_scaled)
    y_pred_test = model.predict(X_test_scaled)
    
    train_mae = mean_absolute_error(y_train, y_pred_train)
    test_mae = mean_absolute_error(y_test, y_pred_test)
    train_rmse = np.sqrt(mean_squared_error(y_train, y_pred_train))
    test_rmse = np.sqrt(mean_squared_error(y_test, y_pred_test))
    train_r2 = r2_score(y_train, y_pred_train)
    test_r2 = r2_score(y_test, y_pred_test)
    
    print("\n📊 Model Performance:")
    print("=" * 60)
    print(f"Training MAE:   ${train_mae:.2f}")
    print(f"Test MAE:       ${test_mae:.2f}")
    print(f"Training RMSE:  ${train_rmse:.2f}")
    print(f"Test RMSE:      ${test_rmse:.2f}")
    print(f"Training R²:    {train_r2:.4f}")
    print(f"Test R²:        {test_r2:.4f}")
    
    # Feature importance
    feature_importance = pd.DataFrame({
        'feature': feature_columns,
        'importance': model.feature_importances_
    }).sort_values('importance', ascending=False)
    
    print("\n🎯 Feature Importance:")
    print("=" * 60)
    for _, row in feature_importance.iterrows():
        print(f"{row['feature']:20s} {row['importance']:.4f}")
    
    # Save model and scaler
    script_dir = os.path.dirname(os.path.abspath(__file__))
    models_dir = os.path.join(script_dir, 'server', 'models')
    os.makedirs(models_dir, exist_ok=True)
    
    model_path = os.path.join(models_dir, 'gold_price_model.pkl')
    scaler_path = os.path.join(models_dir, 'scaler.pkl')
    metadata_path = os.path.join(models_dir, 'model_metadata.json')
    
    joblib.dump(model, model_path)
    joblib.dump(scaler, scaler_path)
    
    # Save metadata
    metadata = {
        'features': feature_columns,
        'target': target_column,
        'train_mae': float(train_mae),
        'test_mae': float(test_mae),
        'train_rmse': float(train_rmse),
        'test_rmse': float(test_rmse),
        'train_r2': float(train_r2),
        'test_r2': float(test_r2),
        'model_type': 'RandomForestRegressor',
        'n_estimators': 200,
        'feature_importance': feature_importance.to_dict('records'),
        'training_samples': len(X_train),
        'test_samples': len(X_test)
    }
    
    with open(metadata_path, 'w') as f:
        json.dump(metadata, f, indent=2)
    
    print("\n✅ Model saved successfully!")
    print(f"   Model:    {model_path}")
    print(f"   Scaler:   {scaler_path}")
    print(f"   Metadata: {metadata_path}")
    print("\n" + "=" * 60)
    
    # Example prediction
    print("\n🔮 Example Prediction:")
    example_input = {
        'crude_oil': 75.0,
        'inflation_rate': 3.0,
        'interest_rate': 5.0,
        'usd_index': 103.0,
        'sp500': 5500.0,
        'cpi': 315.0
    }
    
    example_df = pd.DataFrame([example_input])
    example_scaled = scaler.transform(example_df)
    prediction = model.predict(example_scaled)[0]
    
    print(f"Input: {example_input}")
    print(f"Predicted Gold Price: ${prediction:.2f}")
    
    return model, scaler, metadata

if __name__ == '__main__':
    train_model()
