import React from 'react';
import './ModelInfo.css';

const ModelInfo = ({ modelInfo }) => {
  return (
    <div className="model-info-card">
      <div className="info-header">
        <h2>🤖 Model Information</h2>
        <span className="model-type">{modelInfo.model_type}</span>
      </div>

      <div className="info-content">
        <div className="info-section">
          <h3>Performance Metrics</h3>
          <div className="metrics-grid">
            <div className="metric-box">
              <div className="metric-label">R² Score</div>
              <div className="metric-big-value">
                {(modelInfo.performance.test_r2 * 100).toFixed(1)}%
              </div>
              <div className="metric-desc">Model accuracy</div>
            </div>
            <div className="metric-box">
              <div className="metric-label">MAE</div>
              <div className="metric-big-value">
                ${modelInfo.performance.test_mae.toFixed(2)}
              </div>
              <div className="metric-desc">Avg prediction error</div>
            </div>
            <div className="metric-box">
              <div className="metric-label">RMSE</div>
              <div className="metric-big-value">
                ${modelInfo.performance.test_rmse.toFixed(2)}
              </div>
              <div className="metric-desc">Root mean squared error</div>
            </div>
          </div>
        </div>

        <div className="info-section">
          <h3>Input Features</h3>
          <div className="features-list">
            {modelInfo.features.map((feature, index) => (
              <div key={index} className="feature-tag">
                {feature.replace('_', ' ')}
              </div>
            ))}
          </div>
        </div>

        <div className="info-section">
          <h3>How It Works</h3>
          <div className="how-it-works">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h4>Data Input</h4>
                <p>Enter economic indicators like oil prices, inflation, interest rates, and market indices</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h4>ML Processing</h4>
                <p>Random Forest model analyzes patterns from 60 months of historical data (2020-2024)</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h4>Price Prediction</h4>
                <p>Get predicted gold price with confidence level and market trend analysis</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModelInfo;
