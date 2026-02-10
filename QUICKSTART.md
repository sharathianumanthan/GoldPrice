# 🚀 QUICKSTART GUIDE

## Prerequisites
- Python 3.8+ installed
- Node.js 14+ installed
- npm installed

## Option 1: Automated Setup (Recommended)

### Linux/Mac:
```bash
./setup.sh
```

Then in two separate terminals:

**Terminal 1 - Backend:**
```bash
cd server
npm start
```

**Terminal 2 - Frontend:**
```bash
cd client
npm start
```

## Option 2: Manual Setup

### Step 1: Install Python Dependencies
```bash
pip install pandas numpy scikit-learn joblib
```

### Step 2: Train the Model
```bash
python3 train_model.py
```

You should see:
```
🔨 Training Gold Price Prediction Model...
✓ Loaded 60 data points
✅ Model saved successfully!
```

### Step 3: Install Backend Dependencies
```bash
cd server
npm install
```

### Step 4: Install Frontend Dependencies
```bash
cd client
npm install
```

### Step 5: Start Backend Server
```bash
cd server
npm start
```

Server will run on: http://localhost:5000

### Step 6: Start Frontend (new terminal)
```bash
cd client
npm start
```

Frontend will run on: http://localhost:3000

## 🎉 Done!

Open your browser to **http://localhost:3000**

## 🧪 Test the App

Try these example values:

**Example 1: Current Market**
- Crude Oil: 75.00
- Inflation: 3.00
- Interest Rate: 5.00
- USD Index: 103.00
- S&P 500: 5500.00
- CPI: 315.00

Expected: ~$2,484 (Bullish trend)

**Example 2: High Inflation**
- Crude Oil: 90.00
- Inflation: 6.50
- Interest Rate: 5.50
- USD Index: 100.00
- S&P 500: 5200.00
- CPI: 320.00

Expected: Higher gold price (Bullish trend)

## 📝 Notes

- Backend must be running before frontend
- Default ports: Backend (5000), Frontend (3000)
- All dependencies are free and open-source
- No API keys or paid services required

## ❓ Troubleshooting

**Port already in use?**
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

**Python not found?**
- Ensure Python 3 is installed: `python3 --version`
- Update PATH if necessary

**npm install fails?**
- Try: `npm cache clean --force`
- Delete node_modules and try again

**Model prediction fails?**
- Ensure model files exist in `server/models/`
- Re-run: `python3 train_model.py`
