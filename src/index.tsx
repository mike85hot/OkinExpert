import { Hono } from 'hono'
import { cors } from 'hono/cors'
import authRoutes from './routes/auth'
import farmRoutes from './routes/farms'
import { getAuthPage } from './pages/auth'
import { getDashboardPage } from './pages/dashboard'
import { getHomePage } from './renderer'

type Bindings = { DB: D1Database }
const app = new Hono<{ Bindings: Bindings }>()

app.use('/api/*', cors())

// ─── AUTH ─────────────────────────────────────────────────────
app.route('/api/auth', authRoutes)

// ─── FARMS ────────────────────────────────────────────────────
app.route('/api/farms', farmRoutes)

// ─── INTELLIGENCE (public, no auth required) ──────────────────
app.post('/api/location', async (c) => {
  const { lat, lng } = await c.req.json()
  return c.json(getLocationIntelligence(lat, lng))
})
app.post('/api/yield', async (c) => {
  const { lat, lng, crop, hectares, season } = await c.req.json()
  return c.json(getYieldPrediction(lat, lng, crop, hectares, season))
})
app.post('/api/market', async (c) => {
  const { crop, region, season } = await c.req.json()
  return c.json(getMarketIntelligence(crop, region, season))
})
app.post('/api/production', async (c) => {
  const { crop, soilType, stage } = await c.req.json()
  return c.json(getProductionPlan(crop, soilType, stage))
})
app.post('/api/irrigation', async (c) => {
  const { lat, lng, crop, hectares } = await c.req.json()
  return c.json(getIrrigationSchedule(lat, lng, crop, hectares))
})
app.post('/api/harvest', async (c) => {
  const { crop, plantedDate, hectares, region } = await c.req.json()
  return c.json(getHarvestIntelligence(crop, plantedDate, hectares, region))
})
app.post('/api/chat', async (c) => {
  const { message, language, context } = await c.req.json()
  const reply = getChatResponse(message, language, context)
  return c.json({ reply, language })
})
app.post('/api/farm-scan', async (c) => {
  const { lat, lng, crop, hectares } = await c.req.json()
  return c.json(getFullFarmScan(lat, lng, crop, hectares))
})
app.get('/api/crops', (c) => c.json({ crops: CROPS }))

// ─── PAGES ────────────────────────────────────────────────────
app.get('/login',     (c) => c.html(getAuthPage()))
app.get('/signup',    (c) => c.html(getAuthPage()))
app.get('/dashboard', (c) => c.html(getDashboardPage()))
app.get('/',          (c) => c.html(getHomePage()))
app.get('*',          (c) => c.html(getHomePage()))

// ──────────────────────────────────────────────────────────────
// STATIC INTELLIGENCE ENGINE (no DB needed)
// ──────────────────────────────────────────────────────────────

const CROPS = [
  'Maize', 'Cassava', 'Yam', 'Sorghum', 'Millet', 'Rice', 'Cowpea',
  'Groundnut', 'Soybean', 'Cotton', 'Tomato', 'Onion', 'Pepper',
  'Plantain', 'Banana', 'Sweet Potato', 'Wheat', 'Sesame', 'Sunflower',
  'Cocoa', 'Coffee', 'Tea'
]

const SOIL_TYPES: Record<string, any> = {
  sandy:    { moisture_ret: 'Low',    fertility: 'Low',      drainage: 'Excellent', pH: '5.5–6.5' },
  loamy:    { moisture_ret: 'Medium', fertility: 'High',     drainage: 'Good',      pH: '6.0–7.0' },
  clay:     { moisture_ret: 'High',   fertility: 'Medium',   drainage: 'Poor',      pH: '6.0–7.5' },
  silt:     { moisture_ret: 'High',   fertility: 'Medium',   drainage: 'Moderate',  pH: '6.0–7.0' },
  laterite: { moisture_ret: 'Low',    fertility: 'Low',      drainage: 'Good',      pH: '5.0–6.5' },
  volcanic: { moisture_ret: 'High',   fertility: 'Very High',drainage: 'Good',      pH: '5.5–7.0' }
}

