import React from 'react';
import './PredictionResult.css';

const PredictionResult = ({ prediction, onReset }) => {
  const { predicted_price, confidence, trend, model_info, warnings, feature_importance } = prediction;

  const getTrendIcon = (trend) => {
    switch(trend) {
      case 'Bullish': return '📈';
      case 'Bearish': return '📉';
      default: return '➡️';
    }
  };

  const getTrendColor = (trend) => {
    switch(trend) {
      case 'Bullish': return '#10b981';
      case 'Bearish': return '#ef4444';
      default: return '#f59e0b';
    }
  };

  return (
    <div className="prediction-result">
      <div className="result-header">
        <h2>Prediction Result</h2>
        <button onClick={onReset} className="btn-close">✕</button>
      </div>

      <div className="result-main">
        <div className="price-display">
          <div className="price-label">Predicted Gold Price</div>
          <div className="price-value">
            <span className="currency">$</span>
            <span className="amount">{predicted_price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            <span className="per-unit">/oz</span>
          </div>
        </div>

        <div className="result-metrics">
          <div className="metric-card">
            <div className="metric-icon" style={{ color: getTrendColor(trend) }}>
              {getTrendIcon(trend)}
            </div>
            <div className="metric-info">
              <div className="metric-label">Market Trend</div>
              <div className="metric-value" style={{ color: getTrendColor(trend) }}>
                {trend}
              </div>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon">
              {confidence === 'High' ? '✅' : '⚠️'}
            </div>
            <div className="metric-info">
              <div className="metric-label">Confidence</div>
              <div className="metric-value" style={{ 
                color: confidence === 'High' ? '#10b981' : '#f59e0b' 
              }}>
                {confidence}
              </div>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon">🎯</div>
            <div className="metric-info">
              <div className="metric-label">Model Accuracy</div>
              <div className="metric-value">
                R² {model_info.test_r2.toFixed(3)}
              </div>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon">±</div>
            <div className="metric-info">
              <div className="metric-label">Avg Error</div>
              <div className="metric-value">
                ${model_info.test_mae.toFixed(2)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {warnings && warnings.length > 0 && (
        <div className="warnings-section">
          <h3>⚠️ Warnings</h3>
          <ul className="warnings-list">
            {warnings.map((warning, index) => (
              <li key={index}>{warning}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="feature-importance">
        <h3>🎯 Top Influencing Factors</h3>
        <div className="importance-list">
          {feature_importance && feature_importance.map((item, index) => (
            <div key={index} className="importance-item">
              <div className="importance-info">
                <span className="importance-rank">#{index + 1}</span>
                <span className="importance-feature">{item.feature.replace('_', ' ').toUpperCase()}</span>
              </div>
              <div className="importance-bar-container">
                <div 
                  className="importance-bar" 
                  style={{ width: `${item.importance * 100}%` }}
                ></div>
              </div>
              <span className="importance-value">{(item.importance * 100).toFixed(1)}%</span>
            </div>
          ))}
        </div>
      </div>

      <div className="result-actions">
        <button onClick={onReset} className="btn-new-prediction">
          New Prediction
        </button>
      </div>
    </div>
  );
};

export default PredictionResult;
