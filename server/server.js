const express = require('express');
const cors = require('cors');
const fs = require('fs');
const { RandomForestRegression } = require('ml-random-forest');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Load model and statistics
let model = null;
let stats = null;

function loadModel() {
  try {
    console.log('🔄 Loading trained model...');
    
    const modelData = JSON.parse(
      fs.readFileSync('../models/goldPriceModel.json', 'utf-8')
    );
    
    stats = JSON.parse(
      fs.readFileSync('../models/normalizationStats.json', 'utf-8')
    );
    
    model = RandomForestRegression.load(modelData);
    
    console.log('✅ Model loaded successfully!');
    return true;
  } catch (error) {
    console.error('❌ Error loading model:', error.message);
    console.log('\n⚠️  Please train the model first by running: npm run train\n');
    return false;
  }
}

// Normalize input features
function normalizeInput(input) {
  const featureNames = ['crude_oil', 'inflation_rate', 'interest_rate', 'usd_index', 'sp500', 'cpi'];
  
  return featureNames.map(name => {
    const value = input[name];
    const mean = stats.mean[name];
    const std = stats.std[name];
    return (value - mean) / std;
  });
}

// Validate input
function validateInput(input) {
  const required = ['crude_oil', 'inflation_rate', 'interest_rate', 'usd_index', 'sp500', 'cpi'];
  const errors = [];
  
  required.forEach(field => {
    if (input[field] === undefined || input[field] === null) {
      errors.push(`Missing required field: ${field}`);
    } else if (typeof input[field] !== 'number' || isNaN(input[field])) {
      errors.push(`Invalid value for ${field}: must be a number`);
    } else if (input[field] < 0) {
      errors.push(`Invalid value for ${field}: must be non-negative`);
    }
  });
  
  return errors;
}

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    modelLoaded: model !== null,
    timestamp: new Date().toISOString()
  });
});

// Get model info
app.get('/api/model-info', (req, res) => {
  if (!model || !stats) {
    return res.status(503).json({
      error: 'Model not loaded',
      message: 'Please train the model first by running: npm run train'
    });
  }
  
  res.json({
    modelType: 'Random Forest Regression',
    features: Object.keys(stats.mean),
    normalizationStats: stats,
    description: 'Gold price prediction based on economic indicators'
  });
});

// Prediction endpoint
app.post('/api/predict', (req, res) => {
  if (!model || !stats) {
    return res.status(503).json({
      error: 'Model not loaded',
      message: 'Please train the model first by running: npm run train'
    });
  }
  
  // Validate input
  const errors = validateInput(req.body);
  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Validation failed',
      details: errors
    });
  }
  
  try {
    // Normalize input
    const normalizedInput = normalizeInput(req.body);
    
    // Make prediction
    const prediction = model.predict([normalizedInput])[0];
    
    // Calculate confidence based on historical data range
    const historicalMean = 1950; // Approximate from dataset
    const historicalStd = 250;   // Approximate from dataset
    const zScore = Math.abs(prediction - historicalMean) / historicalStd;
    
    let confidence = 'High';
    if (zScore > 2) confidence = 'Low';
    else if (zScore > 1) confidence = 'Medium';
    
    // Determine trend
    let trend = 'Stable';
    if (prediction > historicalMean + historicalStd * 0.5) trend = 'Bullish';
    else if (prediction < historicalMean - historicalStd * 0.5) trend = 'Bearish';
    
    res.json({
      prediction: Math.round(prediction * 100) / 100,
      confidence,
      trend,
      input: req.body,
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('Prediction error:', error);
    res.status(500).json({
      error: 'Prediction failed',
      message: error.message
    });
  }
});

// Batch prediction endpoint
app.post('/api/predict-batch', (req, res) => {
  if (!model || !stats) {
    return res.status(503).json({
      error: 'Model not loaded',
      message: 'Please train the model first'
    });
  }
  
  const { inputs } = req.body;
  
  if (!Array.isArray(inputs) || inputs.length === 0) {
    return res.status(400).json({
      error: 'Invalid input',
      message: 'Expected array of input objects'
    });
  }
  
  try {
    const results = inputs.map(input => {
      const errors = validateInput(input);
      if (errors.length > 0) {
        return { error: 'Validation failed', details: errors };
      }
      
      const normalizedInput = normalizeInput(input);
      const prediction = model.predict([normalizedInput])[0];
      
      return {
        prediction: Math.round(prediction * 100) / 100,
        input
      };
    });
    
    res.json({
      predictions: results,
      count: results.length,
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('Batch prediction error:', error);
    res.status(500).json({
      error: 'Batch prediction failed',
      message: error.message
    });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not found',
    message: `Route ${req.method} ${req.path} not found`
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    error: 'Internal server error',
    message: err.message
  });
});

// Start server
const modelLoaded = loadModel();

app.listen(PORT, () => {
  console.log('\n🚀 Gold Price Prediction API Server');
  console.log('=====================================');
  console.log(`📡 Server running on http://localhost:${PORT}`);
  console.log(`🏥 Health check: http://localhost:${PORT}/health`);
  console.log(`📊 Model info: http://localhost:${PORT}/api/model-info`);
  console.log(`🔮 Prediction: POST http://localhost:${PORT}/api/predict`);
  
  if (!modelLoaded) {
    console.log('\n⚠️  WARNING: Model not loaded!');
    console.log('   Run "npm run train" to train the model first.');
  }
  
  console.log('\n');
});

module.exports = app;