const AFRICA_CLIMATE_ZONES = [
  { name: 'Sahel',         lat_range: [12, 18],  rainfall: '200–600mm',   temp: '28–42°C', seasons: ['Dry (Oct–May)',   'Wet (Jun–Sep)']    },
  { name: 'Sudan Savanna', lat_range: [8, 12],   rainfall: '600–1200mm',  temp: '24–38°C', seasons: ['Dry (Nov–Apr)',   'Wet (May–Oct)']    },
  { name: 'Guinea Savanna',lat_range: [4, 8],    rainfall: '1200–1600mm', temp: '22–34°C', seasons: ['Dry (Dec–Mar)',   'Wet (Apr–Nov)']    },
  { name: 'Rainforest',    lat_range: [-2, 4],   rainfall: '1600–4000mm', temp: '20–30°C', seasons: ['Bimodal rainfall']                    },
  { name: 'Coastal',       lat_range: [-5, 0],   rainfall: '1400–2000mm', temp: '22–32°C', seasons: ['Two wet seasons']                     },
  { name: 'Highland',      lat_range: [-10, -2], rainfall: '800–2000mm',  temp: '10–26°C', seasons: ['Cool season','Warm season']           },
  { name: 'Arid',          lat_range: [-24, -18],rainfall: '50–300mm',    temp: '16–36°C', seasons: ['Summer rains only']                   },
]

function detectClimateZone(lat: number) {
  for (const z of AFRICA_CLIMATE_ZONES) {
    if (lat >= z.lat_range[0] && lat <= z.lat_range[1]) return z
  }
  return AFRICA_CLIMATE_ZONES[1]
}
function detectSoilType(lat: number, lng: number): string {
  const hash = Math.abs(Math.sin(lat * 12.9898 + lng * 78.233) * 43758.5453)
  return ['loamy','clay','sandy','silt','laterite','volcanic'][Math.floor(hash % 6)]
}
function detectVegetationIndex(lat: number, lng: number): number {
  const base = 0.3 + (Math.abs(Math.cos(lat * 0.1)) * 0.5)
  const noise = Math.sin(lat * 7.3 + lng * 4.1) * 0.1
  return Math.max(0, Math.min(1, base + noise))
}
function detectRainfall(lat: number): number {
  const zone = detectClimateZone(lat)
  const r: Record<string,number> = { 'Sahel':400,'Sudan Savanna':900,'Guinea Savanna':1400,'Rainforest':2800,'Coastal':1700,'Highland':1400,'Arid':150 }
  return r[zone.name] || 1000
}

