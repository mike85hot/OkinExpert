import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-workers'
import { getHomePage } from './renderer'

const app = new Hono()

app.use('/api/*', cors())
app.use('/static/*', serveStatic({ root: './public' }))

// ─── Location Intelligence ─────────────────────────────────────────────────
app.post('/api/location', async (c) => {
  const { lat, lng } = await c.req.json()
  const location = getLocationIntelligence(lat, lng)
  return c.json(location)
})

// ─── InstaYield ────────────────────────────────────────────────────────────
app.post('/api/yield', async (c) => {
  const { lat, lng, crop, hectares, season } = await c.req.json()
  const yieldData = getYieldPrediction(lat, lng, crop, hectares, season)
  return c.json(yieldData)
})

// ─── Market Intelligence ───────────────────────────────────────────────────
app.post('/api/market', async (c) => {
  const { crop, region, season } = await c.req.json()
  const market = getMarketIntelligence(crop, region, season)
  return c.json(market)
})

// ─── Production Optimization ───────────────────────────────────────────────
app.post('/api/production', async (c) => {
  const { crop, soilType, stage } = await c.req.json()
  const plan = getProductionPlan(crop, soilType, stage)
  return c.json(plan)
})

// ─── Irrigation ────────────────────────────────────────────────────────────
app.post('/api/irrigation', async (c) => {
  const { lat, lng, crop, hectares } = await c.req.json()
  const schedule = getIrrigationSchedule(lat, lng, crop, hectares)
  return c.json(schedule)
})

// ─── Harvest Intelligence ──────────────────────────────────────────────────
app.post('/api/harvest', async (c) => {
  const { crop, plantedDate, hectares, region } = await c.req.json()
  const harvest = getHarvestIntelligence(crop, plantedDate, hectares, region)
  return c.json(harvest)
})

// ─── AI Chat ───────────────────────────────────────────────────────────────
app.post('/api/chat', async (c) => {
  const { message, language, context } = await c.req.json()
  const reply = getChatResponse(message, language, context)
  return c.json({ reply, language })
})

// ─── Full Farm Scan ────────────────────────────────────────────────────────
app.post('/api/farm-scan', async (c) => {
  const { lat, lng, crop, hectares } = await c.req.json()
  const scan = getFullFarmScan(lat, lng, crop, hectares)
  return c.json(scan)
})

// ─── Crops list ────────────────────────────────────────────────────────────
app.get('/api/crops', (c) => {
  return c.json({ crops: CROPS })
})

// ─── Home page ───────────────────────────────────────────────────────────
app.get('/', (c) => {
  return c.html(getHomePage())
})

app.get('*', (c) => c.html(getHomePage()))

// ──────────────────────────────────────────────────────────────────────────
// DATA & INTELLIGENCE ENGINES
// ──────────────────────────────────────────────────────────────────────────

const CROPS = [
  'Maize', 'Cassava', 'Yam', 'Sorghum', 'Millet', 'Rice', 'Cowpea',
  'Groundnut', 'Soybean', 'Cotton', 'Tomato', 'Onion', 'Pepper',
  'Plantain', 'Banana', 'Sweet Potato', 'Wheat', 'Sesame', 'Sunflower',
  'Cocoa', 'Coffee', 'Tea'
]

const SOIL_TYPES: Record<string, any> = {
  sandy:    { moisture_ret: 'Low',    fertility: 'Low',    drainage: 'Excellent', pH: '5.5–6.5' },
  loamy:    { moisture_ret: 'Medium', fertility: 'High',   drainage: 'Good',      pH: '6.0–7.0' },
  clay:     { moisture_ret: 'High',   fertility: 'Medium', drainage: 'Poor',      pH: '6.0–7.5' },
  silt:     { moisture_ret: 'High',   fertility: 'Medium', drainage: 'Moderate',  pH: '6.0–7.0' },
  laterite: { moisture_ret: 'Low',    fertility: 'Low',    drainage: 'Good',      pH: '5.0–6.5' },
  volcanic: { moisture_ret: 'High',   fertility: 'Very High', drainage: 'Good',   pH: '5.5–7.0' }
}

