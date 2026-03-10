export function getDashboardPage(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>OkinExpert — My Farm Dashboard</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
  <style>
    *{font-family:'Inter',sans-serif} h1,h2,h3,.brand{font-family:'Space Grotesk',sans-serif}
    body{background:#f0fdf4}
    .sidebar{background:linear-gradient(180deg,#052e16 0%,#14532d 100%)}
    .spin{animation:spin 1s linear infinite}
    @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
    .slide-in{animation:slideIn .35s ease-out}
    @keyframes slideIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
    .card{@apply bg-white rounded-2xl border border-gray-100 shadow-sm}
    .nav-item{@apply flex items-center gap-3 px-4 py-2.5 rounded-xl text-green-200 hover:bg-white/10 hover:text-white cursor-pointer transition-all text-sm font-medium}
    .nav-item.active{@apply bg-white/15 text-white}
    ::-webkit-scrollbar{width:4px}
    ::-webkit-scrollbar-thumb{background:#16a34a;border-radius:4px}
    .pulse{animation:pulse 2s infinite}
    @keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
    .gauge-fill{transition:width 1.2s cubic-bezier(.4,0,.2,1)}
    .modal-bg{background:rgba(0,0,0,0.5);backdrop-filter:blur(4px)}
    .alert-high{@apply bg-red-50 border-red-200}
    .alert-medium{@apply bg-amber-50 border-amber-200}
    .alert-info{@apply bg-blue-50 border-blue-200}
    .scan-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1rem}
  </style>
</head>
<body class="flex h-screen overflow-hidden">

<!-- ═══ SIDEBAR ═══ -->
<aside id="sidebar" class="sidebar w-64 flex-shrink-0 flex flex-col h-full overflow-y-auto z-30">
  <div class="p-5 border-b border-white/10">
    <div class="flex items-center gap-3">
      <div class="w-9 h-9 bg-green-400 rounded-xl flex items-center justify-center">
        <i class="fas fa-seedling text-green-900"></i>
      </div>
      <div>
        <h1 class="brand text-white font-bold text-base">OkinExpert</h1>
        <p class="text-green-400 text-xs">Farm Intelligence</p>
      </div>
    </div>
    <div class="mt-3 bg-white/10 rounded-xl p-3 flex items-center gap-3">
      <div class="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-sm" id="userAvatar">A</div>
      <div class="min-w-0">
        <p class="text-white text-xs font-semibold truncate" id="sidebarName">Loading...</p>
        <p class="text-green-400 text-xs truncate" id="sidebarEmail">...</p>
      </div>
    </div>
  </div>

  <nav class="flex-1 p-3 space-y-1">
    <p class="text-green-600 text-xs font-semibold px-4 py-2 uppercase tracking-wider">Dashboard</p>
    <div class="nav-item active" onclick="showView('overview')" id="nav-overview">
      <i class="fas fa-th-large w-4"></i> Overview
    </div>
    <div class="nav-item" onclick="showView('farms')" id="nav-farms">
      <i class="fas fa-map-marked-alt w-4"></i> My Farms
      <span id="farmCount" class="ml-auto bg-green-500 text-white text-xs px-1.5 py-0.5 rounded-full">0</span>
    </div>
    <div class="nav-item" onclick="showView('alerts')" id="nav-alerts">
      <i class="fas fa-bell w-4"></i> Alerts
      <span id="alertBadge" class="ml-auto bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full hidden">0</span>
    </div>
    <div class="nav-item" onclick="showView('intelligence')" id="nav-intelligence">
      <i class="fas fa-brain w-4"></i> Intelligence
    </div>
    <div class="nav-item" onclick="showView('market')" id="nav-market">
      <i class="fas fa-chart-bar w-4"></i> Market Prices
    </div>
    <div class="nav-item" onclick="showView('chat')" id="nav-chat">
      <i class="fas fa-comments w-4"></i> AI Chat
    </div>
    <p class="text-green-600 text-xs font-semibold px-4 py-2 uppercase tracking-wider mt-4">Account</p>
    <div class="nav-item" onclick="showView('settings')" id="nav-settings">
      <i class="fas fa-cog w-4"></i> Settings
    </div>
    <div class="nav-item" onclick="doLogout()">
      <i class="fas fa-sign-out-alt w-4"></i> Sign Out
    </div>
  </nav>

  <div class="p-4 border-t border-white/10">
    <div class="flex items-center gap-2 text-green-400 text-xs">
      <div class="w-2 h-2 bg-green-400 rounded-full pulse"></div>
      <span id="scanStatus">Auto-scan: Active</span>
    </div>
  </div>
</aside>

<!-- ═══ MAIN CONTENT ═══ -->
<main class="flex-1 flex flex-col h-full overflow-hidden">

  <!-- Top bar -->
  <header class="bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-between flex-shrink-0">
    <div>
      <h2 class="brand font-bold text-gray-800 text-lg" id="pageTitle">Farm Overview</h2>
      <p class="text-gray-400 text-xs" id="pageSubtitle">Your farm intelligence at a glance</p>
    </div>
    <div class="flex items-center gap-3">
      <div class="hidden md:flex items-center gap-2 bg-green-50 border border-green-200 px-3 py-1.5 rounded-full">
        <i class="fas fa-satellite text-green-500 text-xs"></i>
        <span class="text-green-700 text-xs font-medium" id="lastScanTime">Scanning...</span>
      </div>
      <button onclick="showAddFarmModal()" class="bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all">
        <i class="fas fa-plus"></i> Add Farm
      </button>
      <button onclick="showView('alerts')" class="relative w-9 h-9 bg-gray-100 hover:bg-gray-200 rounded-xl flex items-center justify-center transition-all">
        <i class="fas fa-bell text-gray-600 text-sm"></i>
        <span id="headerAlertDot" class="hidden absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">!</span>
      </button>
    </div>
  </header>

  <!-- Content area -->
  <div class="flex-1 overflow-y-auto p-6" id="contentArea">
    <div class="flex items-center justify-center h-full">
      <div class="text-center">
        <div class="w-12 h-12 border-4 border-green-200 border-t-green-500 rounded-full spin mx-auto mb-3"></div>
        <p class="text-gray-500">Loading your dashboard...</p>
      </div>
    </div>
  </div>
</main>

<!-- ═══ ADD FARM MODAL ═══ -->
<div id="addFarmModal" class="fixed inset-0 modal-bg z-50 hidden flex items-center justify-center p-4">
  <div class="bg-white rounded-2xl w-full max-w-md shadow-2xl slide-in">
    <div class="p-6 border-b border-gray-100 flex items-center justify-between">
      <div>
        <h3 class="brand font-bold text-gray-800">Add New Farm</h3>
        <p class="text-gray-500 text-xs mt-0.5">Enter your farm location to begin monitoring</p>
      </div>
      <button onclick="closeModal()" class="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center transition-all">
        <i class="fas fa-times text-gray-600 text-sm"></i>
      </button>
    </div>
    <form id="addFarmForm" onsubmit="doAddFarm(event)" class="p-6 space-y-4">
      <div id="addFarmError" class="hidden p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700"></div>
      <div>
        <label class="text-xs font-medium text-gray-600 mb-1.5 block">Farm Name</label>
        <input id="farmName" type="text" placeholder="e.g. Northern Farm, Plot A" required
          class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100">
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="text-xs font-medium text-gray-600 mb-1.5 block">Latitude</label>
          <input id="farmLat" type="number" step="0.0001" placeholder="9.0820" required
            class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100">
        </div>
        <div>
          <label class="text-xs font-medium text-gray-600 mb-1.5 block">Longitude</label>
          <input id="farmLng" type="number" step="0.0001" placeholder="8.6753" required
            class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100">
        </div>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="text-xs font-medium text-gray-600 mb-1.5 block">Farm Size (ha)</label>
          <input id="farmHa" type="number" step="0.5" min="0.1" placeholder="2.5" value="2.5"
            class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100">
        </div>
        <div>
          <label class="text-xs font-medium text-gray-600 mb-1.5 block">Primary Crop</label>
          <select id="farmCrop"
            class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-500">
            <option value="Unknown">Auto-detect</option>
            <option>Maize</option><option>Cassava</option><option>Yam</option>
            <option>Sorghum</option><option>Millet</option><option>Rice</option>
            <option>Cowpea</option><option>Groundnut</option><option>Soybean</option>
            <option>Tomato</option><option>Onion</option><option>Pepper</option>
            <option>Cotton</option><option>Sesame</option><option>Plantain</option>
            <option>Sweet Potato</option><option>Wheat</option>
          </select>
        </div>
      </div>
      <div>
        <label class="text-xs font-medium text-gray-600 mb-1.5 block">Auto-Scan Interval</label>
        <select id="farmScanInterval"
          class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-500">
          <option value="6">Every 6 hours</option>
          <option value="12">Every 12 hours</option>
          <option value="24" selected>Every 24 hours (recommended)</option>
          <option value="48">Every 48 hours</option>
          <option value="168">Weekly</option>
        </select>
      </div>
      <button type="button" onclick="detectGPS()" class="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all">
        <i class="fas fa-location-crosshairs text-green-600"></i> Use My GPS Location
      </button>
      <button type="submit" id="addFarmBtn"
        class="w-full bg-green-600 hover:bg-green-500 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all">
        <i class="fas fa-satellite"></i> Add Farm & Start Monitoring
      </button>
    </form>
  </div>
</div>

<!-- ═══ FARM DETAIL MODAL ═══ -->
<div id="farmDetailModal" class="fixed inset-0 modal-bg z-50 hidden flex items-center justify-center p-4">
  <div class="bg-white rounded-2xl w-full max-w-3xl shadow-2xl slide-in overflow-y-auto max-h-screen">
    <div class="p-5 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-10">
      <h3 class="brand font-bold text-gray-800" id="farmDetailTitle">Farm Detail</h3>
      <div class="flex items-center gap-2">
        <button id="scanNowBtn" onclick="triggerManualScan()" class="bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition-all">
          <i class="fas fa-radar"></i> Scan Now
        </button>
        <button onclick="closeFarmDetail()" class="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center">
          <i class="fas fa-times text-gray-600 text-sm"></i>
        </button>
      </div>
    </div>
    <div id="farmDetailContent" class="p-5"></div>
  </div>
</div>

<script>
// ─── STATE ───────────────────────────────────────────────────
let TOKEN = localStorage.getItem('okin_token')
let USER  = JSON.parse(localStorage.getItem('okin_user') || '{}')
let STATE = { farms: [], alerts: [], currentFarm: null, view: 'overview' }

// Guard
if (!TOKEN) window.location.href = '/login'

// Init
window.addEventListener('DOMContentLoaded', async () => {
  document.getElementById('sidebarName').textContent = USER.name || 'Farmer'
  document.getElementById('sidebarEmail').textContent = USER.email || ''
  document.getElementById('userAvatar').textContent = (USER.name || 'F')[0].toUpperCase()
  await loadAll()
  showView('overview')
  // Auto-refresh every 5 min
  setInterval(silentRefresh, 5 * 60 * 1000)
})

async function apiGet(path) {
  const r = await fetch(path, { headers: { Authorization: 'Bearer ' + TOKEN } })
  if (r.status === 401) { doLogout(); return null }
  return r.json()
}
async function apiPost(path, body) {
  const r = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + TOKEN },
    body: JSON.stringify(body)
  })
  return r.json()
}
async function apiPut(path, body={}) {
  const r = await fetch(path, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + TOKEN },
    body: JSON.stringify(body)
  })
  return r.json()
}
async function apiDelete(path) {
  const r = await fetch(path, { method: 'DELETE', headers: { Authorization: 'Bearer ' + TOKEN } })
  return r.json()
}