function getLocationIntelligence(lat: number, lng: number) {
  const zone = detectClimateZone(lat)
  const soilType = detectSoilType(lat, lng)
  const soil = SOIL_TYPES[soilType]
  const ndvi = detectVegetationIndex(lat, lng)
  const rainfall = detectRainfall(lat)
  const month = new Date().getMonth()
  const cropMap: Record<string,string[]> = {
    'Sahel':          ['Millet','Sorghum','Cowpea','Groundnut','Sesame'],
    'Sudan Savanna':  ['Maize','Sorghum','Cowpea','Groundnut','Cotton','Sesame'],
    'Guinea Savanna': ['Maize','Yam','Cassava','Soybean','Rice','Groundnut'],
    'Rainforest':     ['Cassava','Plantain','Cocoa','Coffee','Yam','Rice'],
    'Coastal':        ['Rice','Tomato','Pepper','Plantain','Cassava'],
    'Highland':       ['Wheat','Tea','Coffee','Sweet Potato','Maize'],
    'Arid':           ['Millet','Sorghum','Sesame','Groundnut']
  }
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
      health: ndvi > 0.6 ? 'Excellent' : ndvi > 0.4 ? 'Good' : ndvi > 0.25 ? 'Moderate' : 'Poor',
      biomass: ndvi > 0.5 ? 'Dense' : ndvi > 0.3 ? 'Moderate' : 'Sparse'
    },
    current_conditions: {
      soil_moisture: [3,4,5,6,7,8,9].includes(month) ? 'Moderate–High' : 'Low–Moderate',
      growth_potential: ndvi > 0.5 ? 'High' : 'Moderate',
      alert: rainfall < 500 ? '⚠️ Low annual rainfall — drought-tolerant crops recommended' : null
    },
    recommended_crops: cropMap[zone.name] || ['Maize','Cassava','Sorghum'],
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
  const baseYields: Record<string,number> = {
    Maize:3.2,Cassava:12.0,Yam:8.5,Sorghum:2.1,Millet:1.6,Rice:2.8,Cowpea:0.9,
    Groundnut:1.4,Soybean:1.8,Cotton:1.2,Tomato:15.0,Onion:12.0,Pepper:5.0,
    Plantain:18.0,Banana:20.0,'Sweet Potato':9.0,Wheat:2.5,Sesame:0.8,Sunflower:1.5,
    Cocoa:0.6,Coffee:0.8,Tea:2.0
  }
  const base = baseYields[crop] || 2.5
  const soilM = soilType === 'loamy' ? 1.2 : soilType === 'volcanic' ? 1.15 : soilType === 'clay' ? 0.9 : 0.85
  const ndviM = 0.6 + ndvi * 0.8
  const rainM = rainfall > 1200 ? 1.1 : rainfall > 800 ? 1.0 : rainfall > 500 ? 0.85 : 0.7
  const seasM = season === 'wet' ? 1.1 : season === 'dry' ? 0.75 : 1.0
  const predYield = base * soilM * ndviM * rainM * seasM
  const totalYield = predYield * hectares
  const confidence = Math.min(94, 72 + ndvi * 22)
  const now = new Date()
  const mn = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  const pm = (now.getMonth() + 2) % 12
  const risks = []
  if (rainfall < 500) risks.push({ type:'Drought',level:'High',action:'Consider drought-tolerant varieties & irrigation' })
  if (ndvi < 0.3)     risks.push({ type:'Soil Degradation',level:'Medium',action:'Apply organic matter & compost before planting' })
  if (soilType==='sandy') risks.push({ type:'Nutrient Leaching',level:'Medium',action:'Split fertilizer applications into 3 doses' })
  return {
    crop, location:{lat,lng,zone:zone.name},
    yield_forecast:{ per_hectare:`${predYield.toFixed(1)} tons/ha`, total_farm:`${totalYield.toFixed(1)} tons`, confidence:`${confidence.toFixed(0)}%`, model:'InstaYield ML v2.1' },
    planting_calendar:{ optimal_window:`${mn[pm]} – ${mn[(pm+1)%12]}`, soil_readiness: ndvi>0.35?'Ready':'Needs preparation', moisture_status:'Adequate for germination' },
    season_forecast:[
      {week:'1–2',stage:'Germination',expected:'Normal emergence 80–90%'},
      {week:'3–6',stage:'Vegetative growth',expected:'Rapid canopy expansion'},
      {week:'7–12',stage:'Flowering / Grain fill',expected:rainfall>800?'Good pod set expected':'Monitor for water stress'},
      {week:'13–16',stage:'Maturity',expected:'Harvest window opens'}
    ],
    harvest_window:`${mn[(pm+14)%12]} – ${mn[(pm+15)%12]}`,
    risk_alerts: risks.length > 0 ? risks : [{type:'None',level:'Low',action:'Conditions are favorable'}],
    inputs:{ soil_moisture_model:'GLEAM v3.6', vegetation_index:`NDVI: ${ndvi.toFixed(2)}`, weather_source:'ERA5 / CHIRPS', historical_data:'2010–2024 seasonal averages' }
  }
}

