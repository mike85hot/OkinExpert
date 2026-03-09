export function getHomePage(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>OkinExpert — Agricultural Intelligence for Africa</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
  <style>
    * { font-family: 'Inter', sans-serif; }
    h1,h2,h3,.brand { font-family: 'Space Grotesk', sans-serif; }

    :root {
      --green-deep: #0a5c2e;
      --green-mid: #16a34a;
      --green-light: #22c55e;
      --gold: #f59e0b;
      --earth: #92400e;
      --sky: #0ea5e9;
      --bg: #f0fdf4;
    }

    body { background: var(--bg); }

    /* Hero gradient */
    .hero-bg {
      background: linear-gradient(135deg, #052e16 0%, #14532d 40%, #15803d 70%, #166534 100%);
      position: relative; overflow: hidden;
    }
    .hero-bg::before {
      content:''; position:absolute; inset:0;
      background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Ccircle cx='40' cy='40' r='1.5' fill='%2322c55e' opacity='0.3'/%3E%3C/svg%3E") repeat;
    }

    /* Pulse dot */
    .pulse-dot { position:relative; display:inline-block; }
    .pulse-dot::after {
      content:''; position:absolute; top:50%; left:50%; transform:translate(-50%,-50%);
      width:20px; height:20px; border-radius:50%;
      background: rgba(34,197,94,0.5); animation: pulse 2s infinite;
    }
    @keyframes pulse { 0%{transform:translate(-50%,-50%) scale(1);opacity:1} 100%{transform:translate(-50%,-50%) scale(2.5);opacity:0} }

    /* Card hover */
    .module-card { transition: all 0.3s cubic-bezier(.4,0,.2,1); cursor:pointer; }
    .module-card:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(0,0,0,0.12); }
    .module-card.active { ring: 2px solid #16a34a; }

    /* Tab indicator */
    .tab-btn.active { background: #16a34a; color: white; }

    /* Scrollbar */
    ::-webkit-scrollbar { width:4px; }
    ::-webkit-scrollbar-track { background:#f0fdf4; }
    ::-webkit-scrollbar-thumb { background:#16a34a; border-radius:4px; }

    /* Chat bubble */
    .chat-bubble-user { background: #16a34a; color:white; border-radius:18px 18px 4px 18px; }
    .chat-bubble-ai { background: white; border-radius:18px 18px 18px 4px; box-shadow:0 2px 8px rgba(0,0,0,0.08); }

    /* Satellite map */
    .farm-map { background: linear-gradient(135deg, #064e3b, #065f46, #047857, #059669); position:relative; overflow:hidden; }
    .farm-map::after {
      content:''; position:absolute; inset:0;
      background: radial-gradient(circle at 50% 50%, rgba(34,197,94,0.3) 0%, transparent 70%);
      animation: scan 3s infinite;
    }
    @keyframes scan { 0%,100%{opacity:0.4} 50%{opacity:1} }

    /* Loading spinner */
    .spin { animation: spin 1s linear infinite; }
    @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }

    /* Result card animation */
    .slide-in { animation: slideIn 0.4s ease-out; }
    @keyframes slideIn { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }

    /* Gauge */
    .gauge-fill { transition: width 1.2s cubic-bezier(.4,0,.2,1); }

    /* Floating action */
    .fab { box-shadow: 0 8px 24px rgba(22,163,74,0.4); }

    /* Language pill */
    .lang-pill { cursor:pointer; transition:all 0.2s; }
    .lang-pill.selected { background:#16a34a; color:white; }

    /* Alert pulse */
    .alert-blink { animation: alertPulse 2s infinite; }
    @keyframes alertPulse { 0%,100%{background-color:#fef3c7} 50%{background-color:#fde68a} }
  </style>
</head>
<body class="min-h-screen">

<!-- ═══════════════════════════════════════════════════════════════
     HEADER
══════════════════════════════════════════════════════════════════ -->
<header class="hero-bg text-white">
  <div class="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
    <div class="flex items-center gap-3">
      <div class="w-10 h-10 bg-green-400 rounded-xl flex items-center justify-center">
        <i class="fas fa-seedling text-green-900 text-lg"></i>
      </div>
      <div>
        <h1 class="brand text-xl font-bold text-white">OkinExpert</h1>
        <p class="text-green-300 text-xs">Agricultural Intelligence for Africa</p>
      </div>
    </div>
    <div class="flex items-center gap-3">
      <div class="hidden md:flex items-center gap-2 bg-green-800/50 px-3 py-1.5 rounded-full">
        <div class="pulse-dot w-2 h-2 bg-green-400 rounded-full"></div>
        <span class="text-green-300 text-xs font-medium">AI Online</span>
      </div>
      <div id="langSelector" class="flex gap-1">
        <span class="lang-pill selected text-xs px-2 py-1 rounded-full bg-green-700" data-lang="en">EN</span>
        <span class="lang-pill text-xs px-2 py-1 rounded-full bg-green-800/50" data-lang="sw">SW</span>
        <span class="lang-pill text-xs px-2 py-1 rounded-full bg-green-800/50" data-lang="fr">FR</span>
        <span class="lang-pill text-xs px-2 py-1 rounded-full bg-green-800/50" data-lang="ha">HA</span>
        <span class="lang-pill text-xs px-2 py-1 rounded-full bg-green-800/50" data-lang="yo">YO</span>
      </div>
    </div>
  </div>

  <!-- Hero section -->
  <div class="max-w-7xl mx-auto px-4 pt-8 pb-12 relative z-10">
    <div class="grid lg:grid-cols-2 gap-8 items-center">
      <div>
        <div class="inline-flex items-center gap-2 bg-green-800/60 border border-green-600/50 rounded-full px-4 py-1.5 mb-4">
          <i class="fas fa-satellite text-green-400 text-xs"></i>
          <span class="text-green-300 text-xs font-medium">Satellite-Powered · AI-Driven · Africa-First</span>
        </div>
        <h2 class="brand text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
          Your Farm.<br>
          <span class="text-green-400">Precise Intelligence.</span><br>
          Better Harvests.
        </h2>
        <p class="text-green-200 mb-6 leading-relaxed">
          OkinExpert locks onto your exact farm location and delivers real-time crop recommendations, yield forecasts, irrigation schedules, and market intelligence — all in simple language.
        </p>
        <div class="flex flex-wrap gap-3">
          <button onclick="detectGPS()" class="fab bg-green-500 hover:bg-green-400 text-white px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 transition-all">
            <i class="fas fa-location-crosshairs"></i> Detect My Farm
          </button>
          <button onclick="openModule('chat')" class="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 transition-all">
            <i class="fas fa-comments"></i> Ask AI
          </button>
        </div>
      </div>

      <!-- Coordinates Input Card -->
      <div class="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-5">
        <div class="flex items-center gap-2 mb-4">
          <i class="fas fa-map-marker-alt text-green-400"></i>
          <span class="text-white font-semibold">Enter Farm Coordinates</span>
        </div>
        <div class="grid grid-cols-2 gap-3 mb-3">
          <div>
            <label class="text-green-300 text-xs mb-1 block">Latitude</label>
            <input id="latInput" type="number" step="0.0001" placeholder="e.g. 9.0820" value="9.0820"
              class="w-full bg-white/10 border border-white/20 text-white placeholder-green-400/50 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-400">
          </div>
          <div>
            <label class="text-green-300 text-xs mb-1 block">Longitude</label>
            <input id="lngInput" type="number" step="0.0001" placeholder="e.g. 8.6753" value="8.6753"
              class="w-full bg-white/10 border border-white/20 text-white placeholder-green-400/50 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-400">
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3 mb-3">
          <div>
            <label class="text-green-300 text-xs mb-1 block">Crop</label>
            <select id="cropInput" class="w-full bg-white/10 border border-white/20 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-400">
              <option value="Maize">Maize</option>
              <option value="Cassava">Cassava</option>
              <option value="Yam">Yam</option>
              <option value="Sorghum">Sorghum</option>
              <option value="Millet">Millet</option>
              <option value="Rice">Rice</option>
              <option value="Cowpea">Cowpea</option>
              <option value="Groundnut">Groundnut</option>
              <option value="Soybean">Soybean</option>
              <option value="Tomato">Tomato</option>
              <option value="Onion">Onion</option>
              <option value="Pepper">Pepper</option>
              <option value="Cotton">Cotton</option>
              <option value="Sesame">Sesame</option>
            </select>
          </div>
          <div>
            <label class="text-green-300 text-xs mb-1 block">Farm Size (ha)</label>
            <input id="haInput" type="number" placeholder="2.5" value="2.5" min="0.1" step="0.5"
              class="w-full bg-white/10 border border-white/20 text-white placeholder-green-400/50 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-400">
          </div>
        </div>
        <button onclick="runFarmScan()" class="w-full bg-green-500 hover:bg-green-400 text-white py-2.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all">
          <i class="fas fa-radar"></i> Run Full Farm Scan
        </button>
      </div>
    </div>

    <!-- Stats bar -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
      <div class="bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-center">
        <p class="text-2xl font-bold text-green-400">90%</p>
        <p class="text-green-300 text-xs">Yield Accuracy</p>
      </div>
      <div class="bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-center">
        <p class="text-2xl font-bold text-green-400">30%</p>
        <p class="text-green-300 text-xs">Water Saved</p>
      </div>
      <div class="bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-center">
        <p class="text-2xl font-bold text-green-400">10m</p>
        <p class="text-green-300 text-xs">Satellite Resolution</p>
      </div>
      <div class="bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-center">
        <p class="text-2xl font-bold text-green-400">5+</p>
        <p class="text-green-300 text-xs">African Languages</p>
      </div>
    </div>
  </div>
</header>

<!-- ═══════════════════════════════════════════════════════════════
     MODULE CARDS
══════════════════════════════════════════════════════════════════ -->
<section class="max-w-7xl mx-auto px-4 py-8">
  <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
    <div class="module-card bg-white rounded-2xl p-4 border border-green-100 flex flex-col items-center text-center" onclick="openModule('location')">
      <div class="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-3">
        <i class="fas fa-satellite text-green-600 text-xl"></i>
      </div>
      <h3 class="font-bold text-gray-800 text-sm mb-1">Location Intel</h3>
      <p class="text-gray-500 text-xs">Soil, climate & satellite</p>
    </div>
    <div class="module-card bg-white rounded-2xl p-4 border border-blue-100 flex flex-col items-center text-center" onclick="openModule('yield')">
      <div class="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-3">
        <i class="fas fa-chart-line text-blue-600 text-xl"></i>
      </div>
      <h3 class="font-bold text-gray-800 text-sm mb-1">InstaYield™</h3>
      <p class="text-gray-500 text-xs">AI yield prediction</p>
    </div>
    <div class="module-card bg-white rounded-2xl p-4 border border-amber-100 flex flex-col items-center text-center" onclick="openModule('market')">
      <div class="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-3">
        <i class="fas fa-chart-bar text-amber-600 text-xl"></i>
      </div>
      <h3 class="font-bold text-gray-800 text-sm mb-1">Market Intel</h3>
      <p class="text-gray-500 text-xs">Prices & timing</p>
    </div>
    <div class="module-card bg-white rounded-2xl p-4 border border-orange-100 flex flex-col items-center text-center" onclick="openModule('production')">
      <div class="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-3">
        <i class="fas fa-tasks text-orange-600 text-xl"></i>
      </div>
      <h3 class="font-bold text-gray-800 text-sm mb-1">Production AI</h3>
      <p class="text-gray-500 text-xs">Crop management</p>
    </div>
    <div class="module-card bg-white rounded-2xl p-4 border border-sky-100 flex flex-col items-center text-center" onclick="openModule('irrigation')">
      <div class="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center mb-3">
        <i class="fas fa-tint text-sky-600 text-xl"></i>
      </div>
      <h3 class="font-bold text-gray-800 text-sm mb-1">Irrigation AI</h3>
      <p class="text-gray-500 text-xs">Water scheduling</p>
    </div>
    <div class="module-card bg-white rounded-2xl p-4 border border-purple-100 flex flex-col items-center text-center" onclick="openModule('harvest')">
      <div class="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-3">
        <i class="fas fa-camera text-purple-600 text-xl"></i>
      </div>
      <h3 class="font-bold text-gray-800 text-sm mb-1">Harvest CV</h3>
      <p class="text-gray-500 text-xs">Vision intelligence</p>
    </div>
  </div>

  <!-- ─── MAIN PANEL ─── -->
  <div id="mainPanel" class="min-h-[600px]">
    <!-- Default: Welcome state -->
    <div id="welcomePanel" class="flex flex-col items-center justify-center py-16 text-center">
      <div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
        <i class="fas fa-seedling text-green-600 text-3xl"></i>
      </div>
      <h3 class="text-xl font-bold text-gray-700 mb-2">Ready to analyze your farm</h3>
      <p class="text-gray-500 max-w-md">Click <strong>Detect My Farm</strong> to use your GPS, enter coordinates above, or select any module to get started.</p>
      <div class="mt-6 grid grid-cols-2 md:grid-cols-3 gap-3 max-w-xl">
        <div class="bg-green-50 rounded-xl p-3 text-left border border-green-100">
          <i class="fas fa-location-dot text-green-500 mb-1"></i>
          <p class="text-xs text-gray-600 font-medium">Hyper-local intelligence down to 10m precision</p>
        </div>
        <div class="bg-blue-50 rounded-xl p-3 text-left border border-blue-100">
          <i class="fas fa-brain text-blue-500 mb-1"></i>
          <p class="text-xs text-gray-600 font-medium">AI models trained on African farm data 2010–2024</p>
        </div>
        <div class="bg-amber-50 rounded-xl p-3 text-left border border-amber-100">
          <i class="fas fa-leaf text-amber-500 mb-1"></i>
          <p class="text-xs text-gray-600 font-medium">22 crop types · 7 African climate zones</p>
        </div>
      </div>
    </div>

    <!-- Loading -->
    <div id="loadingPanel" class="hidden flex flex-col items-center justify-center py-16">
      <div class="w-16 h-16 border-4 border-green-200 border-t-green-500 rounded-full spin mb-4"></div>
      <p class="text-green-700 font-semibold" id="loadingText">Analyzing farm data...</p>
      <p class="text-gray-500 text-sm mt-1">Fetching satellite imagery · Running AI models</p>
    </div>

    <!-- Results -->
    <div id="resultsPanel" class="hidden"></div>
  </div>
</section>

<!-- ═══════════════════════════════════════════════════════════════
     CHAT WIDGET
══════════════════════════════════════════════════════════════════ -->
<div id="chatWidget" class="fixed bottom-6 right-6 z-50 hidden">
  <div class="bg-white rounded-2xl shadow-2xl w-80 md:w-96 flex flex-col overflow-hidden border border-green-100" style="height:520px">
    <!-- Chat header -->
    <div class="bg-gradient-to-r from-green-700 to-green-600 p-4 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="w-9 h-9 bg-green-400 rounded-xl flex items-center justify-center">
          <i class="fas fa-robot text-green-900"></i>
        </div>
        <div>
          <p class="text-white font-semibold text-sm">OkinExpert AI</p>
          <div class="flex items-center gap-1">
            <div class="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
            <span class="text-green-300 text-xs">Online · Multilingual</span>
          </div>
        </div>
      </div>
      <button onclick="closeChat()" class="text-white/70 hover:text-white">
        <i class="fas fa-times"></i>
      </button>
    </div>

    <!-- Language selector inside chat -->
    <div class="bg-green-50 px-4 py-2 flex gap-2 overflow-x-auto border-b border-green-100">
      <span class="text-gray-500 text-xs py-1">Lang:</span>
      <span class="lang-pill-chat selected text-xs px-2 py-1 rounded-full bg-green-600 text-white cursor-pointer" data-lang="en">EN</span>
      <span class="lang-pill-chat text-xs px-2 py-1 rounded-full bg-gray-200 cursor-pointer" data-lang="sw">Swahili</span>
      <span class="lang-pill-chat text-xs px-2 py-1 rounded-full bg-gray-200 cursor-pointer" data-lang="fr">Français</span>
      <span class="lang-pill-chat text-xs px-2 py-1 rounded-full bg-gray-200 cursor-pointer" data-lang="ha">Hausa</span>
      <span class="lang-pill-chat text-xs px-2 py-1 rounded-full bg-gray-200 cursor-pointer" data-lang="yo">Yoruba</span>
    </div>

    <!-- Messages -->
    <div id="chatMessages" class="flex-1 overflow-y-auto p-4 space-y-3">
      <div class="flex gap-2">
        <div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
          <i class="fas fa-seedling text-green-600 text-xs"></i>
        </div>
        <div class="chat-bubble-ai p-3 max-w-xs">
          <p class="text-sm text-gray-700">Hello! I'm OkinExpert. Ask me about your crops, soil, irrigation, market prices, or any farm challenge. I speak English, Swahili, Hausa, Yoruba, Igbo & French! 🌱</p>
        </div>
      </div>

      <div class="flex gap-2">
        <div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
          <i class="fas fa-seedling text-green-600 text-xs"></i>
        </div>
        <div class="chat-bubble-ai p-3 max-w-xs">
          <p class="text-xs text-gray-500 mb-2">Quick questions:</p>
          <div class="flex flex-wrap gap-1">
            <button onclick="sendQuickMsg('When should I plant maize?')" class="text-xs bg-green-50 text-green-700 border border-green-200 rounded-full px-2 py-1">🌽 Plant maize?</button>
            <button onclick="sendQuickMsg('How much water does my crop need?')" class="text-xs bg-blue-50 text-blue-700 border border-blue-200 rounded-full px-2 py-1">💧 Water needs?</button>
            <button onclick="sendQuickMsg('What are current market prices?')" class="text-xs bg-amber-50 text-amber-700 border border-amber-200 rounded-full px-2 py-1">💰 Prices?</button>
            <button onclick="sendQuickMsg('How do I identify pest damage?')" class="text-xs bg-red-50 text-red-700 border border-red-200 rounded-full px-2 py-1">🐛 Pests?</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Input -->
    <div class="p-3 border-t border-gray-100 bg-white">
      <div class="flex gap-2">
        <input id="chatInput" type="text" placeholder="Ask about your farm..."
          class="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-green-400"
          onkeydown="if(event.key==='Enter') sendChat()">
        <button onclick="sendChat()" class="bg-green-500 hover:bg-green-600 text-white w-9 h-9 rounded-xl flex items-center justify-center transition-all">
          <i class="fas fa-paper-plane text-sm"></i>
        </button>
      </div>
    </div>
  </div>
</div>

<!-- FAB Chat Button -->
<button id="chatFab" onclick="openModule('chat')"
  class="fab fixed bottom-6 right-6 z-40 bg-green-600 hover:bg-green-500 text-white w-14 h-14 rounded-full flex items-center justify-center transition-all">
  <i class="fas fa-comments text-xl"></i>
</button>

<!-- ═══════════════════════════════════════════════════════════════
     FOOTER
══════════════════════════════════════════════════════════════════ -->
<footer class="bg-gray-900 text-gray-400 py-10 mt-12">
  <div class="max-w-7xl mx-auto px-4">
    <div class="grid md:grid-cols-4 gap-8 mb-8">
      <div>
        <div class="flex items-center gap-2 mb-3">
          <div class="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
            <i class="fas fa-seedling text-white text-sm"></i>
          </div>
          <span class="brand text-white font-bold">OkinExpert</span>
        </div>
        <p class="text-sm">The agricultural intelligence layer for Africa. Precise data, clear decisions, better harvests.</p>
      </div>
      <div>
        <h4 class="text-white font-semibold mb-3">Modules</h4>
        <ul class="space-y-1.5 text-sm">
          <li><a href="#" onclick="openModule('location')" class="hover:text-green-400">Location Intelligence</a></li>
          <li><a href="#" onclick="openModule('yield')" class="hover:text-green-400">InstaYield™ Prediction</a></li>
          <li><a href="#" onclick="openModule('market')" class="hover:text-green-400">Market Intelligence</a></li>
          <li><a href="#" onclick="openModule('irrigation')" class="hover:text-green-400">Irrigation AI</a></li>
        </ul>
      </div>
      <div>
        <h4 class="text-white font-semibold mb-3">Data Sources</h4>
        <ul class="space-y-1.5 text-sm">
          <li>Sentinel-2 / MODIS Satellite</li>
          <li>CHIRPS Rainfall Data</li>
          <li>ERA5 Climate Reanalysis</li>
          <li>FEWS NET / WFP Markets</li>
          <li>GLEAM Soil Moisture</li>
        </ul>
      </div>
      <div>
        <h4 class="text-white font-semibold mb-3">Languages</h4>
        <div class="flex flex-wrap gap-2">
          <span class="bg-green-900/50 text-green-400 text-xs px-2 py-1 rounded-full">English</span>
          <span class="bg-green-900/50 text-green-400 text-xs px-2 py-1 rounded-full">Swahili</span>
          <span class="bg-green-900/50 text-green-400 text-xs px-2 py-1 rounded-full">Hausa</span>
          <span class="bg-green-900/50 text-green-400 text-xs px-2 py-1 rounded-full">Yoruba</span>
          <span class="bg-green-900/50 text-green-400 text-xs px-2 py-1 rounded-full">Igbo</span>
          <span class="bg-green-900/50 text-green-400 text-xs px-2 py-1 rounded-full">French</span>
          <span class="bg-green-900/50 text-green-400 text-xs px-2 py-1 rounded-full">Amharic</span>
        </div>
      </div>
    </div>
    <div class="border-t border-gray-800 pt-6 text-center text-sm">
      <p>© 2025 OkinExpert · Agricultural Intelligence for Africa · Powered by Satellite + AI</p>
    </div>
  </div>
</footer>

<script>
// ──────────────────────────────────────────────────────────────
// STATE
// ──────────────────────────────────────────────────────────────
let currentLang = 'en'
let currentModule = null
let farmData = {}

// ──────────────────────────────────────────────────────────────
// GPS DETECTION
// ──────────────────────────────────────────────────────────────
function detectGPS() {
  if (!navigator.geolocation) {
    alert('GPS not supported on this browser. Please enter coordinates manually.')
    return
  }
  showLoading('Detecting GPS location...')
  navigator.geolocation.getCurrentPosition(
    pos => {
      const lat = pos.coords.latitude
      const lng = pos.coords.longitude
      document.getElementById('latInput').value = lat.toFixed(4)
      document.getElementById('lngInput').value = lng.toFixed(4)
      farmData.lat = lat; farmData.lng = lng
      runFarmScan()
    },
    err => {
      hideLoading()
      showPanel('welcome')
      alert('GPS detection failed. Please enter coordinates manually.\\n\\nTry coordinates like:\\nNigeria: 9.0820, 8.6753\\nKenya: -1.2921, 36.8219\\nEthiopia: 9.1450, 40.4897')
    },
    { timeout: 10000 }
  )
}

// ──────────────────────────────────────────────────────────────
// MODULE ROUTER
// ──────────────────────────────────────────────────────────────
function openModule(mod) {
  currentModule = mod
  const lat = parseFloat(document.getElementById('latInput').value) || 9.0820
  const lng = parseFloat(document.getElementById('lngInput').value) || 8.6753
  const crop = document.getElementById('cropInput').value || 'Maize'
  const hectares = parseFloat(document.getElementById('haInput').value) || 2.5
  farmData = { lat, lng, crop, hectares }

  if (mod === 'chat') {
    document.getElementById('chatFab').classList.add('hidden')
    document.getElementById('chatWidget').classList.remove('hidden')
    return
  }

  if (mod === 'location') {
    showLoading('Fetching satellite data for your farm...')
    fetch('/api/location', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lat, lng })
    }).then(r => r.json()).then(d => renderLocation(d))
    return
  }

  if (mod === 'yield') {
    showLoading('Running InstaYield™ AI model...')
    fetch('/api/yield', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lat, lng, crop, hectares, season: 'wet' })
    }).then(r => r.json()).then(d => renderYield(d))
    return
  }

  if (mod === 'market') {
    showLoading('Fetching market intelligence...')
    fetch('/api/market', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ crop, region: 'West Africa', season: 'wet' })
    }).then(r => r.json()).then(d => renderMarket(d))
    return
  }

  if (mod === 'production') {
    showLoading('Building production plan...')
    fetch('/api/production', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ crop, soilType: 'loamy', stage: 'planting' })
    }).then(r => r.json()).then(d => renderProduction(d))
    return
  }

  if (mod === 'irrigation') {
    showLoading('Calculating irrigation schedule...')
    fetch('/api/irrigation', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lat, lng, crop, hectares })
    }).then(r => r.json()).then(d => renderIrrigation(d))
    return
  }

  if (mod === 'harvest') {
    showLoading('Analyzing harvest intelligence...')
    const plantedDate = new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    fetch('/api/harvest', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ crop, plantedDate, hectares, region: 'West Africa' })
    }).then(r => r.json()).then(d => renderHarvest(d))
    return
  }
}