async function loadAll() {
  const [farmsRes, alertsRes] = await Promise.all([
    apiGet('/api/farms'),
    apiGet('/api/farms/alerts/all')
  ])
  if (farmsRes) STATE.farms = farmsRes.farms || []
  if (alertsRes) STATE.alerts = alertsRes.alerts || []

  const unread = STATE.alerts.filter(a => !a.is_read).length
  document.getElementById('farmCount').textContent = STATE.farms.length
  document.getElementById('alertBadge').textContent = unread
  document.getElementById('alertBadge').classList.toggle('hidden', unread === 0)
  document.getElementById('headerAlertDot').classList.toggle('hidden', unread === 0)

  const lastScan = STATE.farms.reduce((a, f) => f.last_scanned && (!a || f.last_scanned > a) ? f.last_scanned : a, null)
  document.getElementById('lastScanTime').textContent = lastScan
    ? 'Last scan: ' + timeAgo(lastScan)
    : 'No scans yet'
}

async function silentRefresh() {
  await loadAll()
  if (STATE.view === 'overview') showView('overview')
  if (STATE.view === 'alerts') showView('alerts')
}

function timeAgo(dt) {
  const s = Math.floor((Date.now() - new Date(dt).getTime()) / 1000)
  if (s < 60) return s + 's ago'
  if (s < 3600) return Math.floor(s/60) + 'm ago'
  if (s < 86400) return Math.floor(s/3600) + 'h ago'
  return Math.floor(s/86400) + 'd ago'
}

function doLogout() {
  localStorage.removeItem('okin_token')
  localStorage.removeItem('okin_user')
  window.location.href = '/login'
}

// ─── NAVIGATION ───────────────────────────────────────────────
function showView(view) {
  STATE.view = view
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'))
  const navEl = document.getElementById('nav-' + view)
  if (navEl) navEl.classList.add('active')

  const titles = {
    overview: ['Farm Overview', 'Your farm intelligence at a glance'],
    farms: ['My Farms', 'Manage and monitor all your farm locations'],
    alerts: ['Smart Alerts', 'AI-generated alerts from your farm sensors'],
    intelligence: ['Intelligence Center', 'Deep AI analysis for your farms'],
    market: ['Market Intelligence', 'Live commodity prices and forecasts'],
    chat: ['AI Chat Assistant', 'Ask anything about your crops in any language'],
    settings: ['Account Settings', 'Manage your profile and preferences']
  }
  const [title, sub] = titles[view] || ['Dashboard', '']
  document.getElementById('pageTitle').textContent = title
  document.getElementById('pageSubtitle').textContent = sub

  const renderers = {
    overview: renderOverview,
    farms: renderFarms,
    alerts: renderAlerts,
    intelligence: renderIntelligence,
    market: renderMarket,
    chat: renderChat,
    settings: renderSettings
  }
  if (renderers[view]) renderers[view]()
}