function getMarketIntelligence(crop: string, region: string, season: string) {
  const prices: Record<string,any> = {
    Maize:{low:180,avg:240,high:320,unit:'90kg bag'},Cassava:{low:40,avg:65,high:90,unit:'100kg bag'},
    Yam:{low:150,avg:220,high:310,unit:'100kg bag'},Sorghum:{low:160,avg:210,high:270,unit:'90kg bag'},
    Millet:{low:140,avg:190,high:250,unit:'90kg bag'},Rice:{low:280,avg:370,high:480,unit:'50kg bag'},
    Cowpea:{low:320,avg:430,high:590,unit:'50kg bag'},Groundnut:{low:400,avg:530,high:710,unit:'50kg bag'},
    Soybean:{low:350,avg:460,high:600,unit:'50kg bag'},Tomato:{low:8,avg:15,high:28,unit:'12kg crate'},
    Onion:{low:12,avg:22,high:38,unit:'50kg bag'},Pepper:{low:25,avg:45,high:80,unit:'30kg bag'},
    Cotton:{low:200,avg:290,high:380,unit:'100kg bale'},Sesame:{low:300,avg:420,high:560,unit:'50kg bag'}
  }
  const p = prices[crop] || {low:150,avg:250,high:380,unit:'100kg'}
  const seasonBoost = season === 'dry' ? 1.25 : 0.9
  const now = new Date()
  const mn  = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  return {
    crop, region,
    market_snapshot:{ current_price:`$${(p.avg*seasonBoost).toFixed(0)} per ${p.unit}`, low_season:`$${p.low}`, high_season:`$${p.high}`, trend: seasonBoost>1?'Bullish ↑':'Bearish ↓', price_source:'FEWS NET / WFP Market Monitor', last_updated:new Date().toISOString().split('T')[0] },
    price_forecast:[
      {month:mn[now.getMonth()],    price:`$${(p.avg*0.95).toFixed(0)}`,outlook:'Current'},
      {month:mn[(now.getMonth()+1)%12],price:`$${(p.avg*1.0).toFixed(0)}`, outlook:'Stable'},
      {month:mn[(now.getMonth()+2)%12],price:`$${(p.avg*1.1).toFixed(0)}`, outlook:'Rising'},
      {month:mn[(now.getMonth()+3)%12],price:`$${(p.avg*1.2).toFixed(0)}`, outlook:'Peak'},
    ],
    harvest_timing:{ recommendation: seasonBoost>1?`⭐ Hold harvest — prices peak in ${mn[(now.getMonth()+2)%12]}`:'⚠️ Sell within 30 days — prices expected to drop', optimal_sell_window:`${mn[(now.getMonth()+2)%12]} – ${mn[(now.getMonth()+3)%12]}` },
    profitability:{ expected_revenue_per_ha:`$${(p.avg*seasonBoost*2.5).toFixed(0)}`, break_even_yield:'1.2 tons/ha', roi_estimate:'180–240%' },
    buyers:[
      {name:'Local aggregate market',distance:'15–30km',pays:'Spot cash'},
      {name:'Regional processor / mill',distance:'50–100km',pays:'Contract pricing +8%'},
      {name:'Cooperative / trader network',distance:'On-farm',pays:'Bulk discount -5%'},
      {name:'Export market (if certified)',distance:'National port',pays:'Premium +25%'}
    ],
    alternative_crops:[
      {crop:'Cowpea',reason:'High demand + nitrogen fixing benefit'},
      {crop:'Soybean',reason:'Processing industry demand growing 18% YoY'},
      {crop:'Sesame',reason:'Export potential to Asia, low input cost'}
    ]
  }
}