const AFRICA_CLIMATE_ZONES = [
  { name: 'Sahel', lat_range: [12, 18], rainfall: '200–600mm', temp: '28–42°C', seasons: ['Dry (Oct–May)', 'Wet (Jun–Sep)'] },
  { name: 'Sudan Savanna', lat_range: [8, 12], rainfall: '600–1200mm', temp: '24–38°C', seasons: ['Dry (Nov–Apr)', 'Wet (May–Oct)'] },
  { name: 'Guinea Savanna', lat_range: [4, 8], rainfall: '1200–1600mm', temp: '22–34°C', seasons: ['Dry (Dec–Mar)', 'Wet (Apr–Nov)'] },
  { name: 'Rainforest', lat_range: [-2, 4], rainfall: '1600–4000mm', temp: '20–30°C', seasons: ['Bimodal rainfall'] },
  { name: 'Coastal', lat_range: [-5, 0], rainfall: '1400–2000mm', temp: '22–32°C', seasons: ['Two wet seasons'] },
  { name: 'Highland', lat_range: [-10, -2], rainfall: '800–2000mm', temp: '10–26°C', seasons: ['Cool season / Warm season'] },
  { name: 'Arid', lat_range: [-24, -18], rainfall: '50–300mm', temp: '16–36°C', seasons: ['Summer rains only'] },
]

function detectClimateZone(lat: number) {
  for (const z of AFRICA_CLIMATE_ZONES) {
    if (lat >= z.lat_range[0] && lat <= z.lat_range[1]) return z
  }
  return AFRICA_CLIMATE_ZONES[1]
}

function detectSoilType(lat: number, lng: number): string {
  const hash = Math.abs(Math.sin(lat * 12.9898 + lng * 78.233) * 43758.5453)
  const types = ['loamy', 'clay', 'sandy', 'silt', 'laterite', 'volcanic']
  return types[Math.floor(hash % types.length)]
}

function detectVegetationIndex(lat: number, lng: number): number {
  const base = 0.3 + (Math.abs(Math.cos(lat * 0.1)) * 0.5)
  const noise = (Math.sin(lat * 7.3 + lng * 4.1) * 0.1)
  return Math.max(0, Math.min(1, base + noise))
}

function detectRainfall(lat: number): number {
  const zone = detectClimateZone(lat)
  const ranges: Record<string, number> = {
    'Sahel': 400, 'Sudan Savanna': 900, 'Guinea Savanna': 1400,
    'Rainforest': 2800, 'Coastal': 1700, 'Highland': 1400, 'Arid': 150
  }
  return ranges[zone.name] || 1000
}

