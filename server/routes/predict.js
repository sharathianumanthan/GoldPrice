const express = require('express');
const router = express.Router();
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

// Load model metadata
const metadataPath = path.join(__dirname, '../models/model_metadata.json');
let modelMetadata = {};

try {
  if (fs.existsSync(metadataPath)) {
    modelMetadata = JSON.parse(fs.readFileSync(metadataPath, 'utf8'));
  }
} catch (error) {
  console.error('Error loading model metadata:', error.message);
}

// Get model info
router.get('/model-info', (req, res) => {
  try {
    if (!modelMetadata || Object.keys(modelMetadata).length === 0) {
      return res.status(500).json({ error: 'Model metadata not available' });
    }

    res.json({
      features: modelMetadata.features,
      performance: {
        test_mae: modelMetadata.test_mae,
        test_rmse: modelMetadata.test_rmse,
        test_r2: modelMetadata.test_r2
      },
      feature_importance: modelMetadata.feature_importance,
      model_type: modelMetadata.model_type
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Prediction endpoint
router.post('/predict', async (req, res) => {
  try {
    const { crude_oil, inflation_rate, interest_rate, usd_index, sp500, cpi } = req.body;

    // Validate inputs
    const requiredFields = ['crude_oil', 'inflation_rate', 'interest_rate', 'usd_index', 'sp500', 'cpi'];
    const missingFields = requiredFields.filter(field => req.body[field] === undefined || req.body[field] === null);

    if (missingFields.length > 0) {
      return res.status(400).json({
        error: 'Missing required fields',
        missing: missingFields
      });
    }

    // Validate numeric values
    for (const field of requiredFields) {
      const value = parseFloat(req.body[field]);
      if (isNaN(value)) {
        return res.status(400).json({
          error: `Invalid value for ${field}. Must be a number.`
        });
      }
    }

    // Call Python prediction script
    const pythonScript = path.join(__dirname, '../utils/predict.py');
    const inputData = JSON.stringify({
      crude_oil: parseFloat(crude_oil),
      inflation_rate: parseFloat(inflation_rate),
      interest_rate: parseFloat(interest_rate),
      usd_index: parseFloat(usd_index),
      sp500: parseFloat(sp500),
      cpi: parseFloat(cpi)
    });

    const pythonProcess = spawn('python3', [pythonScript, inputData]);

    let resultData = '';
    let errorData = '';

    pythonProcess.stdout.on('data', (data) => {
      resultData += data.toString();
    });

    pythonProcess.stderr.on('data', (data) => {
      errorData += data.toString();
    });

    pythonProcess.on('close', (code) => {
      if (code !== 0) {
        console.error('Python script error:', errorData);
        return res.status(500).json({
          error: 'Prediction failed',
          details: errorData
        });
      }

      try {
        const prediction = JSON.parse(resultData);
        res.json(prediction);
      } catch (error) {
        console.error('Failed to parse prediction result:', resultData);
        res.status(500).json({
          error: 'Failed to parse prediction result',
          details: error.message
        });
      }
    });

  } catch (error) {
    console.error('Prediction error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