// ─── OVERVIEW ────────────────────────────────────────────────
function renderOverview() {
  const farms = STATE.farms
  const alerts = STATE.alerts
  const unread = alerts.filter(a => !a.is_read).length
  const highAlerts = alerts.filter(a => a.severity === 'high' && !a.is_read).length

  // Latest scan data
  const latestFarm = farms[0]
  const content = document.getElementById('contentArea')

  content.innerHTML = \`
  <div class="slide-in space-y-5">
    <!-- KPI Row -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      \${kpiCard('fas fa-map-marked-alt','Total Farms', farms.length, 'green', 'Active monitoring')}
      \${kpiCard('fas fa-bell', 'Unread Alerts', unread, unread > 0 ? 'red' : 'gray', highAlerts + ' critical')}
      \${kpiCard('fas fa-satellite', 'Data Sources', '4', 'blue', 'Satellite + Weather + OSM')}
      \${kpiCard('fas fa-chart-line', 'AI Accuracy', '90%', 'purple', 'InstaYield™ model')}
    </div>

    \${farms.length === 0 ? \`
    <!-- Empty state -->
    <div class="card p-10 text-center">
      <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <i class="fas fa-map-marker-plus text-green-600 text-2xl"></i>
      </div>
      <h3 class="brand font-bold text-gray-800 text-xl mb-2">Add your first farm</h3>
      <p class="text-gray-500 mb-5 max-w-sm mx-auto">Enter your farm coordinates to start receiving satellite-powered intelligence, weather alerts, and yield forecasts.</p>
      <button onclick="showAddFarmModal()" class="bg-green-600 hover:bg-green-500 text-white px-6 py-3 rounded-xl font-semibold inline-flex items-center gap-2 transition-all">
        <i class="fas fa-plus"></i> Add Farm Location
      </button>
    </div>\` : \`
    <!-- Farm cards -->
    <div>
      <div class="flex items-center justify-between mb-3">
        <h3 class="font-bold text-gray-700">Your Farms</h3>
        <button onclick="showView('farms')" class="text-green-600 text-sm hover:underline">View all →</button>
      </div>
      <div class="scan-grid">\${farms.map(f => farmCard(f)).join('')}</div>
    </div>

    <!-- Recent alerts -->
    \${unread > 0 ? \`
    <div>
      <div class="flex items-center justify-between mb-3">
        <h3 class="font-bold text-gray-700 flex items-center gap-2">
          <i class="fas fa-bell text-red-500"></i> Recent Alerts
          <span class="bg-red-100 text-red-700 text-xs px-2 py-0.5 rounded-full">\${unread} unread</span>
        </h3>
        <button onclick="showView('alerts')" class="text-green-600 text-sm hover:underline">View all →</button>
      </div>
      <div class="space-y-2">
        \${alerts.filter(a => !a.is_read).slice(0,4).map(a => alertCard(a, true)).join('')}
      </div>
    </div>\` : ''}
    \`}
  </div>\`
}

function kpiCard(icon, label, value, color, sub) {
  const colors = { green:'bg-green-100 text-green-600', red:'bg-red-100 text-red-600', blue:'bg-blue-100 text-blue-600', purple:'bg-purple-100 text-purple-600', gray:'bg-gray-100 text-gray-500' }
  return \`<div class="card p-4">
    <div class="flex items-center justify-between mb-3">
      <div class="w-9 h-9 \${colors[color]} rounded-xl flex items-center justify-center">
        <i class="\${icon} text-sm"></i>
      </div>
    </div>
    <p class="text-2xl font-bold text-gray-800">\${value}</p>
    <p class="text-sm font-medium text-gray-600">\${label}</p>
    <p class="text-xs text-gray-400 mt-0.5">\${sub}</p>
  </div>\`
}

function farmCard(farm) {
  const lastScan = farm.last_scanned ? timeAgo(farm.last_scanned) : 'Not yet scanned'
  const unread = farm.unread_alerts || 0
  return \`<div class="card p-4 cursor-pointer hover:shadow-md transition-all" onclick="openFarmDetail(\${farm.id})">
    <div class="flex items-start justify-between mb-3">
      <div class="flex items-center gap-2">
        <div class="w-9 h-9 bg-green-100 rounded-xl flex items-center justify-center">
          <i class="fas fa-seedling text-green-600"></i>
        </div>
        <div>
          <h4 class="font-bold text-gray-800 text-sm">\${farm.name}</h4>
          <p class="text-gray-400 text-xs">\${farm.lat.toFixed(4)}, \${farm.lng.toFixed(4)}</p>
        </div>
      </div>
      \${unread > 0 ? \`<span class="bg-red-100 text-red-700 text-xs px-2 py-0.5 rounded-full font-medium">\${unread} alerts</span>\` : '<span class="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full">✓ All clear</span>'}
    </div>
    <div class="grid grid-cols-3 gap-2 mb-3 text-center">
      <div class="bg-gray-50 rounded-lg p-2">
        <p class="text-xs font-bold text-gray-700">\${farm.hectares}ha</p>
        <p class="text-xs text-gray-400">Size</p>
      </div>
      <div class="bg-gray-50 rounded-lg p-2">
        <p class="text-xs font-bold text-gray-700">\${farm.primary_crop || '?'}</p>
        <p class="text-xs text-gray-400">Crop</p>
      </div>
      <div class="bg-gray-50 rounded-lg p-2">
        <p class="text-xs font-bold text-gray-700">\${farm.total_scans || 0}</p>
        <p class="text-xs text-gray-400">Scans</p>
      </div>
    </div>
    <div class="flex items-center justify-between">
      <span class="text-xs text-gray-400"><i class="fas fa-clock mr-1"></i>\${lastScan}</span>
      <span class="text-xs text-green-600 font-medium">View →</span>
    </div>
  </div>\`
}

// ─── FARMS VIEW ───────────────────────────────────────────────
function renderFarms() {
  const farms = STATE.farms
  document.getElementById('contentArea').innerHTML = \`
  <div class="slide-in">
    \${farms.length === 0 ? \`
    <div class="card p-12 text-center">
      <i class="fas fa-map-marker-alt text-green-300 text-5xl mb-4"></i>
      <h3 class="brand font-bold text-gray-700 text-xl mb-2">No farms added yet</h3>
      <p class="text-gray-400 mb-4">Add your farm coordinates to start satellite monitoring</p>
      <button onclick="showAddFarmModal()" class="bg-green-600 hover:bg-green-500 text-white px-5 py-2.5 rounded-xl font-semibold inline-flex items-center gap-2">
        <i class="fas fa-plus"></i> Add First Farm
      </button>
    </div>\` : \`
    <div class="scan-grid">\${farms.map(f => detailedFarmCard(f)).join('')}</div>\`}
  </div>\`
}

function detailedFarmCard(farm) {
  return \`<div class="card overflow-hidden">
    <div class="bg-gradient-to-r from-green-700 to-green-900 p-4">
      <div class="flex items-start justify-between">
        <div>
          <h4 class="font-bold text-white">\${farm.name}</h4>
          <p class="text-green-300 text-xs mt-0.5">\${farm.lat.toFixed(4)}°, \${farm.lng.toFixed(4)}°</p>
        </div>
        <div class="flex gap-1.5">
          <button onclick="openFarmDetail(\${farm.id})" class="bg-white/20 hover:bg-white/30 text-white text-xs px-2 py-1 rounded-lg transition-all">
            <i class="fas fa-eye mr-1"></i>View
          </button>
          <button onclick="deleteFarm(\${farm.id})" class="bg-red-500/30 hover:bg-red-500/50 text-white text-xs px-2 py-1 rounded-lg transition-all">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </div>
    </div>
    <div class="p-4">
      <div class="grid grid-cols-2 gap-2 mb-3">
        <div class="text-xs"><span class="text-gray-400">Crop: </span><span class="font-semibold">\${farm.primary_crop || 'Auto-detect'}</span></div>
        <div class="text-xs"><span class="text-gray-400">Size: </span><span class="font-semibold">\${farm.hectares}ha</span></div>
        <div class="text-xs"><span class="text-gray-400">Scans: </span><span class="font-semibold">\${farm.total_scans || 0}</span></div>
        <div class="text-xs"><span class="text-gray-400">Alerts: </span><span class="font-semibold text-\${(farm.unread_alerts||0)>0?'red':'green'}-600">\${farm.unread_alerts || 0} unread</span></div>
      </div>
      <div class="flex gap-2">
        <button onclick="triggerScanForFarm(\${farm.id})" class="flex-1 bg-green-50 hover:bg-green-100 text-green-700 text-xs py-2 rounded-lg font-medium transition-all flex items-center justify-center gap-1">
          <i class="fas fa-satellite"></i> Scan Now
        </button>
        <button onclick="openFarmDetail(\${farm.id})" class="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs py-2 rounded-lg font-medium transition-all flex items-center justify-center gap-1">
          <i class="fas fa-chart-line"></i> Analytics
        </button>
      </div>
    </div>
  </div>\`
}

// ─── ALERTS VIEW ─────────────────────────────────────────────
function renderAlerts() {
  const alerts = STATE.alerts
  const unread = alerts.filter(a => !a.is_read).length
  document.getElementById('contentArea').innerHTML = \`
  <div class="slide-in">
    <div class="flex items-center justify-between mb-4">
      <div class="flex items-center gap-3">
        <span class="text-sm text-gray-500">\${alerts.length} total · \${unread} unread</span>
      </div>
      \${unread > 0 ? \`<button onclick="markAllRead()" class="bg-green-50 hover:bg-green-100 text-green-700 text-sm px-4 py-2 rounded-xl font-medium transition-all flex items-center gap-2">
        <i class="fas fa-check-double"></i> Mark all read
      </button>\` : ''}
    </div>
    \${alerts.length === 0 ? \`
    <div class="card p-12 text-center">
      <i class="fas fa-bell-slash text-gray-300 text-5xl mb-4"></i>
      <h3 class="font-bold text-gray-600 text-lg">No alerts yet</h3>
      <p class="text-gray-400 text-sm">Alerts will appear here as your farms are scanned</p>
    </div>\` : \`
    <div class="space-y-2">\${alerts.map(a => alertCard(a, false)).join('')}</div>\`}
  </div>\`
}

function alertCard(a, compact) {
  const severityStyles = {
    high:   'border-red-200 bg-red-50',
    medium: 'border-amber-200 bg-amber-50',
    info:   'border-blue-200 bg-blue-50',
    low:    'border-gray-200 bg-gray-50'
  }
  const severityDot = { high:'bg-red-500', medium:'bg-amber-500', info:'bg-blue-500', low:'bg-gray-400' }
  const style = severityStyles[a.severity] || severityStyles.info
  const dot   = severityDot[a.severity] || severityDot.info

  return \`<div class="border rounded-xl p-4 transition-all \${style} \${!a.is_read ? 'ring-1 ring-offset-1 ' + (a.severity==='high'?'ring-red-300':a.severity==='medium'?'ring-amber-300':'ring-blue-300') : 'opacity-75'}">
    <div class="flex items-start gap-3">
      <div class="w-2 h-2 rounded-full mt-2 flex-shrink-0 \${dot}"></div>
      <div class="flex-1 min-w-0">
        <div class="flex items-start justify-between gap-2">
          <p class="font-semibold text-gray-800 text-sm">\${a.title}</p>
          <div class="flex items-center gap-1 flex-shrink-0">
            \${a.farm_name ? \`<span class="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">\${a.farm_name}</span>\` : ''}
            \${!a.is_read ? \`<button onclick="markAlertRead(\${a.id})" class="text-xs text-gray-400 hover:text-gray-600 px-1">✓</button>\` : ''}
          </div>
        </div>
        \${!compact ? \`<p class="text-sm text-gray-600 mt-1">\${a.message}</p>\` : ''}
        <p class="text-xs text-gray-400 mt-1">\${new Date(a.created_at).toLocaleString()}</p>
      </div>
    </div>
  </div>\`
}

async function markAlertRead(id) {
  await apiPut('/api/farms/alerts/' + id + '/read')
  await loadAll()
  showView('alerts')
}
async function markAllRead() {
  await apiPut('/api/farms/alerts/read-all')
  await loadAll()
  showView('alerts')
}

// ─── INTELLIGENCE VIEW ────────────────────────────────────────
function renderIntelligence() {
  const farms = STATE.farms
  if (farms.length === 0) {
    document.getElementById('contentArea').innerHTML = \`<div class="card p-10 text-center"><p class="text-gray-500">Add a farm to access intelligence analysis.</p></div>\`
    return
  }

  const options = farms.map(f => \`<option value="\${f.id}">\${f.name}</option>\`).join('')
  document.getElementById('contentArea').innerHTML = \`
  <div class="slide-in space-y-4">
    <div class="card p-4 flex items-center gap-4">
      <label class="text-sm font-medium text-gray-600 flex-shrink-0">Select Farm:</label>
      <select id="intelFarmSelect" onchange="loadFarmIntelligence(this.value)"
        class="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-green-500">
        \${options}
      </select>
      <button onclick="loadFarmIntelligence(document.getElementById('intelFarmSelect').value)"
        class="bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition-all">
        <i class="fas fa-radar"></i> Scan Now
      </button>
    </div>
    <div id="intelResults" class="text-center py-8 text-gray-400">
      <i class="fas fa-satellite text-3xl mb-3 block text-gray-300"></i>
      Select a farm above to run intelligence scan
    </div>
  </div>\`
  loadFarmIntelligence(farms[0].id)
}

async function loadFarmIntelligence(farmId) {
  document.getElementById('intelResults').innerHTML = \`
    <div class="flex items-center justify-center gap-3 py-8">
      <div class="w-8 h-8 border-4 border-green-200 border-t-green-500 rounded-full spin"></div>
      <span class="text-green-700 font-medium">Running intelligence scan — fetching satellite + weather data...</span>
    </div>\`

  const res = await apiPost('/api/farms/' + farmId + '/scan', {})
  if (!res || !res.scan) {
    document.getElementById('intelResults').innerHTML = \`<div class="card p-6 text-center text-red-500">Scan failed. Try again.</div>\`
    return
  }

  const s = res.scan
  const w = s.weather
  const lu = s.land_use
  const cd = s.crop_detection
  const fc = s.farming_community

  document.getElementById('intelResults').innerHTML = \`
  <div class="slide-in space-y-4">
    <!-- Status bar -->
    <div class="card p-4 bg-gradient-to-r from-green-700 to-green-900 text-white">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div><p class="text-green-300 text-xs">NDVI Index</p><p class="text-2xl font-bold">\${s.ndvi}</p><p class="text-green-300 text-xs">\${s.vegetation_health} health</p></div>
        <div><p class="text-green-300 text-xs">Climate Zone</p><p class="text-xl font-bold">\${s.climate_zone}</p><p class="text-green-300 text-xs">AI zone detection</p></div>
        <div><p class="text-green-300 text-xs">Yield Forecast</p><p class="text-xl font-bold">\${s.yield_forecast_per_ha}t/ha</p><p class="text-green-300 text-xs">InstaYield™</p></div>
        <div><p class="text-green-300 text-xs">Alerts</p><p class="text-2xl font-bold">\${s.alerts_generated}</p><p class="text-green-300 text-xs">Generated this scan</p></div>
      </div>
    </div>

    <div class="grid md:grid-cols-3 gap-4">
      <!-- Crop Detection -->
      <div class="card p-5">
        <h4 class="brand font-bold text-gray-800 mb-3 flex items-center gap-2"><i class="fas fa-leaf text-green-500"></i> Crop Detection</h4>
        <div class="text-center py-3">
          <div class="text-4xl mb-2">\${cd?.icon || '🌿'}</div>
          <p class="font-bold text-gray-800">\${cd?.label || 'Analyzing...'}</p>
          <p class="text-xs text-gray-500 mt-1">Confidence: \${cd?.confidence || 0}%</p>
          <div class="bg-gray-100 rounded-full h-2 mt-2">
            <div class="bg-green-500 h-2 rounded-full gauge-fill" style="width:\${cd?.confidence || 0}%"></div>
          </div>
        </div>
        \${cd?.growth_stage ? \`<div class="bg-green-50 rounded-xl p-3 mt-3 text-center">
          <p class="text-xs text-gray-500">Growth Stage</p>
          <p class="font-semibold text-green-700 text-sm">\${cd.growth_stage}</p>
        </div>\` : ''}
        \${cd?.land_suitability ? \`<p class="text-xs text-gray-500 mt-2 text-center">\${cd.land_suitability}</p>\` : ''}
      </div>

      <!-- Land Use -->
      <div class="card p-5">
        <h4 class="brand font-bold text-gray-800 mb-3 flex items-center gap-2"><i class="fas fa-map text-blue-500"></i> Land Classification</h4>
        \${lu ? \`
        <div class="text-center py-2 mb-3">
          <div class="text-3xl mb-2">\${lu.classification?.icon || '🗺️'}</div>
          <p class="font-bold text-gray-800">\${lu.classification?.label || 'Unknown'}</p>
          <span class="text-xs px-2 py-0.5 rounded-full mt-1 inline-block \${lu.classification?.is_farmable ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}">
            \${lu.classification?.is_farmable ? '✓ Farmable land' : '✗ Not farmable'}
          </span>
        </div>
        <div class="space-y-1 text-xs">
          <div class="flex justify-between py-1 border-b border-gray-50"><span class="text-gray-500">Buildings nearby</span><span class="font-medium">\${lu.building_count}</span></div>
          <div class="flex justify-between py-1 border-b border-gray-50"><span class="text-gray-500">Farm features</span><span class="font-medium">\${lu.farm_features}</span></div>
        </div>
        \${lu.raw_landuses?.length ? \`<div class="mt-3 flex flex-wrap gap-1">\${lu.raw_landuses.map(t => \`<span class="text-xs bg-gray-100 text-gray-600 rounded-full px-2 py-0.5">\${t}</span>\`).join('')}</div>\` : ''}
        <p class="text-xs text-gray-400 mt-2">Source: \${lu.source}</p>\` : '<p class="text-gray-400 text-sm text-center py-4">Land data unavailable</p>'}
      </div>

      <!-- Farming Community -->
      <div class="card p-5">
        <h4 class="brand font-bold text-gray-800 mb-3 flex items-center gap-2"><i class="fas fa-users text-amber-500"></i> Farming Community</h4>
        \${fc ? \`
        <div class="text-center py-3">
          <div class="text-3xl mb-2">\${fc.is_farming_community ? '👨‍🌾👩‍🌾' : '👤'}</div>
          <p class="font-bold text-gray-800 text-sm">\${fc.community_label}</p>
          <div class="mt-3 bg-amber-50 rounded-xl p-3">
            <p class="text-xs text-gray-500">Nearby farm features</p>
            <p class="text-2xl font-bold text-amber-700">\${fc.farm_features_nearby}</p>
            <p class="text-xs text-gray-400">within 3km radius</p>
          </div>
        </div>
        <p class="text-xs text-gray-400 text-center mt-2">Source: \${fc.source}</p>\`
        : '<p class="text-gray-400 text-sm text-center py-4">Community data unavailable</p>'}
      </div>
    </div>

    <!-- Weather panel -->
    \${w ? \`
    <div class="card p-5">
      <h4 class="brand font-bold text-gray-800 mb-4 flex items-center gap-2"><i class="fas fa-cloud-sun text-sky-500"></i> Live Weather & Soil Data — \${w.source}</h4>
      <div class="grid grid-cols-2 md:grid-cols-5 gap-3">
        \${weatherTile('fa-thermometer-half','Temperature', w.temperature !== null ? w.temperature + '°C' : 'N/A', 'red')}
        \${weatherTile('fa-tint','Humidity', w.humidity !== null ? w.humidity + '%' : 'N/A', 'blue')}
        \${weatherTile('fa-cloud-rain','Precipitation', w.precipitation !== null ? w.precipitation + 'mm' : 'N/A', 'sky')}
        \${weatherTile('fa-wind','Wind Speed', w.wind_speed !== null ? w.wind_speed + ' km/h' : 'N/A', 'gray')}
        \${weatherTile('fa-layer-group','Soil Moisture', w.soil_moisture !== null ? (w.soil_moisture*100).toFixed(0) + '%' : 'N/A', 'green')}
      </div>
      \${w.forecast_7day ? \`
      <div class="mt-4 bg-sky-50 rounded-xl p-4">
        <p class="text-xs font-semibold text-sky-700 mb-2">7-Day Forecast</p>
        <div class="grid grid-cols-3 gap-3 text-center text-xs">
          <div><p class="text-gray-500">Total Rainfall</p><p class="font-bold text-sky-700">\${w.forecast_7day.precip_total}mm</p></div>
          <div><p class="text-gray-500">Max Temp</p><p class="font-bold text-red-600">\${w.forecast_7day.temp_max}°C</p></div>
          <div><p class="text-gray-500">ET₀ (evapotransp.)</p><p class="font-bold text-amber-600">\${w.forecast_7day.et0}mm</p></div>
        </div>
      </div>\` : ''}
    </div>\` : ''}

    <p class="text-xs text-gray-400 text-center">Data sources: \${s.data_sources?.join(' · ')}</p>
  </div>\`

  await loadAll()
}

function weatherTile(icon, label, value, color) {
  const colors = { red:'bg-red-50 text-red-600', blue:'bg-blue-50 text-blue-600', sky:'bg-sky-50 text-sky-600', gray:'bg-gray-50 text-gray-600', green:'bg-green-50 text-green-600' }
  return \`<div class="text-center p-3 rounded-xl \${colors[color] || colors.gray}">
    <i class="fas \${icon} text-lg mb-1"></i>
    <p class="text-lg font-bold">\${value}</p>
    <p class="text-xs">\${label}</p>
  </div>\`
}

// ─── MARKET VIEW ──────────────────────────────────────────────
function renderMarket() {
  document.getElementById('contentArea').innerHTML = \`
  <div class="slide-in space-y-4">
    <div class="card p-4 flex items-center gap-4">
      <label class="text-sm font-medium text-gray-600">Crop:</label>
      <select id="mktCrop" class="bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-green-500">
        <option>Maize</option><option>Cassava</option><option>Rice</option><option>Sorghum</option>
        <option>Cowpea</option><option>Groundnut</option><option>Soybean</option><option>Tomato</option>
        <option>Onion</option><option>Cotton</option><option>Sesame</option><option>Pepper</option>
      </select>
      <button onclick="loadMarket()" class="bg-amber-500 hover:bg-amber-400 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all">
        <i class="fas fa-search"></i> Get Prices
      </button>
    </div>
    <div id="mktResults" class="text-center py-8 text-gray-400">Select a crop to see market intelligence</div>
  </div>\`
  loadMarket()
}

async function loadMarket() {
  const crop = document.getElementById('mktCrop')?.value || 'Maize'
  document.getElementById('mktResults').innerHTML = \`<div class="flex items-center justify-center gap-2 py-6"><div class="w-6 h-6 border-4 border-amber-200 border-t-amber-500 rounded-full spin"></div><span class="text-amber-600">Fetching market data...</span></div>\`

  const res = await fetch('/api/market', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + TOKEN },
    body: JSON.stringify({ crop, region: 'West Africa', season: 'wet' })
  }).then(r => r.json())

  const d = res
  document.getElementById('mktResults').innerHTML = \`
  <div class="slide-in grid md:grid-cols-3 gap-4">
    <div class="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-5 text-white">
      <p class="text-amber-200 text-xs mb-1">CURRENT PRICE</p>
      <p class="text-3xl font-bold">\${d.market_snapshot?.current_price}</p>
      <p class="text-amber-200 text-sm">\${d.market_snapshot?.trend}</p>
      <div class="mt-4 bg-white/10 rounded-xl p-3 text-xs space-y-1">
        <div class="flex justify-between"><span>Low season</span><span>\${d.market_snapshot?.low_season}</span></div>
        <div class="flex justify-between"><span>High season</span><span>\${d.market_snapshot?.high_season}</span></div>
      </div>
    </div>
    <div class="card p-5">
      <h4 class="font-bold text-gray-800 mb-3">📈 4-Month Forecast</h4>
      \${(d.price_forecast||[]).map(p => \`<div class="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
        <span class="text-sm text-gray-600">\${p.month}</span>
        <span class="font-bold text-gray-800">\${p.price}</span>
        <span class="text-xs px-2 py-0.5 rounded-full \${p.outlook==='Peak'?'bg-green-100 text-green-700':p.outlook==='Rising'?'bg-amber-100 text-amber-700':'bg-gray-100 text-gray-500'}">\${p.outlook}</span>
      </div>\`).join('')}
      <div class="mt-3 bg-green-50 rounded-xl p-3 text-xs text-green-700">\${d.harvest_timing?.recommendation}</div>
    </div>
    <div class="card p-5">
      <h4 class="font-bold text-gray-800 mb-3">💰 Profitability</h4>
      <div class="bg-green-50 rounded-xl p-4 text-center mb-3">
        <p class="text-2xl font-bold text-green-700">\${d.profitability?.expected_revenue_per_ha}</p>
        <p class="text-green-500 text-sm">Per hectare revenue</p>
        <p class="text-xs text-green-400">ROI: \${d.profitability?.roi_estimate}</p>
      </div>
      <h5 class="text-xs font-semibold text-gray-600 mb-2">Buyers & Channels</h5>
      \${(d.buyers||[]).map(b => \`<div class="text-xs mb-2 p-2 bg-gray-50 rounded-lg">
        <p class="font-semibold text-gray-700">\${b.name}</p>
        <p class="text-gray-400">\${b.distance} · \${b.pays}</p>
      </div>\`).join('')}
    </div>
  </div>\`
}

// ─── CHAT VIEW ───────────────────────────────────────────────
function renderChat() {
  document.getElementById('contentArea').innerHTML = \`
  <div class="slide-in flex flex-col h-full" style="height: calc(100vh - 140px)">
    <div class="card flex flex-col flex-1 overflow-hidden">
      <div class="bg-gradient-to-r from-green-700 to-green-600 p-4 rounded-t-2xl flex items-center gap-3">
        <div class="w-10 h-10 bg-green-400 rounded-xl flex items-center justify-center">
          <i class="fas fa-robot text-green-900"></i>
        </div>
        <div>
          <p class="text-white font-semibold">OkinExpert AI Assistant</p>
          <p class="text-green-300 text-xs">Multilingual · Context-aware · Always available</p>
        </div>
        <div class="ml-auto flex gap-1">
          \${['en','sw','ha','fr','yo'].map(l => \`<button onclick="setChatLang('\${l}')" id="chatLang_\${l}" class="text-xs px-2 py-1 rounded-full \${l==='en'?'bg-white/30 text-white':'bg-white/10 text-green-300'}">\${l.toUpperCase()}</button>\`).join('')}
        </div>
      </div>
      <div id="chatMsgs" class="flex-1 overflow-y-auto p-4 space-y-3">
        <div class="flex gap-2">
          <div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0"><i class="fas fa-seedling text-green-600 text-xs"></i></div>
          <div class="bg-gray-50 rounded-xl p-3 max-w-md shadow-sm">
            <p class="text-sm text-gray-700">Hello \${USER.name || 'Farmer'}! I'm your OkinExpert AI. I can see your \${STATE.farms.length} farm(s) and their latest scan data. Ask me anything about your crops, soil, irrigation, pests, or market prices — in any language! 🌱</p>
          </div>
        </div>
        <div class="flex gap-2">
          <div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0"><i class="fas fa-seedling text-green-600 text-xs"></i></div>
          <div class="bg-gray-50 rounded-xl p-3 max-w-md shadow-sm">
            <p class="text-xs text-gray-400 mb-2">Quick questions:</p>
            <div class="flex flex-wrap gap-1">
              <button onclick="chatSend('What is the current state of my farm?')" class="text-xs bg-green-100 text-green-700 border border-green-200 rounded-full px-2 py-1">🌾 Farm status?</button>
              <button onclick="chatSend('When should I plant?')" class="text-xs bg-blue-100 text-blue-700 border border-blue-200 rounded-full px-2 py-1">📅 Plant timing?</button>
              <button onclick="chatSend('What are current market prices?')" class="text-xs bg-amber-100 text-amber-700 border border-amber-200 rounded-full px-2 py-1">💰 Prices?</button>
              <button onclick="chatSend('How do I manage pests?')" class="text-xs bg-red-100 text-red-700 border border-red-200 rounded-full px-2 py-1">🐛 Pests?</button>
              <button onclick="chatSend('How much water does my crop need?')" class="text-xs bg-sky-100 text-sky-700 border border-sky-200 rounded-full px-2 py-1">💧 Irrigation?</button>
            </div>
          </div>
        </div>
      </div>
      <div class="p-3 border-t border-gray-100">
        <div class="flex gap-2">
          <input id="chatIn" type="text" placeholder="Ask about your crops, soil, market..." onkeydown="if(event.key==='Enter')chatSend()"
            class="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-500">
          <button onclick="chatSend()" class="bg-green-600 hover:bg-green-500 text-white w-10 h-10 rounded-xl flex items-center justify-center transition-all">
            <i class="fas fa-paper-plane text-sm"></i>
          </button>
        </div>
      </div>
    </div>
  </div>\`
}

let chatLang = 'en'
function setChatLang(l) {
  chatLang = l
  document.querySelectorAll('[id^="chatLang_"]').forEach(b => {
    b.className = b.id === 'chatLang_' + l
      ? 'text-xs px-2 py-1 rounded-full bg-white/30 text-white'
      : 'text-xs px-2 py-1 rounded-full bg-white/10 text-green-300'
  })
}

async function chatSend(preset) {
  const input = document.getElementById('chatIn')
  const msg = preset || input?.value?.trim()
  if (!msg) return
  if (input) input.value = ''

  const box = document.getElementById('chatMsgs')
  box.innerHTML += \`<div class="flex justify-end"><div class="bg-green-600 text-white rounded-xl p-3 max-w-xs text-sm">\${msg}</div></div>\`

  const typing = document.createElement('div')
  typing.className = 'flex gap-2'
  typing.innerHTML = \`<div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0"><i class="fas fa-seedling text-green-600 text-xs"></i></div>
    <div class="bg-gray-50 rounded-xl p-3 shadow-sm"><div class="flex gap-1">\${[0,0.2,0.4].map(d=>\`<div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay:\${d}s"></div>\`).join('')}</div></div>\`
  box.appendChild(typing)
  box.scrollTop = box.scrollHeight

  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + TOKEN },
    body: JSON.stringify({ message: msg, language: chatLang, context: { farms: STATE.farms } })
  }).then(r => r.json())

  typing.remove()
  box.innerHTML += \`<div class="flex gap-2"><div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0"><i class="fas fa-seedling text-green-600 text-xs"></i></div>
    <div class="bg-gray-50 rounded-xl p-3 max-w-md shadow-sm text-sm text-gray-700">\${res.reply}</div></div>\`
  box.scrollTop = box.scrollHeight
}

// ─── SETTINGS ────────────────────────────────────────────────
function renderSettings() {
  document.getElementById('contentArea').innerHTML = \`
  <div class="slide-in max-w-lg">
    <div class="card p-6">
      <h3 class="brand font-bold text-gray-800 mb-4">Account Settings</h3>
      <div class="space-y-4">
        <div>
          <label class="text-xs font-medium text-gray-600 mb-1.5 block">Full Name</label>
          <input id="settingName" value="\${USER.name || ''}" class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-500">
        </div>
        <div>
          <label class="text-xs font-medium text-gray-600 mb-1.5 block">Email</label>
          <input value="\${USER.email || ''}" disabled class="w-full bg-gray-100 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-500 cursor-not-allowed">
        </div>
        <div>
          <label class="text-xs font-medium text-gray-600 mb-1.5 block">Preferred Language</label>
          <select id="settingLang" class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-500">
            <option value="en">English</option><option value="sw">Swahili</option>
            <option value="ha">Hausa</option><option value="fr">Français</option>
            <option value="yo">Yoruba</option><option value="ig">Igbo</option>
          </select>
        </div>
        <button onclick="saveSettings()" class="bg-green-600 hover:bg-green-500 text-white py-2.5 px-6 rounded-xl font-semibold transition-all">
          Save Changes
        </button>
      </div>
    </div>
    <div class="card p-6 mt-4 border-red-100">
      <h3 class="font-bold text-gray-700 mb-3">Sign Out</h3>
      <button onclick="doLogout()" class="bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 py-2.5 px-6 rounded-xl font-medium transition-all flex items-center gap-2">
        <i class="fas fa-sign-out-alt"></i> Sign out of all devices
      </button>
    </div>
  </div>\`
}

async function saveSettings() {
  const res = await apiPut('/api/auth/me', {
    name: document.getElementById('settingName').value,
    language: document.getElementById('settingLang').value
  })
  if (res?.success) {
    USER.name = document.getElementById('settingName').value
    localStorage.setItem('okin_user', JSON.stringify(USER))
    document.getElementById('sidebarName').textContent = USER.name
    document.getElementById('userAvatar').textContent = USER.name[0].toUpperCase()
    alert('Settings saved!')
  }
}

// ─── FARM DETAIL MODAL ───────────────────────────────────────
let currentFarmId = null

async function openFarmDetail(farmId) {
  currentFarmId = farmId
  const farm = STATE.farms.find(f => f.id === farmId)
  if (!farm) return

  document.getElementById('farmDetailTitle').textContent = farm.name
  document.getElementById('farmDetailModal').classList.remove('hidden')
  document.getElementById('farmDetailContent').innerHTML = \`<div class="flex items-center gap-2 py-6 justify-center"><div class="w-6 h-6 border-4 border-green-200 border-t-green-500 rounded-full spin"></div><span class="text-green-600 text-sm">Loading farm data...</span></div>\`

  const [scansRes, alertsRes] = await Promise.all([
    apiGet('/api/farms/' + farmId + '/scans'),
    apiGet('/api/farms/' + farmId + '/alerts')
  ])

  const scans  = scansRes?.scans  || []
  const alerts = alertsRes?.alerts || []
  const latest = scans[0]

  document.getElementById('farmDetailContent').innerHTML = \`
  <div class="space-y-4">
    <!-- Farm info -->
    <div class="grid grid-cols-3 gap-3">
      <div class="bg-green-50 rounded-xl p-3 text-center">
        <p class="text-xs text-gray-400">Location</p>
        <p class="text-xs font-bold text-gray-700">\${farm.lat.toFixed(4)}, \${farm.lng.toFixed(4)}</p>
      </div>
      <div class="bg-blue-50 rounded-xl p-3 text-center">
        <p class="text-xs text-gray-400">Size</p>
        <p class="font-bold text-gray-700">\${farm.hectares}ha</p>
      </div>
      <div class="bg-amber-50 rounded-xl p-3 text-center">
        <p class="text-xs text-gray-400">Primary Crop</p>
        <p class="font-bold text-gray-700">\${farm.primary_crop || 'Auto'}</p>
      </div>
    </div>

    \${latest ? \`
    <!-- Latest scan results -->
    <div class="bg-gradient-to-r from-green-700 to-green-900 rounded-xl p-4 text-white">
      <p class="text-green-300 text-xs mb-2">LATEST SCAN — \${new Date(latest.scanned_at).toLocaleString()}</p>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div><p class="text-xs text-green-300">NDVI</p><p class="font-bold">\${parseFloat(latest.ndvi||0).toFixed(3)}</p></div>
        <div><p class="text-xs text-green-300">Health</p><p class="font-bold">\${latest.vegetation_health || 'N/A'}</p></div>
        <div><p class="text-xs text-green-300">Temp</p><p class="font-bold">\${latest.temperature_c !== null ? latest.temperature_c + '°C' : 'N/A'}</p></div>
        <div><p class="text-xs text-green-300">Yield/ha</p><p class="font-bold">\${latest.yield_forecast_per_ha ? parseFloat(latest.yield_forecast_per_ha).toFixed(1) + 't' : 'N/A'}</p></div>
      </div>
      \${latest.crop_detected ? \`<div class="mt-3 bg-white/10 rounded-lg p-2.5 text-xs">
        <span class="text-green-300">Crop detected: </span>
        <span class="font-bold">\${latest.crop_detected}</span>
        \${latest.growth_stage ? \` · \${latest.growth_stage}\` : ''}
      </div>\` : ''}
    </div>
    \` : \`<div class="bg-gray-50 rounded-xl p-4 text-center text-gray-400 text-sm">No scans yet. Click "Scan Now" to run your first scan.</div>\`}

    <!-- Alerts for this farm -->
    \${alerts.length > 0 ? \`
    <div>
      <p class="font-semibold text-gray-700 mb-2 text-sm">Recent Alerts (\${alerts.length})</p>
      <div class="space-y-2 max-h-40 overflow-y-auto">\${alerts.slice(0,6).map(a => alertCard(a, false)).join('')}</div>
    </div>\` : ''}

    <!-- Scan history -->
    \${scans.length > 0 ? \`
    <div>
      <p class="font-semibold text-gray-700 mb-2 text-sm">Scan History (\${scans.length} total)</p>
      <div class="overflow-x-auto">
        <table class="w-full text-xs">
          <thead><tr class="bg-gray-50 text-gray-500">
            <th class="px-3 py-2 text-left">Date</th>
            <th class="px-3 py-2 text-left">NDVI</th>
            <th class="px-3 py-2 text-left">Temp</th>
            <th class="px-3 py-2 text-left">Rain</th>
            <th class="px-3 py-2 text-left">Crop</th>
            <th class="px-3 py-2 text-left">Yield/ha</th>
          </tr></thead>
          <tbody>\${scans.slice(0,10).map(s => \`<tr class="border-b border-gray-50 hover:bg-gray-50">
            <td class="px-3 py-2">\${new Date(s.scanned_at).toLocaleDateString()}</td>
            <td class="px-3 py-2 font-mono">\${parseFloat(s.ndvi||0).toFixed(3)}</td>
            <td class="px-3 py-2">\${s.temperature_c !== null ? s.temperature_c + '°C' : '—'}</td>
            <td class="px-3 py-2">\${s.rainfall_mm !== null ? s.rainfall_mm + 'mm' : '—'}</td>
            <td class="px-3 py-2">\${s.crop_detected || '—'}</td>
            <td class="px-3 py-2">\${s.yield_forecast_per_ha ? parseFloat(s.yield_forecast_per_ha).toFixed(1)+'t' : '—'}</td>
          </tr>\`).join('')}</tbody>
        </table>
      </div>
    </div>\` : ''}
  </div>\`
}

function closeFarmDetail() {
  document.getElementById('farmDetailModal').classList.add('hidden')
  currentFarmId = null
}

async function triggerManualScan() {
  if (!currentFarmId) return
  const btn = document.getElementById('scanNowBtn')
  btn.innerHTML = '<i class="fas fa-circle-notch spin"></i> Scanning...'
  btn.disabled = true
  await apiPost('/api/farms/' + currentFarmId + '/scan', {})
  await loadAll()
  await openFarmDetail(currentFarmId)
  btn.innerHTML = '<i class="fas fa-radar"></i> Scan Now'
  btn.disabled = false
}

async function triggerScanForFarm(farmId) {
  await apiPost('/api/farms/' + farmId + '/scan', {})
  await loadAll()
  renderFarms()
}

async function deleteFarm(farmId) {
  if (!confirm('Delete this farm and all its data? This cannot be undone.')) return
  await apiDelete('/api/farms/' + farmId)
  await loadAll()
  renderFarms()
}

// ─── ADD FARM MODAL ──────────────────────────────────────────
function showAddFarmModal() {
  document.getElementById('addFarmModal').classList.remove('hidden')
}
function closeModal() {
  document.getElementById('addFarmModal').classList.add('hidden')
}

function detectGPS() {
  if (!navigator.geolocation) return alert('GPS not supported')
  navigator.geolocation.getCurrentPosition(
    pos => {
      document.getElementById('farmLat').value = pos.coords.latitude.toFixed(4)
      document.getElementById('farmLng').value = pos.coords.longitude.toFixed(4)
    },
    () => alert('GPS failed. Enter coordinates manually.')
  )
}

async function doAddFarm(e) {
  e.preventDefault()
  const btn = document.getElementById('addFarmBtn')
  btn.disabled = true
  btn.innerHTML = '<i class="fas fa-circle-notch spin"></i> Adding farm & running first scan...'
  document.getElementById('addFarmError').classList.add('hidden')

  const res = await apiPost('/api/farms', {
    name:               document.getElementById('farmName').value,
    lat:                parseFloat(document.getElementById('farmLat').value),
    lng:                parseFloat(document.getElementById('farmLng').value),
    hectares:           parseFloat(document.getElementById('farmHa').value) || 2.5,
    primary_crop:       document.getElementById('farmCrop').value,
    scan_interval_hours:parseInt(document.getElementById('farmScanInterval').value)
  })

  btn.disabled = false
  btn.innerHTML = '<i class="fas fa-satellite"></i> Add Farm & Start Monitoring'

  if (res?.error) {
    document.getElementById('addFarmError').classList.remove('hidden')
    document.getElementById('addFarmError').textContent = res.error
    return
  }

  closeModal()
  await loadAll()
  showView('overview')
}
</script>
</body>
</html>`
}
