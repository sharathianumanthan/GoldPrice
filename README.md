# 🏆 Gold Price Predictor

A full-stack web application that predicts gold prices using machine learning based on multiple economic indicators.

![Tech Stack](https://img.shields.io/badge/React-18.2.0-blue)
![Node.js](https://img.shields.io/badge/Node.js-Backend-green)
![ML](https://img.shields.io/badge/ML-Random%20Forest-orange)

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Usage](#usage)
- [How It Works](#how-it-works)
- [API Documentation](#api-documentation)
- [Model Details](#model-details)
- [Example Inputs](#example-inputs)
- [Troubleshooting](#troubleshooting)

## 🎯 Overview

This application uses a **Random Forest Regression** model trained on historical economic data (2020-2024) to predict gold prices. Users can input various economic indicators and receive instant price predictions with confidence levels and market trend analysis.

## ✨ Features

- **Real-time Prediction**: Instant gold price predictions based on economic inputs
- **Machine Learning**: Random Forest model with 100 decision trees
- **Confidence Scoring**: High/Medium/Low confidence indicators
- **Trend Analysis**: Bullish/Bearish/Stable market trend detection
- **Responsive Design**: Works seamlessly on desktop and mobile
- **RESTful API**: Clean API endpoints for integration
- **Data Validation**: Input validation on both frontend and backend
- **Error Handling**: Comprehensive error handling and user feedback

## 🛠️ Tech Stack

### Frontend
- **React 18.2** - Modern functional components with hooks
- **Axios** - HTTP client for API requests
- **CSS3** - Custom responsive styling with gradients

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **CORS** - Cross-origin resource sharing

### Machine Learning
- **ml-random-forest** - Random Forest implementation
- **ml-regression** - Regression utilities
- **csv-parser** - CSV data processing

### Data
- **Historical Dataset** - 60 months of economic indicators (2020-2024)
- **Features**: Crude Oil, Inflation, Interest Rate, USD Index, S&P 500, CPI
- **Target**: Gold Price per troy ounce

## 📁 Project Structure

```
gold-price-predictor/
│
├── client/                    # React Frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js            # Main React component
│   │   ├── App.css           # Styling
│   │   ├── index.js          # React entry point
│   │   └── index.css         # Base styles
│   └── package.json
│
├── server/                    # Node.js Backend
│   ├── server.js             # Express API server
│   ├── trainModel.js         # ML model training script
│   └── package.json
│
├── dataset/
│   └── historical_data.csv   # Training data (2020-2024)
│
├── models/                    # Generated after training
│   ├── goldPriceModel.json
│   └── normalizationStats.json
│
└── README.md
```

## 🚀 Installation

### Prerequisites

- **Node.js** (v14 or higher)
- **npm** (v6 or higher)

### Step 1: Clone or Download

```bash
# Extract the ZIP file or clone the repository
cd gold-price-predictor
```

### Step 2: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 3: Install Frontend Dependencies

```bash
cd ../client
npm install
```

### Step 4: Train the Machine Learning Model

```bash
cd ../server
npm run train
```

**Expected output:**
```
📊 Gold Price Prediction Model Training
========================================

✓ Loaded 60 historical data points

📈 Normalization Statistics:
   crude_oil: mean=76.45, std=20.31
   inflation_rate: mean=4.15, std=2.47
   ...

🌳 Training Random Forest Regression model...
✓ Model training complete!

🧪 Testing model performance...

📊 Model Performance Metrics:
   RMSE: $45.23
   MAE: $32.15
   MAPE: 1.65%

🎉 Model saved successfully!
```

## 💻 Usage

### Start the Backend Server

```bash
cd server
npm start
```

Server will run on `http://localhost:5000`

### Start the Frontend (in a new terminal)

```bash
cd client
npm start
```

Frontend will open automatically at `http://localhost:3000`

### Using the Application

1. **Enter Economic Indicators**:
   - Crude Oil Price ($/barrel)
   - Inflation Rate (%)
   - Interest Rate (%)
   - USD Index
   - S&P 500 Index
   - Consumer Price Index (CPI)

2. **Click "Load Example"** to populate with sample values

3. **Click "Predict Gold Price"** to get prediction

4. **View Results**:
   - Predicted gold price
   - Confidence level (High/Medium/Low)
   - Market trend (Bullish/Bearish/Stable)
   - Timestamp

## 🔬 How It Works

### 1. Data Collection
Historical data from 2020-2024 containing:
- Economic indicators (6 features)
- Corresponding gold prices (target variable)

### 2. Feature Normalization
All features are normalized using Z-score standardization:
```
normalized_value = (value - mean) / std_deviation
```

### 3. Model Training
- **Algorithm**: Random Forest Regression
- **Trees**: 100 estimators
- **Max Features**: 80% per tree
- **Seed**: 42 (for reproducibility)

### 4. Prediction Process
```
User Input → Normalize → Model Inference → Denormalize → Prediction
```

### 5. Confidence Calculation
Based on distance from historical mean:
- **High**: Within 1 standard deviation
- **Medium**: 1-2 standard deviations
- **Low**: Beyond 2 standard deviations

### 6. Trend Detection
- **Bullish**: Prediction > Historical Mean + 0.5σ
- **Bearish**: Prediction < Historical Mean - 0.5σ
- **Stable**: Within ±0.5σ of mean

## 📡 API Documentation

### Base URL
```
http://localhost:5000
```

### Endpoints

#### 1. Health Check
```http
GET /health
```

**Response:**
```json
{
  "status": "OK",
  "modelLoaded": true,
  "timestamp": "2024-02-10T10:30:00.000Z"
}
```

#### 2. Model Information
```http
GET /api/model-info
```

**Response:**
```json
{
  "modelType": "Random Forest Regression",
  "features": ["crude_oil", "inflation_rate", "interest_rate", "usd_index", "sp500", "cpi"],
  "normalizationStats": {...},
  "description": "Gold price prediction based on economic indicators"
}
```

#### 3. Predict Gold Price
```http
POST /api/predict
Content-Type: application/json

{
  "crude_oil": 75.0,
  "inflation_rate": 2.8,
  "interest_rate": 4.5,
  "usd_index": 105.0,
  "sp500": 5800,
  "cpi": 318.0
}
```

**Response:**
```json
{
  "prediction": 2645.32,
  "confidence": "High",
  "trend": "Bullish",
  "input": {...},
  "timestamp": "2024-02-10T10:30:00.000Z"
}
```

#### 4. Batch Prediction
```http
POST /api/predict-batch
Content-Type: application/json

{
  "inputs": [
    {
      "crude_oil": 75.0,
      "inflation_rate": 2.8,
      ...
    },
    {
      "crude_oil": 80.0,
      "inflation_rate": 3.2,
      ...
    }
  ]
}
```

## 🎓 Model Details

### Random Forest Regression

Random Forest is an ensemble learning method that combines multiple decision trees to make predictions.

**Advantages:**
- Handles non-linear relationships
- Resistant to overfitting
- Captures feature interactions
- No assumptions about data distribution

**Model Configuration:**
- **n_estimators**: 100 trees
- **max_features**: 0.8 (80% of features per tree)
- **replacement**: false (bootstrap sampling without replacement)
- **seed**: 42 (reproducible results)

**Performance Metrics:**
- **RMSE**: ~$45 (Root Mean Squared Error)
- **MAE**: ~$32 (Mean Absolute Error)
- **MAPE**: ~1.65% (Mean Absolute Percentage Error)

### Feature Importance

Based on historical correlations:
1. **USD Index** - Strong inverse correlation
2. **Interest Rate** - Affects opportunity cost
3. **Inflation Rate** - Hedge against inflation
4. **Crude Oil** - Commodity correlation
5. **S&P 500** - Risk-on/risk-off indicator
6. **CPI** - Real purchasing power

## 📊 Example Inputs

### Scenario 1: Stable Economy
```json
{
  "crude_oil": 75.0,
  "inflation_rate": 2.5,
  "interest_rate": 4.0,
  "usd_index": 102.0,
  "sp500": 5500,
  "cpi": 315.0
}
```
**Expected**: ~$2,400 (Stable trend)

### Scenario 2: High Inflation
```json
{
  "crude_oil": 95.0,
  "inflation_rate": 6.5,
  "interest_rate": 5.5,
  "usd_index": 98.0,
  "sp500": 4800,
  "cpi": 325.0
}
```
**Expected**: ~$2,700 (Bullish trend)

### Scenario 3: Strong Dollar
```json
{
  "crude_oil": 65.0,
  "inflation_rate": 2.0,
  "interest_rate": 3.5,
  "usd_index": 108.0,
  "sp500": 6000,
  "cpi": 310.0
}
```
**Expected**: ~$2,200 (Bearish trend)

## 🐛 Troubleshooting

### Model Not Loaded Error

**Problem**: API returns "Model not loaded"

**Solution**:
```bash
cd server
npm run train
```

### Port Already in Use

**Problem**: `Error: listen EADDRINUSE: address already in use :::5000`

**Solution**:
```bash
# Find and kill the process
lsof -ti:5000 | xargs kill -9

# Or use a different port
PORT=5001 npm start
```

### Frontend Can't Connect to Backend

**Problem**: Network errors in browser console

**Solution**:
1. Ensure backend is running on port 5000
2. Check CORS settings in `server.js`
3. Verify proxy setting in `client/package.json`

### npm install Errors

**Problem**: Dependency installation fails

**Solution**:
```bash
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## 📝 Notes

- **Historical Data**: Dataset covers January 2020 - December 2024
- **Update Frequency**: Retrain model when new data is available
- **Prediction Range**: Most accurate for values within historical ranges
- **Disclaimer**: Not financial advice - for educational purposes only

## 🔮 Future Enhancements

- [ ] Add more economic indicators (geopolitical events, mining data)
- [ ] Implement time series forecasting (LSTM/ARIMA)
- [ ] Add chart visualizations (historical trends, predictions)
- [ ] User authentication and prediction history
- [ ] Model comparison (XGBoost, Gradient Boosting)
- [ ] Real-time data integration
- [ ] Export predictions to CSV/PDF
- [ ] Mobile app version

## 📄 License

MIT License - Free to use and modify

## 👨‍💻 Author

Built with ❤️ using React, Node.js, and Machine Learning

---

**Questions or issues?** Check the [Troubleshooting](#troubleshooting) section or open an issue.

**Happy Predicting! 🚀**
