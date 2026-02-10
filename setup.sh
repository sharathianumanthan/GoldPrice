#!/bin/bash

echo "🏆 Gold Price Predictor - Quick Start Setup"
echo "=========================================="
echo ""

# Check Python
echo "📋 Checking Python installation..."
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.8+"
    exit 1
fi
echo "✅ Python found: $(python3 --version)"

# Check Node.js
echo "📋 Checking Node.js installation..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 14+"
    exit 1
fi
echo "✅ Node.js found: $(node --version)"

echo ""
echo "🔧 Installing Python dependencies..."
pip install pandas numpy scikit-learn joblib --quiet

echo ""
echo "🤖 Training ML model..."
python3 train_model.py

echo ""
echo "📦 Installing backend dependencies..."
cd server
npm install --silent

echo ""
echo "📦 Installing frontend dependencies..."
cd ../client
npm install --silent

cd ..

echo ""
echo "✅ Setup complete!"
echo ""
echo "🚀 To start the application:"
echo ""
echo "Terminal 1 (Backend):"
echo "  cd server && npm start"
echo ""
echo "Terminal 2 (Frontend):"
echo "  cd client && npm start"
echo ""
echo "Then open http://localhost:3000 in your browser"
echo ""
