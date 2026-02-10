import React, { useState } from 'react';
import './PredictionForm.css';

const PredictionForm = ({ onPredict, loading, onReset }) => {
  const [formData, setFormData] = useState({
    crude_oil: '75.00',
    inflation_rate: '3.00',
    interest_rate: '5.00',
    usd_index: '103.00',
    sp500: '5500.00',
    cpi: '315.00'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Convert to numbers
    const numericData = Object.keys(formData).reduce((acc, key) => {
      acc[key] = parseFloat(formData[key]);
      return acc;
    }, {});

    onPredict(numericData);
  };

  const handleClear = () => {
    setFormData({
      crude_oil: '',
      inflation_rate: '',
      interest_rate: '',
      usd_index: '',
      sp500: '',
      cpi: ''
    });
    onReset();
  };

  const fields = [
    { 
      name: 'crude_oil', 
      label: 'Crude Oil Price', 
      unit: '$/barrel',
      icon: '🛢️',
      tooltip: 'Current price of crude oil per barrel'
    },
    { 
      name: 'inflation_rate', 
      label: 'Inflation Rate', 
      unit: '%',
      icon: '📈',
      tooltip: 'Annual inflation rate percentage'
    },
    { 
      name: 'interest_rate', 
      label: 'Interest Rate', 
      unit: '%',
      icon: '🏦',
      tooltip: 'Federal funds rate or central bank rate'
    },
    { 
      name: 'usd_index', 
      label: 'USD Index', 
      unit: 'points',
      icon: '💵',
      tooltip: 'US Dollar strength index'
    },
    { 
      name: 'sp500', 
      label: 'S&P 500', 
      unit: 'points',
      icon: '📊',
      tooltip: 'S&P 500 stock market index'
    },
    { 
      name: 'cpi', 
      label: 'Consumer Price Index', 
      unit: 'index',
      icon: '🛒',
      tooltip: 'CPI measuring consumer goods prices'
    }
  ];

  return (
    <div className="prediction-form-card">
      <div className="form-header">
        <h2>Economic Indicators</h2>
        <p>Enter current market values to predict gold price</p>
      </div>

      <form onSubmit={handleSubmit} className="prediction-form">
        <div className="form-grid">
          {fields.map((field) => (
            <div key={field.name} className="form-field">
              <label htmlFor={field.name}>
                <span className="field-icon">{field.icon}</span>
                <span className="field-label">{field.label}</span>
              </label>
              <div className="input-wrapper">
                <input
                  type="number"
                  id={field.name}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  step="0.01"
                  required
                  disabled={loading}
                  placeholder={`Enter ${field.label.toLowerCase()}`}
                />
                <span className="input-unit">{field.unit}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="form-actions">
          <button 
            type="button" 
            onClick={handleClear} 
            className="btn-secondary"
            disabled={loading}
          >
            Clear
          </button>
          <button 
            type="submit" 
            className="btn-primary"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="btn-spinner"></span>
                Predicting...
              </>
            ) : (
              <>
                <span className="btn-icon">🔮</span>
                Predict Gold Price
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PredictionForm;
