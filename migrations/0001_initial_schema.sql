-- OkinExpert Database Schema
-- Migration 001: Initial schema

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  phone TEXT,
  country TEXT DEFAULT 'Nigeria',
  language TEXT DEFAULT 'en',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  last_login DATETIME,
  is_active INTEGER DEFAULT 1
);

-- Farms table (each user can have multiple farms)
CREATE TABLE IF NOT EXISTS farms (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  name TEXT NOT NULL,
  lat REAL NOT NULL,
  lng REAL NOT NULL,
  hectares REAL DEFAULT 1.0,
  primary_crop TEXT,
  soil_type TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  last_scanned DATETIME,
  scan_interval_hours INTEGER DEFAULT 24,
  auto_scan INTEGER DEFAULT 1,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Farm scans (historical scan results per farm)
CREATE TABLE IF NOT EXISTS farm_scans (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  farm_id INTEGER NOT NULL,
  user_id INTEGER NOT NULL,
  scanned_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  climate_zone TEXT,
  soil_type TEXT,
  ndvi REAL,
  vegetation_health TEXT,
  land_use TEXT,
  crop_detected TEXT,
  growth_stage TEXT,
  rainfall_mm REAL,
  temperature_c REAL,
  humidity_pct REAL,
  wind_speed REAL,
  soil_moisture REAL,
  yield_forecast_per_ha REAL,
  market_price TEXT,
  raw_data TEXT,
  FOREIGN KEY (farm_id) REFERENCES farms(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Alerts table
CREATE TABLE IF NOT EXISTS alerts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  farm_id INTEGER NOT NULL,
  alert_type TEXT NOT NULL,
  severity TEXT DEFAULT 'info',
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  is_read INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (farm_id) REFERENCES farms(id) ON DELETE CASCADE
);

-- Sessions table (JWT token store)
CREATE TABLE IF NOT EXISTS sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  token_hash TEXT NOT NULL,
  expires_at DATETIME NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_farms_user_id ON farms(user_id);
CREATE INDEX IF NOT EXISTS idx_scans_farm_id ON farm_scans(farm_id);
CREATE INDEX IF NOT EXISTS idx_scans_user_id ON farm_scans(user_id);
CREATE INDEX IF NOT EXISTS idx_alerts_user_id ON alerts(user_id);
CREATE INDEX IF NOT EXISTS idx_alerts_unread ON alerts(user_id, is_read);
CREATE INDEX IF NOT EXISTS idx_sessions_token ON sessions(token_hash);
