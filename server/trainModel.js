const fs = require('fs');
const csv = require('csv-parser');
const { RandomForestRegression } = require('ml-random-forest');

// Data storage
const data = {
  features: [],
  targets: []
};

// Statistics for normalization
const stats = {
  mean: {},
  std: {}
};

console.log('📊 Gold Price Prediction Model Training');
console.log('========================================\n');

// Read and parse CSV data
fs.createReadStream('../dataset/historical_data.csv')
  .pipe(csv())
  .on('data', (row) => {
    // Extract features (economic indicators)
    const features = [
      parseFloat(row.crude_oil),
      parseFloat(row.inflation_rate),
      parseFloat(row.interest_rate),
      parseFloat(row.usd_index),
      parseFloat(row.sp500),
      parseFloat(row.cpi)
    ];
    
    // Target variable (gold price)
    const target = parseFloat(row.gold_price);
    
    data.features.push(features);
    data.targets.push(target);
  })
  .on('end', () => {
    console.log(`✓ Loaded ${data.features.length} historical data points\n`);
    
    // Calculate normalization statistics
    calculateStats();
    
    // Normalize features
    const normalizedFeatures = normalizeFeatures(data.features);
    
    // Train Random Forest model
    console.log('🌳 Training Random Forest Regression model...');
    const options = {
      seed: 42,
      maxFeatures: 0.8,
      replacement: false,
      nEstimators: 100
    };
    
    const model = new RandomForestRegression(options);
    model.train(normalizedFeatures, data.targets);
    
    console.log('✓ Model training complete!\n');
    
    // Test model on training data
    testModel(model, normalizedFeatures, data.targets);
    
    // Save model and statistics
    saveModel(model);
    
    console.log('\n🎉 Model saved successfully!');
    console.log('   Location: ./models/goldPriceModel.json');
    console.log('   Statistics: ./models/normalizationStats.json\n');
  });

function calculateStats() {
  const featureNames = ['crude_oil', 'inflation_rate', 'interest_rate', 'usd_index', 'sp500', 'cpi'];
  const numFeatures = data.features[0].length;
  
  for (let i = 0; i < numFeatures; i++) {
    const values = data.features.map(row => row[i]);
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    const variance = values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / values.length;
    const std = Math.sqrt(variance);
    
    stats.mean[featureNames[i]] = mean;
    stats.std[featureNames[i]] = std || 1; // Prevent division by zero
  }
  
  console.log('📈 Normalization Statistics:');
  featureNames.forEach(name => {
    console.log(`   ${name}: mean=${stats.mean[name].toFixed(2)}, std=${stats.std[name].toFixed(2)}`);
  });
  console.log('');
}

function normalizeFeatures(features) {
  const featureNames = ['crude_oil', 'inflation_rate', 'interest_rate', 'usd_index', 'sp500', 'cpi'];
  
  return features.map(row => {
    return row.map((value, i) => {
      const mean = stats.mean[featureNames[i]];
      const std = stats.std[featureNames[i]];
      return (value - mean) / std;
    });
  });
}

function testModel(model, features, targets) {
  console.log('🧪 Testing model performance...');
  
  const predictions = model.predict(features);
  
  // Calculate metrics
  let sumSquaredError = 0;
  let sumAbsoluteError = 0;
  let sumActual = 0;
  
  predictions.forEach((pred, i) => {
    const actual = targets[i];
    sumSquaredError += Math.pow(pred - actual, 2);
    sumAbsoluteError += Math.abs(pred - actual);
    sumActual += actual;
  });
  
  const mse = sumSquaredError / predictions.length;
  const rmse = Math.sqrt(mse);
  const mae = sumAbsoluteError / predictions.length;
  const meanActual = sumActual / predictions.length;
  const mape = (mae / meanActual) * 100;
  
  console.log('\n📊 Model Performance Metrics:');
  console.log(`   RMSE (Root Mean Squared Error): $${rmse.toFixed(2)}`);
  console.log(`   MAE (Mean Absolute Error): $${mae.toFixed(2)}`);
  console.log(`   MAPE (Mean Absolute % Error): ${mape.toFixed(2)}%`);
  
  // Show sample predictions
  console.log('\n🎯 Sample Predictions vs Actual:');
  for (let i = 0; i < Math.min(5, predictions.length); i++) {
    console.log(`   Predicted: $${predictions[i].toFixed(2)} | Actual: $${targets[i].toFixed(2)} | Error: $${Math.abs(predictions[i] - targets[i]).toFixed(2)}`);
  }
}

function saveModel(model) {
  // Create models directory if it doesn't exist
  if (!fs.existsSync('../models')) {
    fs.mkdirSync('../models', { recursive: true });
  }
  
  // Convert model to JSON
  const modelJSON = model.toJSON();
  
  // Save model
  fs.writeFileSync(
    '../models/goldPriceModel.json',
    JSON.stringify(modelJSON, null, 2)
  );
  
  // Save normalization statistics
  fs.writeFileSync(
    '../models/normalizationStats.json',
    JSON.stringify(stats, null, 2)
  );
}