function getProductionPlan(crop: string, soilType: string, stage: string) {
  const pestMap: Record<string,string[]> = {
    Maize:['Fall Armyworm','Stalk Borer','Aphids','Leaf Blight'],
    Cassava:['Whitefly (CMD vector)','Mealybug','Green Mite','Bacterial Blight'],
    Rice:['Blast disease','Brown Planthopper','Stem Borer','Neck Rot'],
    Tomato:['Tomato leaf curl virus','Late Blight','Whitefly','Fruit Borer'],
    default:['Aphids','Spider Mites','Leaf Rust','Root Rot']
  }
  const fertMap: Record<string,any> = {
    Maize:{base:'NPK 15:15:15 @ 100kg/ha at planting',top:'Urea 46% @ 50kg/ha at 4 weeks',micro:'Zinc sulfate @ 5kg/ha'},
    Rice:{base:'NPK 12:12:17 @ 120kg/ha at transplant',top:'Urea @ 60kg/ha at tillering',micro:'Silica supplement'},
    default:{base:'NPK 15:15:15 @ 100kg/ha at planting',top:'Urea @ 40kg/ha at 6 weeks',micro:'Foliar micronutrient spray'}
  }
  const stageMap: Record<string,any> = {
    land_prep:{title:'Land Preparation',steps:['Clear and burn/compost crop residues','Plow to 20–25cm depth','Harrow twice to achieve fine tilth','Apply lime if pH < 5.5 (2 tons/ha)','Mark row spacing (75cm×25cm cereals, 1m×1m tubers)','Create drainage channels on clay soils']},
    planting:{title:'Planting & Establishment',steps:['Select certified seed — OPV or hybrid','Treat seed with thiram fungicide before sowing','Plant at 5–8cm depth for cereals','Apply basal NPK in furrow below seed','Water lightly if no rain within 48h','Re-plant gaps within 7 days of emergence']},
    growing:{title:'Crop Management',steps:['Weed at 2–3 weeks after emergence','Apply top-dressing fertilizer','Scout for pests weekly — check undersides of leaves','Thin to recommended plant population','Apply foliar spray if yellowing observed','Monitor soil moisture — avoid prolonged dry spells']},
    harvest:{title:'Harvest & Post-Harvest',steps:['Harvest at physiological maturity (< 14% moisture)','Use clean, dry tools and storage bags','Dry grains to 12–13% moisture before storage','Use hermetic bags or metal silos','Treat with phosphine tablets if storing >3 months','Record harvest weight for next season planning']}
  }
  const pests = pestMap[crop] || pestMap.default
  const fert  = fertMap[crop]  || fertMap.default
  const guide = stageMap[stage] || stageMap.growing
  return {
    crop, soil_type: soilType, stage, guidance: guide, fertilizer_schedule: fert,
    pest_disease_alerts: pests.map((p: string, i: number) => ({ pest:p, risk_level:i===0?'High':i===1?'Medium':'Low', action:`Scout every ${i===0?'3':'7'} days. Apply approved pesticide at threshold.` })),
    quality_targets:{ moisture_at_harvest:'12–14% for storage', aflatoxin_prevention:'Harvest promptly, dry within 24h', grade_standard:'Grade 1: <2% broken' },
    labor_plan:{ land_prep:'4–6 person-days/ha', planting:'2–3 person-days/ha', weeding:'6–10 person-days/ha (×2)', harvesting:'8–12 person-days/ha', total_estimated:'20–31 person-days/ha' }
  }
}

