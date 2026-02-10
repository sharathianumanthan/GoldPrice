import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    crude_oil: '',
    inflation_rate: '',
    interest_rate: '',
    usd_index: '',
    sp500: '',
    cpi: ''
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fieldLabels = {
    crude_oil: 'Crude Oil Price ($/barrel)',
    inflation_rate: 'Inflation Rate (%)',
    interest_rate: 'Interest Rate (%)',
    usd_index: 'USD Index',
    sp500: 'S&P 500 Index',
    cpi: 'Consumer Price Index (CPI)'
  };

  const exampleValues = {
    crude_oil: 75.0,
    inflation_rate: 2.8,
    interest_rate: 4.5,
    usd_index: 105.0,
    sp500: 5800,
    cpi: 318.0
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setPrediction(null);

    // Convert form data to numbers
    const numericData = {};
    for (const key in formData) {
      const value = parseFloat(formData[key]);
      if (isNaN(value)) {
        setError(`Invalid value for ${fieldLabels[key]}`);
        setLoading(false);
        return;
      }
      numericData[key] = value;
    }

    try {
      const response = await axios.post('http://localhost:5000/api/predict', numericData);
      setPrediction(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to get prediction. Make sure the server is running.');
      console.error('Prediction error:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadExample = () => {
    setFormData(exampleValues);
    setError(null);
    setPrediction(null);
  };

  const resetForm = () => {
    setFormData({
      crude_oil: '',
      inflation_rate: '',
      interest_rate: '',
      usd_index: '',
      sp500: '',
      cpi: ''
    });
    setPrediction(null);
    setError(null);
  };

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <div className="logo">
            <span className="gold-icon">⚡</span>
            <h1>Gold Price Predictor</h1>
          </div>
          <p className="subtitle">ML-powered gold price prediction based on economic indicators</p>
        </header>

        <div className="content">
          <div className="form-section">
            <div className="section-header">
              <h2>Economic Indicators</h2>
              <button type="button" onClick={loadExample} className="btn-secondary">
                Load Example
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                {Object.keys(fieldLabels).map((key) => (
                  <div key={key} className="form-group">
                    <label htmlFor={key}>{fieldLabels[key]}</label>
                    <input
                      type="number"
                      id={key}
                      name={key}
                      value={formData[key]}
                      onChange={handleChange}
                      step="0.01"
                      required
                      placeholder="Enter value"
                    />
                  </div>
                ))}
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-primary" disabled={loading}>
                  {loading ? 'Predicting...' : 'Predict Gold Price'}
                </button>
                <button type="button" onClick={resetForm} className="btn-secondary">
                  Reset
                </button>
              </div>
            </form>
          </div>

          {error && (
            <div className="alert alert-error">
              <span className="alert-icon">⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {prediction && (
            <div className="result-section">
              <div className="result-header">
                <h2>Prediction Result</h2>
                <span className={`confidence-badge confidence-${prediction.confidence.toLowerCase()}`}>
                  {prediction.confidence} Confidence
                </span>
              </div>

              <div className="price-display">
                <div className="price-label">Predicted Gold Price</div>
                <div className="price-value">${prediction.prediction.toLocaleString()}</div>
                <div className="price-unit">per troy ounce</div>
              </div>

              <div className="metrics">
                <div className="metric">
                  <div className="metric-label">Market Trend</div>
                  <div className={`metric-value trend-${prediction.trend.toLowerCase()}`}>
                    {prediction.trend === 'Bullish' && '📈'}
                    {prediction.trend === 'Bearish' && '📉'}
                    {prediction.trend === 'Stable' && '➡️'}
                    {' ' + prediction.trend}
                  </div>
                </div>
                <div className="metric">
                  <div className="metric-label">Prediction Time</div>
                  <div className="metric-value">
                    {new Date(prediction.timestamp).toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="disclaimer">
                <strong>Disclaimer:</strong> This prediction is based on machine learning analysis 
                of historical data and should not be considered financial advice. Gold prices are 
                influenced by many factors and actual market prices may vary.
              </div>
            </div>
          )}
        </div>

        <footer className="footer">
          <p>Powered by Random Forest Regression • Historical data from 2020-2024</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
