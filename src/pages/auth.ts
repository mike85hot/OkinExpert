export function getAuthPage(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>OkinExpert — Sign In</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
  <style>
    *{font-family:'Inter',sans-serif} h1,h2,.brand{font-family:'Space Grotesk',sans-serif}
    .hero-bg{background:linear-gradient(135deg,#052e16 0%,#14532d 40%,#15803d 70%,#166534 100%)}
    .spin{animation:spin 1s linear infinite}
    @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
    .slide-up{animation:slideUp .4s ease-out}
    @keyframes slideUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
    .input-field{@apply w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all}
    .btn-primary{@apply w-full bg-green-600 hover:bg-green-500 text-white py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2}
    .float-label{@apply absolute left-4 text-gray-400 text-sm transition-all pointer-events-none}
  </style>
</head>
<body class="min-h-screen flex">

<!-- LEFT PANEL -->
<div class="hidden lg:flex lg:w-1/2 hero-bg flex-col justify-between p-12 relative overflow-hidden">
  <div class="absolute inset-0 opacity-10"
    style="background-image:url('data:image/svg+xml,%3Csvg width=60 height=60 xmlns=http://www.w3.org/2000/svg%3E%3Ccircle cx=30 cy=30 r=1 fill=%2322c55e/%3E%3C/svg%3E');background-repeat:repeat"></div>
  <div class="relative z-10">
    <div class="flex items-center gap-3 mb-16">
      <div class="w-10 h-10 bg-green-400 rounded-xl flex items-center justify-center">
        <i class="fas fa-seedling text-green-900 text-lg"></i>
      </div>
      <div>
        <h1 class="brand text-xl font-bold text-white">OkinExpert</h1>
        <p class="text-green-300 text-xs">Agricultural Intelligence for Africa</p>
      </div>
    </div>
    <h2 class="brand text-4xl font-bold text-white mb-6 leading-tight">
      Your farm.<br>
      <span class="text-green-400">Always watching.</span><br>
      Always learning.
    </h2>
    <p class="text-green-200 text-lg mb-10 leading-relaxed">
      OkinExpert monitors your exact farm coordinates 24/7 using satellite data, real weather sensors, and AI — delivering alerts before problems happen.
    </p>
    <div class="space-y-4">
      <div class="flex items-center gap-4 bg-white/10 rounded-xl p-4">
        <div class="w-10 h-10 bg-green-400/20 rounded-lg flex items-center justify-center flex-shrink-0">
          <i class="fas fa-satellite text-green-400"></i>
        </div>
        <div>
          <p class="text-white font-semibold text-sm">Real-Time Satellite Monitoring</p>
          <p class="text-green-300 text-xs">Sentinel-2 · NDVI · Land classification</p>
        </div>
      </div>
      <div class="flex items-center gap-4 bg-white/10 rounded-xl p-4">
        <div class="w-10 h-10 bg-blue-400/20 rounded-lg flex items-center justify-center flex-shrink-0">
          <i class="fas fa-cloud-sun-rain text-blue-400"></i>
        </div>
        <div>
          <p class="text-white font-semibold text-sm">Live Weather & Soil Sensors</p>
          <p class="text-green-300 text-xs">Open-Meteo · ERA5 · Soil moisture</p>
        </div>
      </div>
      <div class="flex items-center gap-4 bg-white/10 rounded-xl p-4">
        <div class="w-10 h-10 bg-amber-400/20 rounded-lg flex items-center justify-center flex-shrink-0">
          <i class="fas fa-bell text-amber-400"></i>
        </div>
        <div>
          <p class="text-white font-semibold text-sm">Smart Farm Alerts</p>
          <p class="text-green-300 text-xs">Pest · Drought · Market · Harvest</p>
        </div>
      </div>
    </div>
  </div>
  <div class="relative z-10 flex items-center gap-6 text-green-300 text-xs">
    <span>🌍 7 African Climate Zones</span>
    <span>🛰️ 10m Satellite Resolution</span>
    <span>🌿 22 Crop Types</span>
  </div>
</div>

<!-- RIGHT PANEL -->
<div class="w-full lg:w-1/2 flex items-center justify-center p-6 bg-gray-50">
  <div class="w-full max-w-md slide-up">

    <!-- Tab switcher -->
    <div class="flex bg-white border border-gray-200 rounded-2xl p-1 mb-8 shadow-sm">
      <button id="loginTab" onclick="showTab('login')"
        class="flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all bg-green-600 text-white">
        Sign In
      </button>
      <button id="signupTab" onclick="showTab('signup')"
        class="flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all text-gray-500 hover:text-gray-700">
        Create Account
      </button>
    </div>

    <!-- Error / Success -->
    <div id="authError" class="hidden mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700 flex items-center gap-2">
      <i class="fas fa-exclamation-circle text-red-500"></i>
      <span id="authErrorText"></span>
    </div>
    <div id="authSuccess" class="hidden mb-4 p-3 bg-green-50 border border-green-200 rounded-xl text-sm text-green-700 flex items-center gap-2">
      <i class="fas fa-check-circle text-green-500"></i>
      <span id="authSuccessText"></span>
    </div>

    <!-- LOGIN FORM -->
    <form id="loginForm" onsubmit="doLogin(event)" class="space-y-4">
      <div>
        <label class="text-xs font-medium text-gray-600 mb-1.5 block">Email Address</label>
        <input id="loginEmail" type="email" placeholder="farmer@example.com" required autocomplete="email"
          class="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all">
      </div>
      <div>
        <label class="text-xs font-medium text-gray-600 mb-1.5 block">Password</label>
        <div class="relative">
          <input id="loginPassword" type="password" placeholder="Your password" required autocomplete="current-password"
            class="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 pr-12 text-sm focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all">
          <button type="button" onclick="togglePwd('loginPassword',this)" class="absolute right-4 top-3.5 text-gray-400 hover:text-gray-600">
            <i class="fas fa-eye text-sm"></i>
          </button>
        </div>
      </div>
      <button type="submit" id="loginBtn"
        class="w-full bg-green-600 hover:bg-green-500 text-white py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2">
        <i class="fas fa-sign-in-alt"></i> Sign In to My Farm Dashboard
      </button>
    </form>

    <!-- SIGNUP FORM -->
    <form id="signupForm" onsubmit="doSignup(event)" class="space-y-4 hidden">
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="text-xs font-medium text-gray-600 mb-1.5 block">Full Name</label>
          <input id="signupName" type="text" placeholder="Aminu Musa" required
            class="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all">
        </div>
        <div>
          <label class="text-xs font-medium text-gray-600 mb-1.5 block">Phone (optional)</label>
          <input id="signupPhone" type="tel" placeholder="+234 800 0000"
            class="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all">
        </div>
      </div>
      <div>
        <label class="text-xs font-medium text-gray-600 mb-1.5 block">Email Address</label>
        <input id="signupEmail" type="email" placeholder="farmer@example.com" required
          class="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all">
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="text-xs font-medium text-gray-600 mb-1.5 block">Country</label>
          <select id="signupCountry"
            class="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500 transition-all">
            <option>Nigeria</option><option>Kenya</option><option>Ghana</option>
            <option>Ethiopia</option><option>Tanzania</option><option>Uganda</option>
            <option>Senegal</option><option>Côte d'Ivoire</option><option>Mali</option>
            <option>Burkina Faso</option><option>Niger</option><option>Cameroon</option>
            <option>Zimbabwe</option><option>Zambia</option><option>Malawi</option>
          </select>
        </div>
        <div>
          <label class="text-xs font-medium text-gray-600 mb-1.5 block">Language</label>
          <select id="signupLanguage"
            class="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500 transition-all">
            <option value="en">English</option>
            <option value="sw">Swahili</option>
            <option value="ha">Hausa</option>
            <option value="fr">Français</option>
            <option value="yo">Yoruba</option>
            <option value="ig">Igbo</option>
            <option value="am">Amharic</option>
          </select>
        </div>
      </div>
      <div>
        <label class="text-xs font-medium text-gray-600 mb-1.5 block">Password</label>
        <div class="relative">
          <input id="signupPassword" type="password" placeholder="Min. 6 characters" required minlength="6"
            class="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 pr-12 text-sm focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all">
          <button type="button" onclick="togglePwd('signupPassword',this)" class="absolute right-4 top-3.5 text-gray-400 hover:text-gray-600">
            <i class="fas fa-eye text-sm"></i>
          </button>
        </div>
      </div>
      <button type="submit" id="signupBtn"
        class="w-full bg-green-600 hover:bg-green-500 text-white py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2">
        <i class="fas fa-user-plus"></i> Create My Farm Account
      </button>
    </form>

    <p class="text-center text-gray-400 text-xs mt-6">
      By continuing, you agree to OkinExpert's Terms of Service.<br>Your farm data is private and secure.
    </p>
  </div>
</div>

<script>
function showTab(tab) {
  const isLogin = tab === 'login'
  document.getElementById('loginForm').classList.toggle('hidden', !isLogin)
  document.getElementById('signupForm').classList.toggle('hidden', isLogin)
  document.getElementById('loginTab').className = isLogin
    ? 'flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all bg-green-600 text-white'
    : 'flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all text-gray-500 hover:text-gray-700'
  document.getElementById('signupTab').className = !isLogin
    ? 'flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all bg-green-600 text-white'
    : 'flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all text-gray-500 hover:text-gray-700'
  hideMessages()
}

function togglePwd(id, btn) {
  const inp = document.getElementById(id)
  const isText = inp.type === 'text'
  inp.type = isText ? 'password' : 'text'
  btn.innerHTML = isText ? '<i class="fas fa-eye text-sm"></i>' : '<i class="fas fa-eye-slash text-sm"></i>'
}

function showError(msg) {
  document.getElementById('authError').classList.remove('hidden')
  document.getElementById('authErrorText').textContent = msg
  document.getElementById('authSuccess').classList.add('hidden')
}
function showSuccess(msg) {
  document.getElementById('authSuccess').classList.remove('hidden')
  document.getElementById('authSuccessText').textContent = msg
  document.getElementById('authError').classList.add('hidden')
}
function hideMessages() {
  document.getElementById('authError').classList.add('hidden')
  document.getElementById('authSuccess').classList.add('hidden')
}

async function doLogin(e) {
  e.preventDefault()
  const btn = document.getElementById('loginBtn')
  btn.disabled = true
  btn.innerHTML = '<i class="fas fa-circle-notch spin"></i> Signing in...'
  hideMessages()
  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: document.getElementById('loginEmail').value,
        password: document.getElementById('loginPassword').value
      })
    })
    const data = await res.json()
    if (!res.ok) { showError(data.error || 'Login failed'); return }
    localStorage.setItem('okin_token', data.token)
    localStorage.setItem('okin_user', JSON.stringify(data.user))
    showSuccess('Welcome back ' + data.user.name + '! Loading your dashboard...')
    setTimeout(() => window.location.href = '/dashboard', 800)
  } catch(e) {
    showError('Connection error. Please try again.')
  } finally {
    btn.disabled = false
    btn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Sign In to My Farm Dashboard'
  }
}

async function doSignup(e) {
  e.preventDefault()
  const btn = document.getElementById('signupBtn')
  btn.disabled = true
  btn.innerHTML = '<i class="fas fa-circle-notch spin"></i> Creating account...'
  hideMessages()
  try {
    const res = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name:     document.getElementById('signupName').value,
        email:    document.getElementById('signupEmail').value,
        password: document.getElementById('signupPassword').value,
        phone:    document.getElementById('signupPhone').value,
        country:  document.getElementById('signupCountry').value,
        language: document.getElementById('signupLanguage').value
      })
    })
    const data = await res.json()
    if (!res.ok) { showError(data.error || 'Signup failed'); return }
    localStorage.setItem('okin_token', data.token)
    localStorage.setItem('okin_user', JSON.stringify(data.user))
    showSuccess('Account created! Setting up your dashboard...')
    setTimeout(() => window.location.href = '/dashboard', 800)
  } catch(e) {
    showError('Connection error. Please try again.')
  } finally {
    btn.disabled = false
    btn.innerHTML = '<i class="fas fa-user-plus"></i> Create My Farm Account'
  }
}

// Auto-redirect if already logged in
if (localStorage.getItem('okin_token')) window.location.href = '/dashboard'
</script>
</body>
</html>`
}