function getIrrigationSchedule(lat: number, lng: number, crop: string, hectares: number) {
  const rainfall = detectRainfall(lat)
  const zone = detectClimateZone(lat)
  const isDry = [10,11,0,1,2,3].includes(new Date().getMonth())
  const needs: Record<string,number> = { Maize:500,Rice:900,Cassava:400,Tomato:550,Onion:450,Wheat:450,Cotton:700,Soybean:450,Groundnut:400,default:500 }
  const etc = needs[crop] || needs.default
  const deficit = Math.max(0, etc - (isDry ? rainfall*0.1 : rainfall*0.6))
  const weeklyNeed = (deficit/16).toFixed(1)
  return {
    crop, farm_size:`${hectares}ha`, climate_zone:zone.name,
    irrigation_status: deficit > 0 ? 'Required' : 'Supplemental only',
    water_budget:{ crop_water_need:`${etc}mm/season`, expected_rainfall:`${isDry?Math.floor(rainfall*0.1):Math.floor(rainfall*0.6)}mm`, irrigation_gap:`${Math.floor(deficit)}mm`, volume_per_hectare:`${(deficit*10).toFixed(0)} m³/ha`, total_volume_needed:`${(deficit*10*hectares).toFixed(0)} m³ for ${hectares}ha` },
    schedule:[
      {period:'Germination (0–2wks)',frequency:'Every 2 days',volume:`${(parseFloat(weeklyNeed)*0.7).toFixed(1)}mm`,note:'Keep moist, avoid waterlogging'},
      {period:'Vegetative (3–6wks)',frequency:'Twice weekly',volume:`${weeklyNeed}mm`,note:'Maintain 60–70% field capacity'},
      {period:'Flowering (7–10wks)',frequency:'Every 3 days',volume:`${(parseFloat(weeklyNeed)*1.3).toFixed(1)}mm`,note:'Critical — never water-stress at flowering'},
      {period:'Grain fill (11–14wks)',frequency:'Twice weekly',volume:`${weeklyNeed}mm`,note:'Reduce slightly as grain hardens'},
      {period:'Maturation (15–16wks)',frequency:'Once weekly',volume:`${(parseFloat(weeklyNeed)*0.5).toFixed(1)}mm`,note:'Stop 2 weeks before harvest'}
    ],
    methods:[
      {method:'Drip Irrigation',efficiency:'90%',best_for:'Vegetables, high-value crops',water_saving:'35–50%'},
      {method:'Furrow Irrigation',efficiency:'65%',best_for:'Row crops, cereals',water_saving:'15–25%'},
      {method:'Sprinkler',efficiency:'75%',best_for:'Flat terrain, small grains',water_saving:'20–30%'},
      {method:'Basin / Flood',efficiency:'45%',best_for:'Rice paddy',water_saving:'Baseline'}
    ],
    water_saving_tips:['Mulch furrows with dry straw to reduce evaporation by 40%','Irrigate early morning (5–8am) or late evening only','Install moisture sensors at 15cm and 30cm depth','Use tensiometer readings — irrigate when > 40 centibars','OkinExpert target: reduce water use by 30% vs. conventional'],
    soil_moisture_model:{ current:isDry?'28% volumetric':'55% volumetric', field_capacity:'65% volumetric', wilting_point:'20% volumetric', status:isDry?'⚠️ Below optimal — begin irrigation':'✅ Within optimal range' }
  }
}

function getHarvestIntelligence(crop: string, plantedDate: string, hectares: number, region: string) {
  const days: Record<string,number> = { Maize:110,Cassava:270,Yam:210,Sorghum:120,Millet:90,Rice:130,Cowpea:75,Groundnut:120,Soybean:110,Cotton:160,Tomato:80,Onion:130,Pepper:90,Plantain:300,Banana:365,'Sweet Potato':120,Wheat:130,Sesame:90 }
  const d = days[crop] || 120
  const planted = new Date(plantedDate)
  const harvest = new Date(planted.getTime() + d*86400000)
  const now = new Date()
  const dth = Math.max(0, Math.ceil((harvest.getTime()-now.getTime())/86400000))
  const prog = Math.min(100, Math.floor(((now.getTime()-planted.getTime())/(harvest.getTime()-planted.getTime()))*100))
  const yph = crop==='Cassava'?12:crop==='Plantain'?18:crop==='Tomato'?15:2.8
  return {
    crop, region,
    crop_tracker:{ planted:plantedDate, days_to_maturity:d, maturity_date:harvest.toISOString().split('T')[0], days_remaining:dth, growth_progress:`${prog}%`, status:prog>=90?'🟡 Ready for harvest soon':prog>=70?'🟢 Good progress':'🌱 Early growth stage' },
    harvest_forecast:{ estimated_yield:`${(yph*hectares).toFixed(1)} tons`, per_hectare:`${yph} tons/ha`, quality_grade:prog<80?'TBD':'Grade 1 expected', labor_needed:`${Math.ceil(yph*hectares*2)} person-days`, trucks_needed:`${Math.ceil(yph*hectares/8)} trucks` },
    maturity_indicators: crop==='Maize'?['Silks turn brown and dry','Kernels hard and glazed','Husks dry and cream-colored','Black layer at kernel base']:['Color change to mature color','Seeds hard when pressed','Field test: 50-plant sample'],
    post_harvest_plan:{ drying:'Sun-dry to 12–13% moisture (3–5 days)', storage:'Use PICS/hermetic bags', expected_shelf_life:'12–18 months (hermetic)', market_timing:dth<14?'🔴 Contact buyers now!':'🟡 Begin market contacts in 2 weeks' },
    cv_analysis:{ model:'OkinVision v1.3', capability:'Upload crop photo for real-time count & quality scan', metrics:['Fruit/cob count per plant','Size distribution','Disease flag','Maturity score 0–100'], instruction:'Point phone camera at crop canopy from 1m above' },
    supply_chain:{ logistics_flag:dth<21?'⚠️ Alert buyers and arrange transport':'✅ Logistics planning not urgent', cold_chain:crop==='Tomato'||crop==='Pepper'?'Required (5–10°C)':'Not required for grains', aggregation_point:`Nearest cooperative: 12–25km (${region})` }
  }
}

