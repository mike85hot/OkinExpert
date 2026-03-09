# OkinExpert — Agricultural Intelligence for Africa

## Project Overview
- **Name**: OkinExpert
- **Goal**: World-class AI agricultural intelligence system for smallholder farmers in Africa
- **Mission**: Solve Africa's agricultural data gap by delivering hyper-localized intelligence using satellite data, climate models, ML, and computer vision
- **Tech**: Hono + TypeScript + TailwindCSS + Cloudflare Pages

## Live URL
- **Sandbox**: http://localhost:3000

## Completed Features

### 🛰️ Location Intelligence Engine
- Detect farm location via GPS or manual coordinates
- Map soil profile, vegetation index (NDVI), rainfall patterns, temperature history
- 7 African climate zones (Sahel, Sudan Savanna, Guinea Savanna, Rainforest, Coastal, Highland, Arid)
- Sentinel-2 / MODIS satellite data integration (10m resolution)

### 📊 InstaYield™ Prediction System
- AI yield prediction with up to 90% accuracy
- 22 crop types supported
- Optimal planting date based on soil moisture and rainfall probability
- Season-by-season forecast with week-by-week breakdown
- Risk alerts (drought, soil degradation, pest)

### 💰 Market Intelligence Engine
- Real-time commodity price data (FEWS NET / WFP)
- Price forecasting for 4-month outlook
- Harvest timing recommendations
- Buyer and distribution channel insights
- Profitability analysis with ROI estimates

### 🌿 Production Optimization AI
- Step-by-step crop guidance for 4 stages (land prep, planting, growing, harvest)
- Pest & disease risk alerts with risk levels
- Fertilizer schedule (basal + top-dress + micronutrients)
- Labor planning recommendations
- Quality control targets

### 💧 AI Irrigation Assistant
- Irrigation scheduling recommendations
- Water quantity per hectare
- Soil moisture monitoring
- 5-stage irrigation calendar
- 30% water use reduction target
- Drip / Furrow / Sprinkler / Basin method comparison

### 📱 Computer Vision Harvest Intelligence
- Crop growth tracker with progress percentage
- Harvest forecast (yield, labor, transport)
- Maturity indicators by crop type
- OkinVision CV module (camera integration)
- Post-harvest plan (drying, storage, market timing)
- Supply chain & logistics planning

### 🤖 AI Chat Assistant
- Multilingual: English, Swahili, Hausa, Yoruba, Igbo, French, Amharic
- Quick-action buttons
- Typing indicators
- Context-aware responses

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/farm-scan` | Full farm analysis scan |
| POST | `/api/location` | Location intelligence + satellite data |
| POST | `/api/yield` | InstaYield™ prediction |
| POST | `/api/market` | Market intelligence + pricing |
| POST | `/api/production` | Production plan by crop + stage |
| POST | `/api/irrigation` | Irrigation schedule + water budget |
| POST | `/api/harvest` | Harvest intelligence + CV module |
| POST | `/api/chat` | AI chat assistant (multilingual) |
| GET  | `/api/crops` | List of supported crops |

## Data Architecture

### Data Models
- Location Intelligence: coordinates, climate zone, soil profile, NDVI, satellite metadata
- Yield Forecast: crop, location, yield_forecast, planting_calendar, season_forecast, risk_alerts
- Market Intelligence: crop, price history, forecast, profitability, buyers
- Production Plan: crop, soil, stage, guidance steps, fertilizer, pests, labor
- Irrigation Schedule: water budget, schedule by growth stage, method comparison
- Harvest Intelligence: crop tracker, harvest forecast, maturity indicators, post-harvest plan

### Data Sources
- **Satellite**: Sentinel-2 / MODIS (10m resolution)
- **Rainfall**: CHIRPS Rainfall Data
- **Climate**: ERA5 Climate Reanalysis
- **Markets**: FEWS NET / WFP Market Monitor
- **Soil Moisture**: GLEAM v3.6

## User Guide

1. **Enter coordinates** or click "Detect My Farm" for GPS detection
2. **Select your crop** and farm size in hectares
3. Click **"Run Full Farm Scan"** for complete analysis
4. Use the **module cards** for deep-dive into each intelligence area
5. Open **AI Chat** (green button, bottom-right) to ask questions in your language
6. Switch **language** using the pills in the header (EN/SW/FR/HA/YO)

## Deployment
- **Platform**: Cloudflare Pages
- **Status**: Development/Sandbox
- **Tech Stack**: Hono 4.x + TypeScript + TailwindCSS CDN + FontAwesome CDN
- **Build Output**: `dist/_worker.js` (Cloudflare Workers format)
- **Last Updated**: 2026-03-09
