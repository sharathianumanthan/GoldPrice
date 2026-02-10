import pandas as pd
import numpy as np
from datetime import datetime, timedelta

# Set random seed for reproducibility
np.random.seed(42)

# Generate 5 years of monthly data (60 data points)
num_samples = 60
start_date = datetime(2019, 1, 1)

# Generate dates
dates = [start_date + timedelta(days=30*i) for i in range(num_samples)]

# Generate correlated economic indicators
# Gold price baseline with trend
gold_base = np.linspace(1400, 2000, num_samples)
gold_noise = np.random.normal(0, 50, num_samples)

# Crude oil (positively correlated with gold)
oil_base = np.linspace(50, 80, num_samples)
oil_noise = np.random.normal(0, 5, num_samples)
crude_oil = oil_base + oil_noise + (gold_noise * 0.3)

# Inflation rate (positively correlated with gold)
inflation_base = np.linspace(1.5, 4.5, num_samples)
inflation_noise = np.random.normal(0, 0.3, num_samples)
inflation_rate = inflation_base + inflation_noise + (gold_noise * 0.01)

# Interest rate (negatively correlated with gold)
interest_base = np.linspace(2.5, 0.5, num_samples)
interest_noise = np.random.normal(0, 0.2, num_samples)
interest_rate = interest_base + interest_noise - (gold_noise * 0.005)

# USD index (negatively correlated with gold)
usd_base = np.linspace(95, 88, num_samples)
usd_noise = np.random.normal(0, 2, num_samples)
usd_index = usd_base + usd_noise - (gold_noise * 0.05)

# Stock market index (S&P 500 - weak negative correlation)
stock_base = np.linspace(2800, 4200, num_samples)
stock_noise = np.random.normal(0, 100, num_samples)
stock_index = stock_base + stock_noise - (gold_noise * 2)

# CPI (positively correlated with gold)
cpi_base = np.linspace(250, 285, num_samples)
cpi_noise = np.random.normal(0, 2, num_samples)
cpi = cpi_base + cpi_noise + (gold_noise * 0.2)

# Treasury yield (negatively correlated with gold)
treasury_base = np.linspace(2.8, 1.2, num_samples)
treasury_noise = np.random.normal(0, 0.15, num_samples)
treasury_yield = treasury_base + treasury_noise - (gold_noise * 0.008)

# VIX - volatility index (positively correlated with gold)
vix_base = np.linspace(12, 22, num_samples)
vix_noise = np.random.normal(0, 2, num_samples)
vix = vix_base + vix_noise + (gold_noise * 0.15)

# Calculate gold price with actual correlations
gold_price = (
    gold_base + 
    gold_noise +
    (crude_oil - 65) * 5 +  # Oil impact
    (inflation_rate - 3) * 80 +  # Inflation impact
    (interest_rate - 1.5) * (-150) +  # Interest rate impact (inverse)
    (usd_index - 91) * (-15) +  # USD impact (inverse)
    (stock_index - 3500) * (-0.05) +  # Stock market impact (weak inverse)
    (cpi - 267.5) * 3 +  # CPI impact
    (treasury_yield - 2) * (-80) +  # Treasury yield impact (inverse)
    (vix - 17) * 8  # Volatility impact
)

# Ensure gold prices are realistic (clamp)
gold_price = np.clip(gold_price, 1200, 2300)

# Create DataFrame
df = pd.DataFrame({
    'date': dates,
    'crude_oil_price': np.round(crude_oil, 2),
    'inflation_rate': np.round(inflation_rate, 2),
    'interest_rate': np.round(interest_rate, 2),
    'usd_index': np.round(usd_index, 2),
    'stock_market_index': np.round(stock_index, 2),
    'cpi': np.round(cpi, 2),
    'treasury_yield': np.round(treasury_yield, 2),
    'vix': np.round(vix, 2),
    'gold_price': np.round(gold_price, 2)
})

# Save to CSV
df.to_csv('/home/claude/gold-price-predictor/dataset/gold_price_data.csv', index=False)
print(f"Generated {len(df)} samples")
print(df.head(10))
print("\nDataset statistics:")
print(df.describe())