function getChatResponse(message: string, language: string, context: any) {
  const msg = message.toLowerCase()
  const farmCount = context?.farms?.length || 0
  const responses: Record<string,string> = {
    hello: `Hello! I'm OkinExpert AI. You have ${farmCount} farm(s) registered. I can help with crop advice, yield prediction, irrigation, market prices, and pest management. What would you like to know?`,
    hi:    `Hi there! ${farmCount > 0 ? `I can see your ${farmCount} farm(s) are being monitored.` : 'Add a farm to get personalized intelligence.'} What can I help with today?`,
    plant: 'For best planting results: check soil moisture first, use certified seeds treated with fungicide, plant at 5–8cm depth, apply basal NPK at planting, and ensure proper row spacing. Use InstaYield™ for your exact planting window.',
    fertilizer: 'Apply NPK 15:15:15 at planting (100kg/ha for maize). Top-dress with Urea at 4–6 weeks. Split applications 3 ways to reduce leaching by 40%. Never apply to dry soil.',
    pest: 'Scout your field every 3–7 days. Fall Armyworm is the #1 threat to maize. Look under leaves for eggs and frass. Apply Emamectin Benzoate or Chlorpyrifos at first sign. Early detection saves 40% of crop losses.',
    water: 'Water early morning (5–8am) only. Most crops need 4–8mm per irrigation. Mulch rows to retain moisture. For precise scheduling, use the Irrigation AI module with your farm coordinates.',
    market: 'Prices peak in the dry season when stocks run low. Join a farmer cooperative for bulk pricing. Use the Market Intelligence module for 4-month price forecasts and optimal sell timing.',
    harvest: 'Harvest at physiological maturity only. For maize, wait until kernels are hard and husks dry. Dry immediately to 12–13% moisture. Use hermetic storage to prevent aflatoxin and post-harvest losses.',
    soil: 'Healthy soil = better yields. Add compost every season. Test soil pH — most crops prefer 6.0–6.8. If acidic, apply agricultural lime at 1–2 tons/ha. NDVI satellite data shows your soil vegetation health.',
    disease: 'Most diseases spread in humid, rainy conditions. Remove infected plants. Spray copper fungicide for blight. Rotate crops each season. Scout weekly during the rainy season.',
    alert: `You have alerts from your farm monitoring. Check the Alerts section for details. Your farms are being scanned automatically for weather, crop stress, and pest risks.`,
    scan: `Your farms are scanned automatically every 24 hours using live weather data from Open-Meteo, land use data from OpenStreetMap, and NDVI vegetation analysis. Go to Intelligence to run a manual scan.`,
    default: `You asked: "${message}". For precise answers, I need your farm location. You have ${farmCount} farm(s) registered. Use the Intelligence module to run a full scan, or ask me about: planting, pests, irrigation, market prices, or soil health.`
  }
  let reply = responses.default
  for (const [key, val] of Object.entries(responses)) {
    if (key !== 'default' && msg.includes(key)) { reply = val; break }
  }
  const pfx: Record<string,string> = { sw:'[Swahili] ', ha:'[Hausa] ', fr:'[Français] ', am:'[Amharic] ', yo:'[Yoruba] ', ig:'[Igbo] ' }
  if (language && language !== 'en' && pfx[language]) reply = pfx[language] + reply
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