function runFarmScan() {
  const lat = parseFloat(document.getElementById('latInput').value) || 9.0820
  const lng = parseFloat(document.getElementById('lngInput').value) || 8.6753
  const crop = document.getElementById('cropInput').value || 'Maize'
  const hectares = parseFloat(document.getElementById('haInput').value) || 2.5
  farmData = { lat, lng, crop, hectares }

  showLoading('Running full farm scan — satellite + AI...')
  fetch('/api/farm-scan', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ lat, lng, crop, hectares })
  }).then(r => r.json()).then(d => renderFarmScan(d))
}

// ──────────────────────────────────────────────────────────────
// UI HELPERS
// ──────────────────────────────────────────────────────────────
function showLoading(text) {
  document.getElementById('welcomePanel').classList.add('hidden')
  document.getElementById('loadingPanel').classList.remove('hidden')
  document.getElementById('loadingPanel').classList.add('flex')
  document.getElementById('resultsPanel').classList.add('hidden')
  document.getElementById('loadingText').textContent = text
}
function hideLoading() {
  document.getElementById('loadingPanel').classList.add('hidden')
  document.getElementById('loadingPanel').classList.remove('flex')
}
function showPanel(type) {
  hideLoading()
  document.getElementById('welcomePanel').classList.toggle('hidden', type !== 'welcome')
  document.getElementById('resultsPanel').classList.toggle('hidden', type !== 'results')
}
function renderResults(html) {
  hideLoading()
  const panel = document.getElementById('resultsPanel')
  panel.classList.remove('hidden')
  panel.innerHTML = html
  panel.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function badge(text, color) {
  const c = { green:'bg-green-100 text-green-700', red:'bg-red-100 text-red-700', amber:'bg-amber-100 text-amber-700', blue:'bg-blue-100 text-blue-700', purple:'bg-purple-100 text-purple-700', gray:'bg-gray-100 text-gray-600' }
  return \`<span class="text-xs px-2 py-0.5 rounded-full font-medium \${c[color]||c.gray}">\${text}</span>\`
}

function sectionHeader(icon, title, subtitle, color='green') {
  return \`<div class="flex items-center gap-3 mb-6">
    <div class="w-10 h-10 bg-\${color}-100 rounded-xl flex items-center justify-center">
      <i class="\${icon} text-\${color}-600 text-lg"></i>
    </div>
    <div>
      <h2 class="font-bold text-gray-800">\${title}</h2>
      <p class="text-gray-500 text-xs">\${subtitle}</p>
    </div>
  </div>\`
}

function infoRow(label, value, icon='') {
  return \`<div class="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
    <span class="text-gray-500 text-sm">\${icon ? '<i class="'+icon+' text-gray-400 mr-2 w-4"></i>' : ''}\${label}</span>
    <span class="font-semibold text-gray-800 text-sm">\${value}</span>
  </div>\`
}

function progressBar(label, value, max, color='green') {
  const pct = Math.min(100, (value/max)*100)
  return \`<div class="mb-3">
    <div class="flex justify-between mb-1">
      <span class="text-xs text-gray-600">\${label}</span>
      <span class="text-xs font-bold text-\${color}-700">\${value}\${typeof max==='string'?max:'/' + max}</span>
    </div>
    <div class="bg-gray-100 rounded-full h-2">
      <div class="gauge-fill bg-\${color}-500 h-2 rounded-full" style="width:\${pct}%"></div>
    </div>
  </div>\`
}

function backBtn() {
  return \`<button onclick="showPanel('welcome')" class="mb-4 text-green-700 hover:text-green-900 flex items-center gap-2 text-sm font-medium">
    <i class="fas fa-arrow-left"></i> Back to Dashboard
  </button>\`
}

// ──────────────────────────────────────────────────────────────
// FARM SCAN RENDER
// ──────────────────────────────────────────────────────────────
function renderFarmScan(d) {
  const score = d.summary.farm_health_score
  const scoreColor = score >= 80 ? 'green' : score >= 60 ? 'amber' : 'red'
  const loc = d.location
  const yld = d.yield_forecast
  const mkt = d.market
  const irr = d.irrigation

  renderResults(\`
  <div class="slide-in">
    \${backBtn()}
    <div class="grid lg:grid-cols-3 gap-4">

      <!-- SCORE CARD -->
      <div class="bg-gradient-to-br from-green-700 to-green-900 rounded-2xl p-5 text-white">
        <p class="text-green-300 text-xs mb-3 font-medium">FARM HEALTH SCORE</p>
        <div class="text-6xl font-bold mb-1">\${score}</div>
        <div class="text-green-300 text-sm mb-4">/100 · \${score>=80?'Excellent':score>=60?'Good':'Needs Attention'}</div>
        <div class="bg-green-600/50 rounded-xl p-3 mb-3">
          <p class="text-xs text-green-300 mb-1">Location</p>
          <p class="font-semibold text-sm">\${loc.coordinates.lat.toFixed(4)}, \${loc.coordinates.lng.toFixed(4)}</p>
          <p class="text-green-300 text-xs">\${loc.climate_zone} Zone</p>
        </div>
        <div class="bg-green-600/50 rounded-xl p-3">
          <p class="text-xs text-green-300 mb-1">Projected Revenue</p>
          <p class="font-bold text-lg">\${d.summary.estimated_income}</p>
        </div>
        <div class="mt-3 text-xs bg-amber-500/20 border border-amber-400/30 rounded-lg p-2">
          <i class="fas fa-exclamation-triangle text-amber-400 mr-1"></i>
          \${d.summary.key_risk}
        </div>
      </div>

      <!-- LOCATION + SOIL -->
      <div class="bg-white rounded-2xl p-5 border border-gray-100">
        \${sectionHeader('fas fa-satellite', 'Satellite Data', 'Sentinel-2 · ' + loc.satellite_data.last_updated)}
        <div class="farm-map rounded-xl h-28 mb-4 flex items-center justify-center relative">
          <div class="text-center z-10 relative">
            <i class="fas fa-map-marker-alt text-red-400 text-2xl mb-1"></i>
            <p class="text-white text-xs font-bold">\${loc.climate_zone}</p>
            <p class="text-green-300 text-xs">NDVI: \${loc.vegetation.ndvi_index}</p>
          </div>
        </div>
        \${infoRow('Climate Zone', loc.climate_zone)}
        \${infoRow('Soil Type', loc.soil.type, 'fas fa-layer-group')}
        \${infoRow('Annual Rainfall', loc.annual_rainfall, 'fas fa-cloud-rain')}
        \${infoRow('Vegetation Health', loc.vegetation.health, 'fas fa-leaf')}
        \${infoRow('Soil Fertility', loc.soil.fertility, 'fas fa-flask')}
        <div class="mt-3">
          <p class="text-xs text-gray-500 mb-2">Recommended Crops</p>
          <div class="flex flex-wrap gap-1">
            \${loc.recommended_crops.slice(0,4).map(c => \`<span class="text-xs bg-green-50 text-green-700 border border-green-200 rounded-full px-2 py-0.5">\${c}</span>\`).join('')}
          </div>
        </div>
      </div>

      <!-- YIELD -->
      <div class="bg-white rounded-2xl p-5 border border-gray-100">
        \${sectionHeader('fas fa-chart-line', 'InstaYield™', 'AI Prediction · ' + yld.yield_forecast.confidence + ' confidence', 'blue')}
        <div class="bg-blue-50 rounded-xl p-4 mb-4 text-center">
          <p class="text-3xl font-bold text-blue-700">\${yld.yield_forecast.total_farm}</p>
          <p class="text-blue-500 text-sm">Expected total yield</p>
          <p class="text-xs text-blue-400 mt-1">\${yld.yield_forecast.per_hectare} per hectare</p>
        </div>
        \${infoRow('Plant Window', yld.planting_calendar.optimal_window, 'fas fa-calendar')}
        \${infoRow('Harvest Window', yld.harvest_window, 'fas fa-harvest')}
        \${infoRow('Soil Readiness', yld.planting_calendar.soil_readiness)}
        <div class="mt-3">
          <p class="text-xs text-gray-500 mb-2">Season Risks</p>
          \${yld.risk_alerts.map(r => \`<div class="flex items-center gap-2 mb-1">
            <span class="w-2 h-2 rounded-full \${r.level==='High'?'bg-red-400':r.level==='Medium'?'bg-amber-400':'bg-green-400'}"></span>
            <span class="text-xs text-gray-600">\${r.type} — \${r.level}</span>
          </div>\`).join('')}
        </div>
      </div>
    </div>

    <!-- Row 2 -->
    <div class="grid lg:grid-cols-3 gap-4 mt-4">

      <!-- MARKET -->
      <div class="bg-white rounded-2xl p-5 border border-gray-100">
        \${sectionHeader('fas fa-chart-bar', 'Market Intelligence', mkt.crop + ' · ' + mkt.region, 'amber')}
        <div class="bg-amber-50 rounded-xl p-3 mb-4 text-center">
          <p class="text-2xl font-bold text-amber-700">\${mkt.market_snapshot.current_price}</p>
          <p class="text-amber-500 text-sm">\${mkt.market_snapshot.trend}</p>
        </div>
        \${mkt.price_forecast.map(p => \`<div class="flex justify-between items-center py-1.5 border-b border-gray-50">
          <span class="text-xs text-gray-600">\${p.month}</span>
          <span class="text-xs font-bold text-gray-800">\${p.price}</span>
          <span class="text-xs text-\${p.outlook==='Peak'?'green':p.outlook==='Rising'?'amber':'gray'}-600">\${p.outlook}</span>
        </div>\`).join('')}
        <div class="mt-3 bg-green-50 rounded-lg p-2.5 text-xs text-green-700">
          \${mkt.harvest_timing.recommendation}
        </div>
      </div>

      <!-- IRRIGATION -->
      <div class="bg-white rounded-2xl p-5 border border-gray-100">
        \${sectionHeader('fas fa-tint', 'Irrigation Schedule', irr.farm_size + ' · ' + irr.climate_zone, 'sky')}
        <div class="bg-sky-50 rounded-xl p-3 mb-3">
          <div class="flex justify-between items-center">
            <span class="text-sm font-semibold text-sky-800">Status</span>
            <span class="text-sm font-bold text-sky-600">\${irr.irrigation_status}</span>
          </div>
          <div class="flex justify-between items-center mt-1">
            <span class="text-xs text-sky-600">Volume needed</span>
            <span class="text-xs font-semibold text-sky-700">\${irr.water_budget.total_volume_needed}</span>
          </div>
        </div>
        \${irr.schedule.slice(0,3).map(s => \`<div class="flex justify-between py-1.5 border-b border-gray-50">
          <span class="text-xs text-gray-600">\${s.period.split('(')[0]}</span>
          <span class="text-xs font-medium text-blue-600">\${s.frequency}</span>
        </div>\`).join('')}
        <div class="mt-3 bg-blue-50 rounded-lg p-2.5 text-xs text-blue-700">
          <i class="fas fa-info-circle mr-1"></i>OkinExpert target: 30% water reduction
        </div>
      </div>

      <!-- PRODUCTION -->
      <div class="bg-white rounded-2xl p-5 border border-gray-100">
        \${sectionHeader('fas fa-tasks', 'Production Plan', farmData.crop + ' · Planting stage', 'orange')}
        <div class="space-y-2">
          \${d.production.guidance.steps.slice(0,5).map((step, i) => \`
            <div class="flex gap-2 items-start">
              <span class="w-5 h-5 bg-orange-100 text-orange-700 rounded-full text-xs font-bold flex items-center justify-center flex-shrink-0">\${i+1}</span>
              <p class="text-xs text-gray-700">\${step}</p>
            </div>
          \`).join('')}
        </div>
        <div class="mt-3 bg-red-50 rounded-lg p-2.5">
          <p class="text-xs font-semibold text-red-700 mb-1">⚠️ Top Pest Threats</p>
          \${d.production.pest_disease_alerts.slice(0,2).map(p => \`<p class="text-xs text-red-600">• \${p.pest} (\${p.risk_level} risk)</p>\`).join('')}
        </div>
      </div>
    </div>

    <!-- Action Bar -->
    <div class="mt-6 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-5">
      <h3 class="font-bold text-gray-800 mb-3 flex items-center gap-2">
        <i class="fas fa-bolt text-green-600"></i> Explore All Modules
      </h3>
      <div class="grid grid-cols-2 md:grid-cols-5 gap-2">
        <button onclick="openModule('location')" class="bg-white border border-green-200 hover:border-green-400 rounded-xl p-3 text-center transition-all">
          <i class="fas fa-satellite text-green-600 mb-1 block"></i>
          <span class="text-xs font-medium text-gray-700">Deep Location Scan</span>
        </button>
        <button onclick="openModule('yield')" class="bg-white border border-blue-200 hover:border-blue-400 rounded-xl p-3 text-center transition-all">
          <i class="fas fa-chart-line text-blue-600 mb-1 block"></i>
          <span class="text-xs font-medium text-gray-700">Full InstaYield™</span>
        </button>
        <button onclick="openModule('market')" class="bg-white border border-amber-200 hover:border-amber-400 rounded-xl p-3 text-center transition-all">
          <i class="fas fa-chart-bar text-amber-600 mb-1 block"></i>
          <span class="text-xs font-medium text-gray-700">Market Analysis</span>
        </button>
        <button onclick="openModule('irrigation')" class="bg-white border border-sky-200 hover:border-sky-400 rounded-xl p-3 text-center transition-all">
          <i class="fas fa-tint text-sky-600 mb-1 block"></i>
          <span class="text-xs font-medium text-gray-700">Irrigation Plan</span>
        </button>
        <button onclick="openModule('harvest')" class="bg-white border border-purple-200 hover:border-purple-400 rounded-xl p-3 text-center transition-all">
          <i class="fas fa-camera text-purple-600 mb-1 block"></i>
          <span class="text-xs font-medium text-gray-700">Harvest Intel</span>
        </button>
      </div>
    </div>
  </div>\`)
}

// ──────────────────────────────────────────────────────────────
// RENDER: LOCATION
// ──────────────────────────────────────────────────────────────
function renderLocation(d) {
  renderResults(\`
  <div class="slide-in">
    \${backBtn()}
    \${sectionHeader('fas fa-satellite', 'Location Intelligence Engine', 'Sentinel-2 · MODIS · ' + d.satellite_data.last_updated)}
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div class="bg-white rounded-2xl p-5 border border-gray-100">
        <div class="farm-map rounded-xl h-40 mb-4 flex items-center justify-center">
          <div class="text-center z-10 relative">
            <i class="fas fa-map-marker-alt text-red-400 text-3xl mb-2"></i>
            <p class="text-white font-bold">\${d.coordinates.lat.toFixed(4)}, \${d.coordinates.lng.toFixed(4)}</p>
            <p class="text-green-300 text-sm">\${d.climate_zone}</p>
          </div>
        </div>
        <h3 class="font-bold text-gray-800 mb-2">Climate Profile</h3>
        \${infoRow('Zone', d.climate_zone, 'fas fa-globe-africa')}
        \${infoRow('Temperature', d.temperature_range, 'fas fa-thermometer-half')}
        \${infoRow('Annual Rainfall', d.annual_rainfall, 'fas fa-cloud-rain')}
        <div class="mt-2">
          \${d.climate_seasons.map(s => \`<span class="text-xs bg-blue-50 text-blue-600 border border-blue-200 rounded-full px-2 py-0.5 mr-1">\${s}</span>\`).join('')}
        </div>
      </div>

      <div class="bg-white rounded-2xl p-5 border border-gray-100">
        <h3 class="font-bold text-gray-800 mb-4">🌍 Soil Profile</h3>
        \${infoRow('Soil Type', d.soil.type, 'fas fa-layer-group')}
        \${infoRow('pH Range', d.soil.pH, 'fas fa-flask')}
        \${infoRow('Fertility', d.soil.fertility)}
        \${infoRow('Drainage', d.soil.drainage)}
        \${infoRow('Moisture Retention', d.soil.moisture_retention)}
        <div class="mt-4">
          <h4 class="text-sm font-semibold text-gray-700 mb-2">Current Conditions</h4>
          <div class="bg-green-50 rounded-xl p-3">
            \${infoRow('Soil Moisture', d.current_conditions.soil_moisture)}
            \${infoRow('Growth Potential', d.current_conditions.growth_potential)}
            \${d.current_conditions.alert ? \`<div class="alert-blink rounded-lg p-2 mt-2 text-xs text-amber-700">\${d.current_conditions.alert}</div>\` : ''}
          </div>
        </div>
      </div>

      <div class="bg-white rounded-2xl p-5 border border-gray-100">
        <h3 class="font-bold text-gray-800 mb-4">🛰️ Satellite Readings</h3>
        <div class="bg-green-50 rounded-xl p-4 mb-4 text-center">
          <p class="text-4xl font-bold text-green-700">\${d.vegetation.ndvi_index}</p>
          <p class="text-green-500 text-sm">NDVI Vegetation Index</p>
          <p class="text-xs text-green-400">0 = bare soil · 1 = dense forest</p>
        </div>
        \${infoRow('Vegetation Health', d.vegetation.health)}
        \${infoRow('Biomass Density', d.vegetation.biomass)}
        \${infoRow('Cloud Cover', d.satellite_data.cloud_cover)}
        \${infoRow('Resolution', d.satellite_data.resolution)}
        \${infoRow('Source', d.satellite_data.imagery_source)}
        <div class="mt-4">
          <p class="text-sm font-semibold text-gray-700 mb-2">Recommended Crops</p>
          <div class="flex flex-wrap gap-1">
            \${d.recommended_crops.map(c => \`<span class="text-xs bg-green-100 text-green-700 rounded-full px-2 py-0.5">\${c}</span>\`).join('')}
          </div>
        </div>
      </div>
    </div>
  </div>\`)
}

// ──────────────────────────────────────────────────────────────
// RENDER: YIELD
// ──────────────────────────────────────────────────────────────
function renderYield(d) {
  const conf = parseFloat(d.yield_forecast.confidence)
  renderResults(\`
  <div class="slide-in">
    \${backBtn()}
    \${sectionHeader('fas fa-chart-line', 'InstaYield™ Prediction System', d.crop + ' · ' + d.location.zone + ' · ' + d.yield_forecast.confidence + ' confidence', 'blue')}
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div class="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-5 text-white">
        <p class="text-blue-300 text-xs mb-2">YIELD FORECAST</p>
        <p class="text-5xl font-bold">\${d.yield_forecast.total_farm}</p>
        <p class="text-blue-300 text-sm mt-1">\${d.yield_forecast.per_hectare}</p>
        <div class="mt-4 bg-blue-500/30 rounded-xl p-3">
          <div class="flex justify-between items-center mb-2">
            <span class="text-blue-200 text-xs">AI Confidence</span>
            <span class="text-white font-bold">\${d.yield_forecast.confidence}</span>
          </div>
          <div class="bg-blue-900/50 rounded-full h-2">
            <div class="bg-blue-300 h-2 rounded-full gauge-fill" style="width:\${conf}%"></div>
          </div>
        </div>
        <div class="mt-3 text-xs text-blue-300">\${d.yield_forecast.model}</div>
      </div>

      <div class="bg-white rounded-2xl p-5 border border-gray-100">
        <h3 class="font-bold text-gray-800 mb-4">📅 Planting Calendar</h3>
        <div class="bg-green-50 rounded-xl p-3 mb-4">
          <p class="text-xs text-gray-500 mb-1">Optimal Planting Window</p>
          <p class="text-xl font-bold text-green-700">\${d.planting_calendar.optimal_window}</p>
        </div>
        \${infoRow('Soil Readiness', d.planting_calendar.soil_readiness)}
        \${infoRow('Moisture Status', d.planting_calendar.moisture_status)}
        \${infoRow('Harvest Window', d.harvest_window)}
        <div class="mt-4 bg-amber-50 rounded-xl p-3">
          <p class="text-xs font-semibold text-amber-700 mb-2">Season Timeline</p>
          \${d.season_forecast.map(s => \`<div class="flex gap-2 mb-1">
            <span class="text-xs text-amber-600 font-medium w-16">Wk \${s.week}</span>
            <span class="text-xs text-gray-600">\${s.stage}: \${s.expected}</span>
          </div>\`).join('')}
        </div>
      </div>

      <div class="bg-white rounded-2xl p-5 border border-gray-100">
        <h3 class="font-bold text-gray-800 mb-4">⚠️ Risk Alerts</h3>
        \${d.risk_alerts.map(r => \`<div class="flex gap-3 mb-3 p-3 rounded-xl \${r.level==='High'?'bg-red-50':r.level==='Medium'?'bg-amber-50':'bg-green-50'}">
          <span class="text-lg">\${r.level==='High'?'🔴':r.level==='Medium'?'🟡':'🟢'}</span>
          <div>
            <p class="text-sm font-semibold text-gray-800">\${r.type} · \${r.level}</p>
            <p class="text-xs text-gray-600">\${r.action}</p>
          </div>
        </div>\`).join('')}
        <div class="mt-4 bg-gray-50 rounded-xl p-3">
          <h4 class="text-xs font-semibold text-gray-600 mb-2">Data Sources</h4>
          \${Object.entries(d.inputs).map(([k, v]) => \`<p class="text-xs text-gray-500 mb-1">• \${v}</p>\`).join('')}
        </div>
      </div>
    </div>
  </div>\`)
}

// ──────────────────────────────────────────────────────────────
// RENDER: MARKET
// ──────────────────────────────────────────────────────────────
function renderMarket(d) {
  renderResults(\`
  <div class="slide-in">
    \${backBtn()}
    \${sectionHeader('fas fa-chart-bar', 'Market Intelligence Engine', d.crop + ' · ' + d.region, 'amber')}
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div class="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-5 text-white">
        <p class="text-amber-200 text-xs mb-2">CURRENT PRICE</p>
        <p class="text-4xl font-bold">\${d.market_snapshot.current_price}</p>
        <p class="text-amber-200 text-sm mt-1">\${d.market_snapshot.trend}</p>
        <div class="mt-4 bg-amber-400/30 rounded-xl p-3 space-y-1">
          \${infoRow('Low season', d.market_snapshot.low_season)}
          \${infoRow('High season', d.market_snapshot.high_season)}
        </div>
        <p class="text-amber-300 text-xs mt-3">Source: \${d.market_snapshot.price_source}</p>
      </div>

      <div class="bg-white rounded-2xl p-5 border border-gray-100">
        <h3 class="font-bold text-gray-800 mb-4">📈 Price Forecast</h3>
        \${d.price_forecast.map(p => \`<div class="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
          <span class="text-sm text-gray-600 font-medium">\${p.month}</span>
          <span class="text-sm font-bold text-gray-800">\${p.price}</span>
          <span class="text-xs px-2 py-0.5 rounded-full \${p.outlook==='Peak'?'bg-green-100 text-green-700':p.outlook==='Rising'?'bg-amber-100 text-amber-700':'bg-gray-100 text-gray-600'}">\${p.outlook}</span>
        </div>\`).join('')}
        <div class="mt-4 bg-green-50 border border-green-200 rounded-xl p-3">
          <p class="text-sm font-semibold text-green-800 mb-1">Timing Recommendation</p>
          <p class="text-xs text-green-700">\${d.harvest_timing.recommendation}</p>
          <p class="text-xs text-green-600 mt-1">Best window: \${d.harvest_timing.optimal_sell_window}</p>
        </div>
      </div>

      <div class="bg-white rounded-2xl p-5 border border-gray-100">
        <h3 class="font-bold text-gray-800 mb-4">💰 Profitability</h3>
        <div class="bg-green-50 rounded-xl p-4 mb-4 text-center">
          <p class="text-2xl font-bold text-green-700">\${d.profitability.expected_revenue_per_ha}</p>
          <p class="text-green-500 text-sm">Revenue per hectare</p>
          <p class="text-xs text-green-400">ROI: \${d.profitability.roi_estimate}</p>
        </div>
        \${infoRow('Break-even', d.profitability.break_even_yield)}
        <div class="mt-4">
          <h4 class="text-sm font-semibold text-gray-700 mb-2">Buyers & Channels</h4>
          \${d.buyers.map(b => \`<div class="flex flex-col mb-2 p-2 bg-gray-50 rounded-lg">
            <span class="text-xs font-semibold text-gray-700">\${b.name}</span>
            <span class="text-xs text-gray-500">\${b.distance} · \${b.pays}</span>
          </div>\`).join('')}
        </div>
      </div>

      <div class="bg-white rounded-2xl p-5 border border-gray-100 lg:col-span-3">
        <h3 class="font-bold text-gray-800 mb-4">🌿 Alternative High-Value Crops</h3>
        <div class="grid md:grid-cols-3 gap-3">
          \${d.alternative_crops.map(a => \`<div class="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-4">
            <p class="font-bold text-green-800">\${a.crop}</p>
            <p class="text-xs text-gray-600 mt-1">\${a.reason}</p>
          </div>\`).join('')}
        </div>
      </div>
    </div>
  </div>\`)
}

// ──────────────────────────────────────────────────────────────
// RENDER: PRODUCTION
// ──────────────────────────────────────────────────────────────
function renderProduction(d) {
  const stages = ['land_prep', 'planting', 'growing', 'harvest']
  renderResults(\`
  <div class="slide-in">
    \${backBtn()}
    \${sectionHeader('fas fa-tasks', 'Production Optimization AI', d.crop + ' · ' + d.soil_type + ' soil', 'orange')}

    <div class="flex gap-2 mb-5 flex-wrap">
      \${stages.map(s => \`<button onclick="changeStage('\${s}')" id="stage_\${s}"
        class="stage-btn text-sm px-4 py-2 rounded-xl font-medium border transition-all \${s===d.stage?'bg-orange-500 text-white border-orange-500':'bg-white text-gray-600 border-gray-200 hover:border-orange-300'}"
        data-stage="\${s}">\${s.replace('_',' ').replace(/\\b\\w/g, l=>l.toUpperCase())}</button>\`).join('')}
    </div>

    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div class="bg-white rounded-2xl p-5 border border-gray-100 lg:col-span-1">
        <h3 class="font-bold text-gray-800 mb-4">📋 \${d.guidance.title} Steps</h3>
        <div class="space-y-3" id="guidanceSteps">
          \${d.guidance.steps.map((step, i) => \`
            <div class="flex gap-3 items-start">
              <span class="w-6 h-6 bg-orange-100 text-orange-700 rounded-full text-xs font-bold flex items-center justify-center flex-shrink-0">\${i+1}</span>
              <p class="text-sm text-gray-700">\${step}</p>
            </div>
          \`).join('')}
        </div>
      </div>

      <div class="bg-white rounded-2xl p-5 border border-gray-100">
        <h3 class="font-bold text-gray-800 mb-4">🌿 Fertilizer Schedule</h3>
        <div class="space-y-3">
          <div class="bg-green-50 rounded-xl p-3">
            <p class="text-xs text-gray-500 mb-1">Basal Application</p>
            <p class="text-sm text-gray-800 font-medium">\${d.fertilizer_schedule.base}</p>
          </div>
          <div class="bg-amber-50 rounded-xl p-3">
            <p class="text-xs text-gray-500 mb-1">Top Dressing</p>
            <p class="text-sm text-gray-800 font-medium">\${d.fertilizer_schedule.top}</p>
          </div>
          <div class="bg-blue-50 rounded-xl p-3">
            <p class="text-xs text-gray-500 mb-1">Micronutrients</p>
            <p class="text-sm text-gray-800 font-medium">\${d.fertilizer_schedule.micro}</p>
          </div>
        </div>
        <div class="mt-4 bg-gray-50 rounded-xl p-3">
          <h4 class="text-sm font-semibold text-gray-700 mb-2">👷 Labor Planning</h4>
          \${Object.entries(d.labor_plan).map(([k,v]) => \`<div class="flex justify-between py-1">
            <span class="text-xs text-gray-600">\${k.replace(/_/g,' ')}</span>
            <span class="text-xs font-bold text-gray-800">\${v}</span>
          </div>\`).join('')}
        </div>
      </div>

      <div class="bg-white rounded-2xl p-5 border border-gray-100">
        <h3 class="font-bold text-gray-800 mb-4">🐛 Pest & Disease Alerts</h3>
        \${d.pest_disease_alerts.map(p => \`<div class="mb-3 p-3 rounded-xl \${p.risk_level==='High'?'bg-red-50 border border-red-100':p.risk_level==='Medium'?'bg-amber-50 border border-amber-100':'bg-gray-50'}">
          <div class="flex justify-between mb-1">
            <span class="text-sm font-semibold text-gray-800">\${p.pest}</span>
            <span class="text-xs px-2 py-0.5 rounded-full font-medium \${p.risk_level==='High'?'bg-red-100 text-red-700':p.risk_level==='Medium'?'bg-amber-100 text-amber-700':'bg-gray-100 text-gray-600'}">\${p.risk_level}</span>
          </div>
          <p class="text-xs text-gray-600">\${p.action}</p>
        </div>\`).join('')}
        <div class="mt-4 bg-purple-50 rounded-xl p-3">
          <h4 class="text-sm font-semibold text-purple-800 mb-2">Quality Targets</h4>
          \${infoRow('Moisture at harvest', d.quality_targets.moisture_at_harvest)}
          <p class="text-xs text-gray-600 mt-1">\${d.quality_targets.aflatoxin_prevention}</p>
        </div>
      </div>
    </div>
  </div>\`)
}

function changeStage(stage) {
  const crop = farmData.crop || 'Maize'
  showLoading('Loading ' + stage + ' guidance...')
  fetch('/api/production', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ crop, soilType: 'loamy', stage })
  }).then(r => r.json()).then(d => renderProduction(d))
}

// ──────────────────────────────────────────────────────────────
// RENDER: IRRIGATION
// ──────────────────────────────────────────────────────────────
function renderIrrigation(d) {
  renderResults(\`
  <div class="slide-in">
    \${backBtn()}
    \${sectionHeader('fas fa-tint', 'AI Irrigation Assistant', d.crop + ' · ' + d.farm_size + ' · ' + d.climate_zone, 'sky')}
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">

      <div class="bg-gradient-to-br from-sky-500 to-blue-700 rounded-2xl p-5 text-white">
        <p class="text-sky-200 text-xs mb-2">WATER BUDGET</p>
        <div class="space-y-3">
          \${infoRow('Crop Water Need', d.water_budget.crop_water_need)}
          \${infoRow('Rainfall Expected', d.water_budget.expected_rainfall)}
          \${infoRow('Irrigation Gap', d.water_budget.irrigation_gap)}
          \${infoRow('Per Hectare', d.water_budget.volume_per_hectare)}
        </div>
        <div class="mt-4 bg-white/20 rounded-xl p-3">
          <p class="text-sm font-bold">\${d.water_budget.total_volume_needed}</p>
          <p class="text-sky-200 text-xs">Total volume for your farm</p>
        </div>
        <div class="mt-3 bg-white/10 rounded-xl p-3">
          <p class="text-xs text-sky-200">\${d.soil_moisture_model.status}</p>
          <p class="text-xs text-white mt-1">Field capacity: \${d.soil_moisture_model.field_capacity}</p>
        </div>
      </div>

      <div class="bg-white rounded-2xl p-5 border border-gray-100">
        <h3 class="font-bold text-gray-800 mb-4">📅 Irrigation Schedule</h3>
        \${d.schedule.map(s => \`<div class="mb-3 p-3 bg-blue-50 rounded-xl">
          <div class="flex justify-between mb-1">
            <span class="text-xs font-semibold text-blue-800">\${s.period}</span>
            <span class="text-xs text-blue-600">\${s.volume}</span>
          </div>
          <span class="text-xs bg-blue-100 text-blue-700 rounded-full px-2 py-0.5">\${s.frequency}</span>
          <p class="text-xs text-gray-600 mt-1">\${s.note}</p>
        </div>\`).join('')}
      </div>

      <div class="bg-white rounded-2xl p-5 border border-gray-100">
        <h3 class="font-bold text-gray-800 mb-4">💧 Irrigation Methods</h3>
        \${d.methods.map(m => \`<div class="mb-3">
          <div class="flex justify-between items-center mb-1">
            <span class="text-sm font-semibold text-gray-800">\${m.method}</span>
            <span class="text-xs bg-green-100 text-green-700 rounded-full px-2 py-0.5">\${m.efficiency} eff.</span>
          </div>
          <div class="bg-gray-100 rounded-full h-1.5 mb-1">
            <div class="bg-blue-500 h-1.5 rounded-full gauge-fill" style="width:\${m.efficiency}"></div>
          </div>
          <p class="text-xs text-gray-500">Best for: \${m.best_for} · Saves: \${m.water_saving}</p>
        </div>\`).join('')}
        <div class="mt-4 bg-teal-50 rounded-xl p-3">
          <h4 class="text-xs font-semibold text-teal-700 mb-2">💡 Water-Saving Tips</h4>
          \${d.water_saving_tips.map(t => \`<p class="text-xs text-gray-600 mb-1.5">✓ \${t}</p>\`).join('')}
        </div>
      </div>
    </div>
  </div>\`)
}

// ──────────────────────────────────────────────────────────────
// RENDER: HARVEST
// ──────────────────────────────────────────────────────────────
function renderHarvest(d) {
  const prog = parseFloat(d.crop_tracker.growth_progress)
  renderResults(\`
  <div class="slide-in">
    \${backBtn()}
    \${sectionHeader('fas fa-camera', 'Harvest Intelligence · Computer Vision', d.crop + ' · ' + d.region, 'purple')}
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">

      <div class="bg-gradient-to-br from-purple-600 to-indigo-800 rounded-2xl p-5 text-white">
        <p class="text-purple-300 text-xs mb-2">CROP TRACKER</p>
        <div class="text-4xl font-bold mb-1">\${d.crop_tracker.growth_progress}</div>
        <p class="text-purple-300 text-sm mb-3">Season progress</p>
        <div class="bg-purple-900/50 rounded-full h-3 mb-4">
          <div class="bg-green-400 h-3 rounded-full gauge-fill" style="width:\${prog}%"></div>
        </div>
        <p class="text-lg mb-1">\${d.crop_tracker.status}</p>
        \${infoRow('Planted', d.crop_tracker.planted)}
        \${infoRow('Days Remaining', d.crop_tracker.days_remaining + ' days')}
        \${infoRow('Maturity Date', d.crop_tracker.maturity_date)}
      </div>

      <div class="bg-white rounded-2xl p-5 border border-gray-100">
        <h3 class="font-bold text-gray-800 mb-4">📊 Harvest Forecast</h3>
        <div class="bg-purple-50 rounded-xl p-4 mb-4 text-center">
          <p class="text-3xl font-bold text-purple-700">\${d.harvest_forecast.estimated_yield}</p>
          <p class="text-purple-500 text-sm">\${d.harvest_forecast.per_hectare}</p>
        </div>
        \${infoRow('Quality Grade', d.harvest_forecast.quality_grade)}
        \${infoRow('Labor Needed', d.harvest_forecast.labor_needed)}
        \${infoRow('Transport', d.harvest_forecast.trucks_needed)}
        <div class="mt-4">
          <h4 class="text-sm font-semibold text-gray-700 mb-2">Maturity Indicators</h4>
          \${d.maturity_indicators.map(m => \`<p class="text-xs text-gray-600 mb-1.5">✅ \${m}</p>\`).join('')}
        </div>
      </div>

      <div class="bg-white rounded-2xl p-5 border border-gray-100">
        <h3 class="font-bold text-gray-800 mb-4">📱 OkinVision CV Module</h3>
        <div class="bg-gradient-to-br from-purple-50 to-indigo-50 border-2 border-dashed border-purple-200 rounded-xl p-6 text-center mb-4">
          <i class="fas fa-camera text-purple-400 text-4xl mb-3"></i>
          <p class="text-sm font-semibold text-gray-700 mb-1">Point camera at crop</p>
          <p class="text-xs text-gray-500 mb-3">\${d.cv_analysis.instruction}</p>
          <button class="bg-purple-500 hover:bg-purple-600 text-white text-xs px-4 py-2 rounded-xl transition-all">
            <i class="fas fa-camera mr-1"></i> Open Camera (Demo)
          </button>
        </div>
        <div class="space-y-1 mb-4">
          \${d.cv_analysis.metrics.map(m => \`<p class="text-xs text-gray-600 flex items-center gap-2"><i class="fas fa-check-circle text-green-500"></i> \${m}</p>\`).join('')}
        </div>
        <div class="bg-\${d.post_harvest_plan.market_timing.startsWith('🔴')?'red':'amber'}-50 rounded-xl p-3">
          <p class="text-sm font-semibold text-gray-800 mb-1">Supply Chain</p>
          <p class="text-xs text-gray-700">\${d.supply_chain.logistics_flag}</p>
          <p class="text-xs text-gray-600 mt-1">\${d.supply_chain.aggregation_point}</p>
          <p class="text-xs font-semibold text-\${d.crop_tracker.days_remaining < 14 ? 'red' : 'amber'}-700 mt-2">\${d.post_harvest_plan.market_timing}</p>
        </div>
      </div>

      <div class="bg-white rounded-2xl p-5 border border-gray-100 lg:col-span-3">
        <h3 class="font-bold text-gray-800 mb-4">📦 Post-Harvest Plan</h3>
        <div class="grid md:grid-cols-4 gap-3">
          \${[
            {icon:'fas fa-sun', label:'Drying', val: d.post_harvest_plan.drying, color:'amber'},
            {icon:'fas fa-warehouse', label:'Storage', val: d.post_harvest_plan.storage, color:'blue'},
            {icon:'fas fa-clock', label:'Shelf Life', val: d.post_harvest_plan.expected_shelf_life, color:'green'},
            {icon:'fas fa-store', label:'Market Timing', val: d.post_harvest_plan.market_timing, color:'purple'}
          ].map(item => \`<div class="bg-\${item.color}-50 rounded-xl p-4 text-center">
            <i class="\${item.icon} text-\${item.color}-500 text-xl mb-2"></i>
            <p class="text-xs text-gray-500 mb-1">\${item.label}</p>
            <p class="text-xs font-semibold text-gray-800">\${item.val}</p>
          </div>\`).join('')}
        </div>
      </div>
    </div>
  </div>\`)
}

// ──────────────────────────────────────────────────────────────
// CHAT
// ──────────────────────────────────────────────────────────────
function closeChat() {
  document.getElementById('chatWidget').classList.add('hidden')
  document.getElementById('chatFab').classList.remove('hidden')
}

function sendQuickMsg(msg) {
  document.getElementById('chatInput').value = msg
  sendChat()
}

async function sendChat() {
  const input = document.getElementById('chatInput')
  const msg = input.value.trim()
  if (!msg) return
  input.value = ''

  const container = document.getElementById('chatMessages')

  // User bubble
  const userDiv = document.createElement('div')
  userDiv.className = 'flex justify-end'
  userDiv.innerHTML = \`<div class="chat-bubble-user p-3 max-w-xs"><p class="text-sm">\${msg}</p></div>\`
  container.appendChild(userDiv)

  // Typing indicator
  const typingDiv = document.createElement('div')
  typingDiv.className = 'flex gap-2'
  typingDiv.innerHTML = \`
    <div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
      <i class="fas fa-seedling text-green-600 text-xs"></i>
    </div>
    <div class="chat-bubble-ai p-3">
      <div class="flex gap-1">
        <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay:0s"></div>
        <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay:0.2s"></div>
        <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay:0.4s"></div>
      </div>
    </div>\`
  container.appendChild(typingDiv)
  container.scrollTop = container.scrollHeight

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: msg, language: currentLang, context: farmData })
    })
    const data = await res.json()
    typingDiv.remove()
    const aiDiv = document.createElement('div')
    aiDiv.className = 'flex gap-2'
    aiDiv.innerHTML = \`
      <div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
        <i class="fas fa-seedling text-green-600 text-xs"></i>
      </div>
      <div class="chat-bubble-ai p-3 max-w-xs slide-in">
        <p class="text-sm text-gray-700">\${data.reply}</p>
      </div>\`
    container.appendChild(aiDiv)
  } catch(e) {
    typingDiv.remove()
  }
  container.scrollTop = container.scrollHeight
}

// ──────────────────────────────────────────────────────────────
// LANGUAGE SWITCHER
// ──────────────────────────────────────────────────────────────
document.querySelectorAll('.lang-pill').forEach(pill => {
  pill.addEventListener('click', () => {
    currentLang = pill.dataset.lang
    document.querySelectorAll('.lang-pill').forEach(p => {
      p.classList.toggle('selected', p === pill)
      p.classList.toggle('bg-green-700', p === pill)
      p.classList.toggle('bg-green-800/50', p !== pill)
    })
  })
})
document.querySelectorAll('.lang-pill-chat').forEach(pill => {
  pill.addEventListener('click', () => {
    currentLang = pill.dataset.lang
    document.querySelectorAll('.lang-pill-chat').forEach(p => {
      p.className = p === pill
        ? 'lang-pill-chat selected text-xs px-2 py-1 rounded-full bg-green-600 text-white cursor-pointer'
        : 'lang-pill-chat text-xs px-2 py-1 rounded-full bg-gray-200 cursor-pointer'
    })
  })
})
</script>
</body>
</html>`
}