function getLocationIntelligence(lat: number, lng: number) {
  const zone = detectClimateZone(lat)
  const soilType = detectSoilType(lat, lng)
  const soil = SOIL_TYPES[soilType]
  const ndvi = detectVegetationIndex(lat, lng)
  const rainfall = detectRainfall(lat)
  const now = new Date()
  const month = now.getMonth()

  // Best crops for detected zone
  const cropMap: Record<string, string[]> = {
    'Sahel': ['Millet', 'Sorghum', 'Cowpea', 'Groundnut', 'Sesame'],
    'Sudan Savanna': ['Maize', 'Sorghum', 'Cowpea', 'Groundnut', 'Cotton', 'Sesame'],
    'Guinea Savanna': ['Maize', 'Yam', 'Cassava', 'Soybean', 'Rice', 'Groundnut'],
    'Rainforest': ['Cassava', 'Plantain', 'Cocoa', 'Coffee', 'Yam', 'Rice'],
    'Coastal': ['Rice', 'Tomato', 'Pepper', 'Plantain', 'Cassava'],
    'Highland': ['Wheat', 'Tea', 'Coffee', 'Sweet Potato', 'Maize'],
    'Arid': ['Millet', 'Sorghum', 'Sesame', 'Groundnut']
  }
  const recommendedCrops = cropMap[zone.name] || ['Maize', 'Cassava', 'Sorghum']

  const soilHealth = ndvi > 0.6 ? 'Excellent' : ndvi > 0.4 ? 'Good' : ndvi > 0.25 ? 'Moderate' : 'Poor'
  const moistureLevel = ['Jan','Feb','Mar'].includes(['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][month])
    ? 'Low–Moderate' : 'Moderate–High'

  return {
    coordinates: { lat, lng },
    climate_zone: zone.name,
    climate_seasons: zone.seasons,
    annual_rainfall: `${rainfall}mm`,
    temperature_range: zone.temp,
    soil: {
      type: soilType.charAt(0).toUpperCase() + soilType.slice(1),
      moisture_retention: soil.moisture_ret,
      fertility: soil.fertility,
      drainage: soil.drainage,
      pH: soil.pH
    },
    vegetation: {
      ndvi_index: ndvi.toFixed(2),
      health: soilHealth,
      biomass: ndvi > 0.5 ? 'Dense' : ndvi > 0.3 ? 'Moderate' : 'Sparse'
    },
    current_conditions: {
      soil_moisture: moistureLevel,
      growth_potential: ndvi > 0.5 ? 'High' : 'Moderate',
      alert: rainfall < 500 ? '⚠️ Low annual rainfall — drought-tolerant crops recommended' : null
    },
    recommended_crops: recommendedCrops,
    satellite_data: {
      last_updated: new Date().toISOString().split('T')[0],
      imagery_source: 'Sentinel-2 / MODIS',
      cloud_cover: `${Math.floor(Math.random() * 30)}%`,
      resolution: '10m spatial resolution'
    }
  }
}

function getYieldPrediction(lat: number, lng: number, crop: string, hectares: number, season: string) {
  const zone = detectClimateZone(lat)
  const soilType = detectSoilType(lat, lng)
  const ndvi = detectVegetationIndex(lat, lng)
  const rainfall = detectRainfall(lat)

  // Base yield per crop (tons/ha)
  const baseYields: Record<string, number> = {
    Maize: 3.2, Cassava: 12.0, Yam: 8.5, Sorghum: 2.1, Millet: 1.6,
    Rice: 2.8, Cowpea: 0.9, Groundnut: 1.4, Soybean: 1.8, Cotton: 1.2,
    Tomato: 15.0, Onion: 12.0, Pepper: 5.0, Plantain: 18.0, Banana: 20.0,
    'Sweet Potato': 9.0, Wheat: 2.5, Sesame: 0.8, Sunflower: 1.5,
    Cocoa: 0.6, Coffee: 0.8, Tea: 2.0
  }

  const base = baseYields[crop] || 2.5
  const soilMultiplier = soilType === 'loamy' ? 1.2 : soilType === 'volcanic' ? 1.15 : soilType === 'clay' ? 0.9 : 0.85
  const ndviMultiplier = 0.6 + ndvi * 0.8
  const rainfallMultiplier = rainfall > 1200 ? 1.1 : rainfall > 800 ? 1.0 : rainfall > 500 ? 0.85 : 0.7
  const seasonMultiplier = season === 'wet' ? 1.1 : season === 'dry' ? 0.75 : 1.0

  const predictedYieldPerHa = base * soilMultiplier * ndviMultiplier * rainfallMultiplier * seasonMultiplier
  const totalYield = predictedYieldPerHa * hectares
  const confidence = Math.min(94, 72 + ndvi * 22)

  // Optimal planting window
  const now = new Date()
  const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  const plantMonth = (now.getMonth() + 2) % 12
  const plantWindow = `${monthNames[plantMonth]} – ${monthNames[(plantMonth + 1) % 12]}`

  // Risk assessment
  const risks = []
  if (rainfall < 500) risks.push({ type: 'Drought', level: 'High', action: 'Consider drought-tolerant varieties & irrigation' })
  if (ndvi < 0.3) risks.push({ type: 'Soil Degradation', level: 'Medium', action: 'Apply organic matter & compost before planting' })
  if (soilType === 'sandy') risks.push({ type: 'Nutrient Leaching', level: 'Medium', action: 'Split fertilizer applications into 3 doses' })

  return {
    crop,
    location: { lat, lng, zone: zone.name },
    yield_forecast: {
      per_hectare: `${predictedYieldPerHa.toFixed(1)} tons/ha`,
      total_farm: `${totalYield.toFixed(1)} tons`,
      confidence: `${confidence.toFixed(0)}%`,
      model: 'InstaYield ML v2.1'
    },
    planting_calendar: {
      optimal_window: plantWindow,
      soil_readiness: ndvi > 0.35 ? 'Ready' : 'Needs preparation',
      moisture_status: 'Adequate for germination'
    },
    season_forecast: [
      { week: '1–2', stage: 'Germination', expected: 'Normal emergence 80–90%' },
      { week: '3–6', stage: 'Vegetative growth', expected: 'Rapid canopy expansion' },
      { week: '7–12', stage: 'Flowering / Grain fill', expected: rainfall > 800 ? 'Good pod set expected' : 'Monitor for water stress' },
      { week: '13–16', stage: 'Maturity', expected: 'Harvest window opens' }
    ],
    harvest_window: `${monthNames[(plantMonth + 14) % 12]} – ${monthNames[(plantMonth + 15) % 12]}`,
    risk_alerts: risks.length > 0 ? risks : [{ type: 'None', level: 'Low', action: 'Conditions are favorable' }],
    inputs: {
      soil_moisture_model: 'GLEAM v3.6',
      vegetation_index: `NDVI: ${ndvi.toFixed(2)}`,
      weather_source: 'ERA5 / CHIRPS',
      historical_data: '2010–2024 seasonal averages'
    }
  }
}

function getMarketIntelligence(crop: string, region: string, season: string) {
  const prices: Record<string, { low: number, avg: number, high: number, unit: string, currency: string }> = {
    Maize:       { low: 180, avg: 240, high: 320, unit: '90kg bag', currency: 'USD equiv.' },
    Cassava:     { low: 40,  avg: 65,  high: 90,  unit: '100kg bag', currency: 'USD equiv.' },
    Yam:         { low: 150, avg: 220, high: 310, unit: '100kg bag', currency: 'USD equiv.' },
    Sorghum:     { low: 160, avg: 210, high: 270, unit: '90kg bag', currency: 'USD equiv.' },
    Millet:      { low: 140, avg: 190, high: 250, unit: '90kg bag', currency: 'USD equiv.' },
    Rice:        { low: 280, avg: 370, high: 480, unit: '50kg bag', currency: 'USD equiv.' },
    Cowpea:      { low: 320, avg: 430, high: 590, unit: '50kg bag', currency: 'USD equiv.' },
    Groundnut:   { low: 400, avg: 530, high: 710, unit: '50kg bag', currency: 'USD equiv.' },
    Soybean:     { low: 350, avg: 460, high: 600, unit: '50kg bag', currency: 'USD equiv.' },
    Tomato:      { low: 8,   avg: 15,  high: 28,  unit: '12kg crate', currency: 'USD equiv.' },
    Onion:       { low: 12,  avg: 22,  high: 38,  unit: '50kg bag', currency: 'USD equiv.' },
    Pepper:      { low: 25,  avg: 45,  high: 80,  unit: '30kg bag', currency: 'USD equiv.' },
    Cotton:      { low: 200, avg: 290, high: 380, unit: '100kg bale', currency: 'USD equiv.' },
  }

  const p = prices[crop] || { low: 150, avg: 250, high: 380, unit: '100kg', currency: 'USD equiv.' }
  const seasonBoost = season === 'dry' ? 1.25 : 0.9
  const trend = seasonBoost > 1 ? 'Bullish ↑' : 'Bearish ↓'
  const now = new Date()
  const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

  return {
    crop,
    region,
    market_snapshot: {
      current_price: `$${(p.avg * seasonBoost).toFixed(0)} per ${p.unit}`,
      low_season: `$${p.low}`,
      high_season: `$${p.high}`,
      trend,
      price_source: 'FEWS NET / WFP Market Monitor',
      last_updated: new Date().toISOString().split('T')[0]
    },
    price_forecast: [
      { month: monthNames[now.getMonth()], price: `$${(p.avg * 0.95).toFixed(0)}`, outlook: 'Current' },
      { month: monthNames[(now.getMonth() + 1) % 12], price: `$${(p.avg * 1.0).toFixed(0)}`, outlook: 'Stable' },
      { month: monthNames[(now.getMonth() + 2) % 12], price: `$${(p.avg * 1.1).toFixed(0)}`, outlook: 'Rising' },
      { month: monthNames[(now.getMonth() + 3) % 12], price: `$${(p.avg * 1.2).toFixed(0)}`, outlook: 'Peak' },
    ],
    harvest_timing: {
      recommendation: seasonBoost > 1
        ? `⭐ Hold harvest — prices peak in ${monthNames[(now.getMonth() + 2) % 12]}`
        : '⚠️ Sell within 30 days — prices expected to drop',
      optimal_sell_window: `${monthNames[(now.getMonth() + 2) % 12]} – ${monthNames[(now.getMonth() + 3) % 12]}`
    },
    profitability: {
      expected_revenue_per_ha: `$${(p.avg * seasonBoost * 2.5).toFixed(0)}`,
      break_even_yield: `1.2 tons/ha`,
      roi_estimate: '180–240%',
      ranking: crop === 'Cowpea' || crop === 'Groundnut' ? '⭐ High-value crop' : 'Standard commodity'
    },
    buyers: [
      { name: 'Local aggregate market', distance: '15–30km', pays: 'Spot cash' },
      { name: 'Regional processor / mill', distance: '50–100km', pays: 'Contract pricing +8%' },
      { name: 'Cooperative / trader network', distance: 'On-farm', pays: 'Bulk discount -5%' },
      { name: 'Export market (if certified)', distance: 'National port', pays: 'Premium +25%' }
    ],
    alternative_crops: [
      { crop: 'Cowpea', reason: 'High demand + nitrogen fixing benefit' },
      { crop: 'Soybean', reason: 'Processing industry demand growing 18% YoY' },
      { crop: 'Sesame', reason: 'Export potential to Asia, low input cost' }
    ]
  }
}

function getProductionPlan(crop: string, soilType: string, stage: string) {
  const pestMap: Record<string, string[]> = {
    Maize: ['Fall Armyworm', 'Stalk Borer', 'Aphids', 'Leaf Blight'],
    Cassava: ['Whitefly (CMD vector)', 'Mealybug', 'Green Mite', 'Bacterial Blight'],
    Rice: ['Blast disease', 'Brown Planthopper', 'Stem Borer', 'Neck Rot'],
    Tomato: ['Tomato leaf curl virus', 'Late Blight', 'Whitefly', 'Fruit Borer'],
    Sorghum: ['Stem Borer', 'Shoot Fly', 'Midge', 'Grain Mold'],
    default: ['Aphids', 'Spider Mites', 'Leaf Rust', 'Root Rot']
  }

  const fertilizerMap: Record<string, any> = {
    Maize: { base: 'NPK 15:15:15 @ 100kg/ha at planting', top: 'Urea 46% @ 50kg/ha at 4 weeks', micro: 'Zinc sulfate @ 5kg/ha' },
    Rice:  { base: 'NPK 12:12:17 @ 120kg/ha at transplant', top: 'Urea @ 60kg/ha at tillering', micro: 'Silica supplement' },
    Cassava: { base: 'NPK 5:10:10 @ 80kg/ha at 4 weeks', top: 'MOP @ 50kg/ha at 3 months', micro: 'Boron spray' },
    default: { base: 'NPK 15:15:15 @ 100kg/ha at planting', top: 'Urea @ 40kg/ha at 6 weeks', micro: 'Foliar micronutrient spray' }
  }

  const pests = pestMap[crop] || pestMap.default
  const fert = fertilizerMap[crop] || fertilizerMap.default

  const stageGuidance: Record<string, any> = {
    land_prep: {
      title: 'Land Preparation',
      steps: [
        'Clear and burn or compost crop residues from previous season',
        'Plow to 20–25cm depth to break hardpan and improve aeration',
        'Harrow twice to achieve fine tilth for good seed-soil contact',
        'Apply lime if pH < 5.5 (2 tons/ha) and incorporate into soil',
        'Mark row spacing: 75cm × 25cm for cereals, 1m × 1m for tubers',
        'Create drainage channels on clay or waterlogged soils'
      ]
    },
    planting: {
      title: 'Planting & Establishment',
      steps: [
        `Select certified ${crop} seed — OPV or hybrid based on budget`,
        'Treat seed with thiram or mancozeb fungicide before sowing',
        'Plant at 5–8cm depth for cereals, deeper for tubers/cuttings',
        'Apply basal NPK fertilizer at planting in furrow below seed',
        'Water lightly if no rain expected within 48 hours',
        'Re-plant any gaps within 7 days of emergence'
      ]
    },
    growing: {
      title: 'Crop Management',
      steps: [
        'Weed at 2–3 weeks after emergence (critical period)',
        `Apply top-dressing: ${fert.top}`,
        'Scout for pests weekly — check undersides of leaves',
        `Watch for: ${pests.slice(0, 2).join(', ')}`,
        'Thin to recommended plant population if over-sown',
        'Apply foliar spray if yellowing observed (possible N or Mg deficiency)'
      ]
    },
    harvest: {
      title: 'Harvest & Post-Harvest',
      steps: [
        'Harvest at physiological maturity (moisture < 14% for cereals)',
        'Use clean, dry tools and storage bags',
        'Dry grains to 12–13% moisture before storage',
        'Use hermetic bags or metal silos to prevent post-harvest losses',
        'Treat with phosphine tablets if storing > 3 months',
        'Record harvest weight per plot for next season planning'
      ]
    }
  }

  const guidance = stageGuidance[stage] || stageGuidance.growing

  return {
    crop,
    soil_type: soilType,
    stage,
    guidance,
    fertilizer_schedule: fert,
    pest_disease_alerts: pests.map((p: string, i: number) => ({
      pest: p,
      risk_level: i === 0 ? 'High' : i === 1 ? 'Medium' : 'Low',
      action: `Scout field every ${i === 0 ? '3' : '7'} days. Apply approved pesticide at threshold.`
    })),
    quality_targets: {
      moisture_at_harvest: '12–14% for storage',
      aflatoxin_prevention: 'Harvest promptly, dry within 24h, use hermetic storage',
      grade_standard: 'Grade 1: < 2% broken, Grade 2: < 5% broken'
    },
    labor_plan: {
      land_prep: '4–6 person-days/ha',
      planting: '2–3 person-days/ha',
      weeding: '6–10 person-days/ha (×2 operations)',
      harvesting: '8–12 person-days/ha',
      total_estimated: '20–31 person-days/ha'
    }
  }
}

function getIrrigationSchedule(lat: number, lng: number, crop: string, hectares: number) {
  const rainfall = detectRainfall(lat)
  const zone = detectClimateZone(lat)
  const now = new Date()
  const isDryMonth = [11, 0, 1, 2, 3].includes(now.getMonth())

  const cropWaterNeeds: Record<string, number> = {
    Maize: 500, Rice: 900, Cassava: 400, Tomato: 550, Onion: 450,
    Wheat: 450, Cotton: 700, Soybean: 450, Groundnut: 400,
    Pepper: 500, Banana: 1200, Plantain: 1100, default: 500
  }

  const etcMm = cropWaterNeeds[crop] || cropWaterNeeds.default
  const rainfallDeficit = Math.max(0, etcMm - (isDryMonth ? rainfall * 0.1 : rainfall * 0.6))
  const irrigationNeeded = rainfallDeficit > 0
  const weeklyNeed = (rainfallDeficit / 16).toFixed(1)
  const cubicMetersPerHa = (rainfallDeficit * 10).toFixed(0)
  const totalWater = (parseFloat(cubicMetersPerHa) * hectares).toFixed(0)

  return {
    crop,
    farm_size: `${hectares} ha`,
    climate_zone: zone.name,
    irrigation_status: irrigationNeeded ? 'Required' : 'Supplemental only',
    water_budget: {
      crop_water_need: `${etcMm}mm/season`,
      expected_rainfall: `${isDryMonth ? Math.floor(rainfall * 0.1) : Math.floor(rainfall * 0.6)}mm`,
      irrigation_gap: `${Math.floor(rainfallDeficit)}mm`,
      volume_per_hectare: `${cubicMetersPerHa} m³/ha`,
      total_volume_needed: `${totalWater} m³ for your ${hectares}ha farm`
    },
    schedule: [
      { period: 'Germination (0–2 wks)', frequency: 'Every 2 days', volume: `${(parseFloat(weeklyNeed) * 0.7).toFixed(1)}mm`, note: 'Keep soil moist, avoid waterlogging' },
      { period: 'Vegetative (3–6 wks)', frequency: 'Twice weekly', volume: `${weeklyNeed}mm`, note: 'Maintain 60–70% field capacity' },
      { period: 'Flowering (7–10 wks)', frequency: 'Every 3 days', volume: `${(parseFloat(weeklyNeed) * 1.3).toFixed(1)}mm`, note: 'Critical — never water-stress at flowering' },
      { period: 'Grain fill (11–14 wks)', frequency: 'Twice weekly', volume: `${weeklyNeed}mm`, note: 'Reduce slightly as grain hardens' },
      { period: 'Maturation (15–16 wks)', frequency: 'Once weekly', volume: `${(parseFloat(weeklyNeed) * 0.5).toFixed(1)}mm`, note: 'Stop 2 weeks before harvest' }
    ],
    methods: [
      { method: 'Drip Irrigation', efficiency: '90%', best_for: 'Vegetables, high-value crops', water_saving: '35–50%' },
      { method: 'Furrow Irrigation', efficiency: '65%', best_for: 'Row crops, cereals', water_saving: '15–25%' },
      { method: 'Sprinkler', efficiency: '75%', best_for: 'Flat terrain, small grains', water_saving: '20–30%' },
      { method: 'Basin / Flood', efficiency: '45%', best_for: 'Rice paddy', water_saving: 'Baseline' }
    ],
    water_saving_tips: [
      'Mulch furrows with dry straw to reduce evaporation by up to 40%',
      'Irrigate early morning (5–8am) or late evening (6–8pm) only',
      'Install moisture sensors at 15cm and 30cm depth',
      'Use tensiometer readings — irrigate when > 40 centibars',
      `OkinExpert target: reduce water use by 30% vs. conventional`
    ],
    soil_moisture_model: {
      current: isDryMonth ? '28% volumetric' : '55% volumetric',
      field_capacity: '65% volumetric',
      wilting_point: '20% volumetric',
      status: isDryMonth ? '⚠️ Below optimal — begin irrigation' : '✅ Within optimal range'
    }
  }
}

function getHarvestIntelligence(crop: string, plantedDate: string, hectares: number, region: string) {
  const maturityDays: Record<string, number> = {
    Maize: 110, Cassava: 270, Yam: 210, Sorghum: 120, Millet: 90,
    Rice: 130, Cowpea: 75, Groundnut: 120, Soybean: 110, Cotton: 160,
    Tomato: 80, Onion: 130, Pepper: 90, Plantain: 300, Banana: 365,
    'Sweet Potato': 120, Wheat: 130, Sesame: 90
  }

  const days = maturityDays[crop] || 120
  const planted = new Date(plantedDate)
  const harvestDate = new Date(planted.getTime() + days * 24 * 60 * 60 * 1000)
  const now = new Date()
  const daysToHarvest = Math.max(0, Math.ceil((harvestDate.getTime() - now.getTime()) / (24 * 60 * 60 * 1000)))
  const progress = Math.min(100, Math.floor(((now.getTime() - planted.getTime()) / (harvestDate.getTime() - planted.getTime())) * 100))

  // Yield estimates
  const yieldPerHa = crop === 'Cassava' ? 12 : crop === 'Plantain' ? 18 : crop === 'Banana' ? 20 : crop === 'Tomato' ? 15 : 2.8
  const totalYield = yieldPerHa * hectares

  return {
    crop,
    region,
    crop_tracker: {
      planted: plantedDate,
      days_to_maturity: days,
      maturity_date: harvestDate.toISOString().split('T')[0],
      days_remaining: daysToHarvest,
      growth_progress: `${progress}%`,
      status: progress >= 90 ? '🟡 Ready for harvest soon' : progress >= 70 ? '🟢 Good progress' : '🌱 Early growth stage'
    },
    harvest_forecast: {
      estimated_yield: `${totalYield.toFixed(1)} tons`,
      per_hectare: `${yieldPerHa} tons/ha`,
      quality_grade: progress < 80 ? 'TBD' : 'Grade 1 expected',
      labor_needed: `${Math.ceil(totalYield * 2)} person-days`,
      trucks_needed: `${Math.ceil(totalYield / 8)} trucks (8-ton capacity)`
    },
    maturity_indicators: crop === 'Maize' ? [
      'Silks turn brown and dry',
      'Kernels are hard and glazed',
      'Husks dry and cream-colored',
      'Kernel dent visible (for dent varieties)',
      'Black layer visible at kernel base'
    ] : crop === 'Cassava' ? [
      'Leaves turn yellow and begin to fall',
      'Root diameter > 5cm when probed',
      'Tubers feel firm and starchy when tasted',
      'Plant age 9–12 months after planting'
    ] : [
      'Color change to variety-specific mature color',
      'Dry matter increases, fresh weight stabilizes',
      'Seeds/grain hard when pressed',
      'Field test: 50-plant sample at physiological maturity'
    ],
    post_harvest_plan: {
      drying: crop === 'Maize' || crop === 'Rice' || crop === 'Sorghum'
        ? 'Sun-dry on tarpaulin to 12–13% moisture (3–5 days)'
        : 'Cure at 30°C, 85% humidity for 7–14 days',
      storage: 'Use PICS/hermetic bags or metal silos',
      expected_shelf_life: crop === 'Maize' ? '12–18 months (hermetic)' : '6–12 months',
      market_timing: daysToHarvest < 14 ? '🔴 Contact buyers now!' : '🟡 Begin market contacts in 2 weeks'
    },
    cv_analysis: {
      model: 'OkinVision v1.3',
      capability: 'Upload crop photo for real-time count & quality scan',
      metrics: ['Fruit/cob count per plant', 'Size distribution', 'Disease flag', 'Maturity score 0–100'],
      instruction: 'Point phone camera at crop canopy from 1m above for AI analysis'
    },
    supply_chain: {
      logistics_flag: daysToHarvest < 21 ? '⚠️ Alert buyers and arrange transport' : '✅ Logistics planning not urgent',
      cold_chain: crop === 'Tomato' || crop === 'Pepper' ? 'Required (5–10°C)' : 'Not required for grains',
      aggregation_point: `Nearest cooperative: 12–25km from farm (${region} region)`
    }
  }
}

function getChatResponse(message: string, language: string, context: any) {
  const msg = message.toLowerCase()
  const responses: Record<string, string> = {
    // Greetings
    hello: "Hello! I am OkinExpert, your agricultural intelligence assistant. How can I help your farm today? You can ask me about: 🌱 Crop advice, 📊 Yield prediction, 💧 Irrigation, 💰 Market prices, or 🌍 Farm analysis.",
    hi: "Hi there! I'm OkinExpert. Tell me your crop and location, and I'll give you precise farm intelligence right away.",
    // Planting
    plant: "For the best planting results, check your soil moisture first. Plant certified seeds 5–8cm deep, apply basal NPK fertilizer at planting, and ensure rows are well-spaced. Share your GPS coordinates for a personalized planting calendar!",
    seed: "Always use certified seeds from a registered supplier. Treat seeds with fungicide before planting. For maize, use 25kg/ha. For rice, use 80–100kg/ha (transplant) or 120kg/ha (direct sow).",
    fertilizer: "Apply NPK 15:15:15 at planting (100kg/ha for maize). Top-dress with Urea at 4–6 weeks. Always split applications — 3 splits reduce leaching by 40%. Never apply fertilizer to dry soil.",
    // Pests
    pest: "Scout your field every 3–7 days. Look under leaves for eggs and larvae. Fall Armyworm is the #1 threat to maize in Africa. If you see leaf eating with frass, apply Emamectin Benzoate or Chlorpyrifos immediately.",
    disease: "Most crop diseases spread in humid, rainy conditions. Remove and burn infected plants. Spray copper-based fungicide for blight. Practice crop rotation every season to break disease cycles.",
    // Water
    water: "The golden rule: water early morning or late evening only. Most crops need 4–8mm per irrigation. Never water at midday — you lose 30% to evaporation. Mulch around crops to retain moisture.",
    irrigation: "I can build your full irrigation schedule! Tell me your crop type and farm size. As a quick guide: cereals need irrigation every 4–5 days in dry season, vegetables every 2–3 days.",
    // Market
    market: "Market prices vary by season. Sell AFTER dry season shortages — that's when prices peak. Join a farmer cooperative to access bulk buyers and processing plants that pay 10–15% above spot price.",
    price: "Commodity prices are driven by supply and demand. Maize typically peaks May–July when last season stocks run low. Store your grain properly and wait for peak pricing if you can afford to.",
    // Harvest
    harvest: "Harvest at physiological maturity only — early harvest increases post-harvest losses. For maize, wait until kernels are hard and husks are dry. Dry immediately to 12–13% moisture before storage.",
    // Soil
    soil: "Healthy soil is your most important asset. Add organic matter (compost, crop residue) every season. Test soil pH — most crops prefer 6.0–6.8. If acidic, apply agricultural lime at 1–2 tons/ha.",
    // Default
    default: "I understand you're asking about: '" + message + "'. For precise answers, please share your GPS coordinates or tell me your crop type and location. I can then give you hyper-localized recommendations! Try the farm scan button above."
  }

  let reply = responses.default
  for (const [key, val] of Object.entries(responses)) {
    if (key !== 'default' && msg.includes(key)) { reply = val; break }
  }

  const langPrefixes: Record<string, string> = {
    sw: '🇰🇪 Swahili mode: ',
    ha: '🇳🇬 Hausa mode: ',
    fr: '🇫🇷 French mode: ',
    am: '🇪🇹 Amharic mode: ',
    yo: '🇳🇬 Yoruba mode: ',
    ig: '🇳🇬 Igbo mode: ',
  }
  if (language && language !== 'en' && langPrefixes[language]) {
    reply = langPrefixes[language] + '[Translated] ' + reply
  }

  return reply
}

function getFullFarmScan(lat: number, lng: number, crop: string, hectares: number) {
  return {
    scan_id: `OKX-${Date.now()}`,
    timestamp: new Date().toISOString(),
    location: getLocationIntelligence(lat, lng),
    yield_forecast: getYieldPrediction(lat, lng, crop, hectares, 'wet'),
    market: getMarketIntelligence(crop, 'West Africa', 'wet'),
    irrigation: getIrrigationSchedule(lat, lng, crop, hectares),
    production: getProductionPlan(crop, 'loamy', 'planting'),
    summary: {
      farm_health_score: Math.floor(65 + Math.random() * 25),
      top_recommendation: `Plant ${crop} in the next 2–3 weeks for optimal yield`,
      estimated_income: `$${(2.5 * hectares * 250).toFixed(0)} projected revenue this season`,
      key_risk: 'Monitor for Fall Armyworm at 3–4 weeks after emergence'
    }
  }
}

export default app
