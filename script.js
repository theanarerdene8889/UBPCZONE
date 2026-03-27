// ===== CENTER DATA =====
const centers = [
  {
    id: 1, name: "Dragon PC Center", district: "Баянгол",
    address: "Баянгол дүүрэг, Энхтайвны өргөн чөлөө 15",
    lat: 47.9150, lng: 106.8950, rating: 4.8, price: 3000,
    hours: "24/7", phone: "9911-1111", open: true,
    specs: "RTX 4070, i7-13700, 240Hz monitor"
  },
  {
    id: 2, name: "Nexus Gaming", district: "Сүхбаатар",
    address: "Сүхбаатар дүүрэг, Бага тойруу 22",
    lat: 47.9220, lng: 106.9180, rating: 4.6, price: 3500,
    hours: "10:00 - 02:00", phone: "9911-2222", open: true,
    specs: "RTX 4060, i5-13600, 165Hz monitor"
  },
  {
    id: 3, name: "Cyber Arena", district: "Чингэлтэй",
    address: "Чингэлтэй дүүрэг, Жуковын гудамж 8",
    lat: 47.9260, lng: 106.9050, rating: 4.5, price: 2500,
    hours: "09:00 - 00:00", phone: "9911-3333", open: true,
    specs: "RTX 3060, i5-12400, 144Hz monitor"
  },
  {
    id: 4, name: "Game Arena 8", district: "Хан-Уул",
    address: "Хан-Уул дүүрэг, Чингисийн өргөн чөлөө 44",
    lat: 47.9010, lng: 106.9200, rating: 4.3, price: 2000,
    hours: "10:00 - 23:00", phone: "9911-4444", open: false,
    specs: "RTX 3050, i5-11400, 144Hz monitor"
  },
  {
    id: 5, name: "Storm PC", district: "Баянзүрх",
    address: "Баянзүрх дүүрэг, 13-р хороолол",
    lat: 47.9320, lng: 106.9700, rating: 4.7, price: 3000,
    hours: "24/7", phone: "9911-5555", open: true,
    specs: "RTX 4060 Ti, i7-13700, 240Hz monitor"
  },
  {
    id: 6, name: "CyberX Hub", district: "Сонгинохайрхан",
    address: "Сонгинохайрхан дүүрэг, 5-р хороолол",
    lat: 47.9130, lng: 106.8300, rating: 4.1, price: 2000,
    hours: "09:00 - 23:00", phone: "9911-6666", open: true,
    specs: "GTX 1660, i5-10400, 75Hz monitor"
  },
  {
    id: 7, name: "Pro Gamer Zone", district: "Баянгол",
    address: "Баянгол дүүрэг, 3-р хороолол",
    lat: 47.9100, lng: 106.8800, rating: 4.4, price: 2500,
    hours: "10:00 - 01:00", phone: "9911-7777", open: true,
    specs: "RTX 3060, i5-12600, 165Hz monitor"
  },
  {
    id: 8, name: "Galaxy Net", district: "Сүхбаатар",
    address: "Сүхбаатар дүүрэг, Их тойруу 9",
    lat: 47.9190, lng: 106.9100, rating: 4.2, price: 2500,
    hours: "11:00 - 00:00", phone: "9911-8888", open: true,
    specs: "RTX 3060, Ryzen 5 5600X, 144Hz monitor"
  },
  {
    id: 9, name: "Eagle Gaming", district: "Чингэлтэй",
    address: "Чингэлтэй дүүрэг, Барилгачдын талбай 3",
    lat: 47.9280, lng: 106.8980, rating: 4.0, price: 2000,
    hours: "10:00 - 22:00", phone: "9911-9999", open: false,
    specs: "GTX 1650, i3-10100, 75Hz monitor"
  },
  {
    id: 10, name: "Titan Esports", district: "Хан-Уул",
    address: "Хан-Уул дүүрэг, Зайсан 17",
    lat: 47.8950, lng: 106.9100, rating: 4.9, price: 5000,
    hours: "24/7", phone: "9922-1111", open: true,
    specs: "RTX 4080, i9-13900K, 360Hz monitor"
  },
  {
    id: 11, name: "Nova PC Cafe", district: "Баянзүрх",
    address: "Баянзүрх дүүрэг, 4-р хороолол",
    lat: 47.9350, lng: 106.9500, rating: 4.3, price: 2500,
    hours: "09:00 - 23:00", phone: "9922-2222", open: true,
    specs: "RTX 3060, i5-12400, 144Hz monitor"
  },
  {
    id: 12, name: "Blaze Arena", district: "Сонгинохайрхан",
    address: "Сонгинохайрхан дүүрэг, 19-р хороолол",
    lat: 47.9080, lng: 106.8200, rating: 3.9, price: 1500,
    hours: "10:00 - 22:00", phone: "9922-3333", open: true,
    specs: "GTX 1050 Ti, i3-9100, 60Hz monitor"
  },
  {
    id: 13, name: "Phoenix Net", district: "Налайх",
    address: "Налайх дүүрэг, Төв зам 5",
    lat: 47.7460, lng: 107.1270, rating: 3.8, price: 1500,
    hours: "10:00 - 21:00", phone: "9922-4444", open: true,
    specs: "GTX 1650, i5-10400, 75Hz monitor"
  },
  {
    id: 14, name: "Summit PC", district: "Багануур",
    address: "Багануур дүүрэг, Шинэ хороолол 2",
    lat: 47.7830, lng: 108.3530, rating: 3.7, price: 1500,
    hours: "10:00 - 21:00", phone: "9922-5555", open: false,
    specs: "GTX 1050, i3-8100, 60Hz monitor"
  },
  {
    id: 15, name: "Infinity Lounge", district: "Баянгол",
    address: "Баянгол дүүрэг, 7-р хороолол",
    lat: 47.9070, lng: 106.8700, rating: 4.6, price: 4000,
    hours: "24/7", phone: "9922-6666", open: true,
    specs: "RTX 4070 Ti, i7-14700, 240Hz monitor"
  },
  {
    id: 16, name: "Zero Ping", district: "Сүхбаатар",
    address: "Сүхбаатар дүүрэг, Олимпийн гудамж 11",
    lat: 47.9250, lng: 106.9250, rating: 4.5, price: 3500,
    hours: "12:00 - 02:00", phone: "9922-7777", open: true,
    specs: "RTX 4060, i5-13600, 165Hz monitor"
  },
  {
    id: 17, name: "Thunder PC", district: "Баянзүрх",
    address: "Баянзүрх дүүрэг, Дамбадаржаа",
    lat: 47.9380, lng: 106.9600, rating: 4.2, price: 2000,
    hours: "10:00 - 23:00", phone: "9922-8888", open: true,
    specs: "RTX 3050, Ryzen 5 5500, 144Hz monitor"
  },
  {
    id: 18, name: "Matrix Gaming", district: "Чингэлтэй",
    address: "Чингэлтэй дүүрэг, Самбуугийн гудамж 6",
    lat: 47.9240, lng: 106.9020, rating: 4.4, price: 3000,
    hours: "11:00 - 01:00", phone: "9922-9999", open: true,
    specs: "RTX 3070, i7-12700, 165Hz monitor"
  },
  {
    id: 19, name: "Alpha Zone", district: "Хан-Уул",
    address: "Хан-Уул дүүрэг, Яармаг 33",
    lat: 47.8980, lng: 106.9350, rating: 4.1, price: 2500,
    hours: "10:00 - 00:00", phone: "9933-1111", open: true,
    specs: "RTX 3060, i5-12400, 144Hz monitor"
  },
  {
    id: 20, name: "Pixel Hub", district: "Сонгинохайрхан",
    address: "Сонгинохайрхан дүүрэг, Баянхошуу",
    lat: 47.9180, lng: 106.8100, rating: 3.6, price: 1500,
    hours: "09:00 - 21:00", phone: "9933-2222", open: false,
    specs: "GTX 1050, i3-9100, 60Hz monitor"
  },
  {
    id: 21, name: "Vortex Arena", district: "Баянгол",
    address: "Баянгол дүүрэг, 16-р хороолол",
    lat: 47.9060, lng: 106.8650, rating: 4.7, price: 4000,
    hours: "24/7", phone: "9933-3333", open: true,
    specs: "RTX 4070, i7-13700F, 240Hz monitor"
  },
  {
    id: 22, name: "Omega PC", district: "Баянзүрх",
    address: "Баянзүрх дүүрэг, Хайлааст",
    lat: 47.9400, lng: 106.9800, rating: 4.0, price: 2000,
    hours: "10:00 - 22:00", phone: "9933-4444", open: true,
    specs: "RTX 3050, i5-11400, 120Hz monitor"
  },
  {
    id: 23, name: "Quantum Net", district: "Сүхбаатар",
    address: "Сүхбаатар дүүрэг, Их сургуулийн гудамж",
    lat: 47.9210, lng: 106.9160, rating: 4.3, price: 3000,
    hours: "09:00 - 01:00", phone: "9933-5555", open: true,
    specs: "RTX 3060 Ti, Ryzen 7 5700X, 165Hz monitor"
  }
];

// ===== GLOBALS =====
let map, markersArr = [];
let favorites = JSON.parse(localStorage.getItem('ubpc_favs') || '[]');
let showAll = false;
let activeDistrict = 'all';
let currentSort = 'rating';

// ===== INIT =====
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 600);

  initMap();
  buildFilterBar();
  renderCards();
  setupSearch();
  setupNav();
  setupScrollTop();
  setupModals();
  setupContact();
  setupTheme();
  setupScrollAnimations();
  updateStats();
});

// ===== MARKER COLORS =====
const markerColors = ['color-blue', 'color-purple', 'color-cyan', 'color-pink', 'color-green'];
function getMarkerColor(id) {
  return markerColors[id % markerColors.length];
}

// ===== MAP =====
function initMap() {
  map = L.map('map', { zoomControl: true }).setView([47.9184, 106.9170], 12);
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap & CARTO'
  }).addTo(map);
  addMarkers(centers);
  renderSidebar(centers);
  setupMapSearch();
}

function addMarkers(list) {
  markersArr.forEach(m => map.removeLayer(m));
  markersArr = [];
  list.forEach(c => {
    const col = getMarkerColor(c.id);
    const initials = c.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
    const icon = L.divIcon({
      className: '',
      html: `<div class="map-marker ${col}">${initials}</div>`,
      iconSize: [48, 48],
      iconAnchor: [24, 24]
    });
    const m = L.marker([c.lat, c.lng], { icon })
      .addTo(map)
      .bindPopup(`
        <div style="font-family:Inter,sans-serif;min-width:200px;padding:4px 0;">
          <div style="font-size:12px;color:#888;">Ойрхон төв</div>
          <strong style="font-size:16px;color:#1e293b;">${c.name}</strong><br/>
          <span style="color:#64748b;font-size:13px;">${c.district} дүүрэг</span><br/>
          <span style="font-size:13px;">🕐 ${c.hours} | ⭐ ${c.rating}</span><br/>
          <span style="color:${c.open ? '#16a34a' : '#dc2626'};font-weight:600;font-size:13px;">
            ${c.open ? '● Нээлттэй' : '● Хаалттай'}
          </span>
        </div>
      `);
    m._centerId = c.id;
    markersArr.push(m);
  });
}

function flyToCenter(c) {
  map.flyTo([c.lat, c.lng], 16, { duration: 1.2 });
  const marker = markersArr.find(m => m._centerId === c.id);
  if (marker) {
    setTimeout(() => marker.openPopup(), 1200);
  }
}

// ===== SIDEBAR =====
function renderSidebar(list) {
  const container = document.getElementById('sidebarList');
  container.innerHTML = '';
  document.getElementById('listCount').textContent = list.length;
  document.getElementById('catCountPc').textContent = list.length;

  if (list.length === 0) {
    container.innerHTML = '<div class="sidebar-empty">Илэрц олдсонгүй</div>';
    return;
  }

  list.forEach(c => {
    const col = getMarkerColor(c.id);
    const initials = c.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
    const item = document.createElement('div');
    item.className = 'sidebar-item';
    item.dataset.id = c.id;
    item.innerHTML = `
      <div class="sidebar-item-avatar ${col}">${initials}</div>
      <div class="sidebar-item-info">
        <div class="sidebar-item-name">${c.name}</div>
        <div class="sidebar-item-addr">${c.address}</div>
      </div>
      <span class="sidebar-item-status ${c.open ? 'open' : 'closed'}">⬤</span>
    `;
    item.addEventListener('click', () => {
      // Highlight
      container.querySelectorAll('.sidebar-item').forEach(el => el.classList.remove('active'));
      item.classList.add('active');
      // Fly to marker
      flyToCenter(c);
    });
    container.appendChild(item);
  });
}

function setupMapSearch() {
  const input = document.getElementById('mapSearchInput');
  let timeout;
  input.addEventListener('input', () => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      const q = input.value.toLowerCase().trim();
      const filtered = centers.filter(c =>
        c.name.toLowerCase().includes(q) ||
        c.district.toLowerCase().includes(q) ||
        c.address.toLowerCase().includes(q)
      );
      renderSidebar(filtered);
      addMarkers(filtered);
      if (filtered.length > 0) {
        const bounds = L.latLngBounds(filtered.map(c => [c.lat, c.lng]));
        map.fitBounds(bounds, { padding: [40, 40] });
      }
    }, 300);
  });
}

// ===== FILTER BAR =====
function buildFilterBar() {
  const bar = document.getElementById('filterBar');
  const districts = [...new Set(centers.map(c => c.district))];
  districts.forEach(d => {
    const btn = document.createElement('button');
    btn.className = 'filter-btn';
    btn.dataset.district = d;
    btn.textContent = d;
    btn.addEventListener('click', () => {
      activeDistrict = d;
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderCards();
    });
    bar.appendChild(btn);
  });

  bar.querySelector('[data-district="all"]').addEventListener('click', () => {
    activeDistrict = 'all';
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    bar.querySelector('[data-district="all"]').classList.add('active');
    renderCards();
  });

  document.getElementById('sortSelect').addEventListener('change', (e) => {
    currentSort = e.target.value;
    renderCards();
  });
}

// ===== RENDER CARDS =====
function renderCards() {
  const grid = document.getElementById('cardsGrid');
  grid.innerHTML = '';

  let filtered = centers.filter(c => {
    if (activeDistrict !== 'all' && c.district !== activeDistrict) return false;
    return true;
  });

  const query = document.getElementById('searchInput').value.toLowerCase().trim();
  if (query) {
    filtered = filtered.filter(c =>
      c.name.toLowerCase().includes(query) ||
      c.district.toLowerCase().includes(query) ||
      c.address.toLowerCase().includes(query)
    );
  }

  filtered.sort((a, b) => {
    switch (currentSort) {
      case 'rating': return b.rating - a.rating;
      case 'name': return a.name.localeCompare(b.name);
      case 'price-low': return a.price - b.price;
      case 'price-high': return b.price - a.price;
      default: return 0;
    }
  });

  const display = showAll ? filtered : filtered.slice(0, 6);

  if (display.length === 0) {
    grid.innerHTML = '<p style="color:#8ea1ba;font-size:16px;grid-column:1/-1;text-align:center;padding:40px 0;">Илэрц олдсонгүй</p>';
  }

  display.forEach((c, i) => {
    const imageClass = ['img-1', 'img-2', 'img-3', 'img-4', 'img-5'][i % 5];
    const statusClass = c.hours === '24/7' ? 'allday' : c.open ? 'open' : 'closed';
    const statusText = c.hours === '24/7' ? '24 цаг' : c.open ? 'Нээлттэй' : 'Хаалттай';
    const card = document.createElement('div');
    card.className = 'center-card';
    card.style.animationDelay = `${i * 0.08}s`;
    card.innerHTML = `
      <div class="card-image ${imageClass}"></div>
      <div class="card-content">
        <div class="card-top">
          <span class="badge">${c.district}</span>
          <span class="status ${statusClass}">● ${statusText}</span>
        </div>
        <h3>${c.name}</h3>
        <p class="card-address">${c.address}</p>
        <div class="card-meta">
          <span>🕐 ${c.hours}</span>
          <span>⭐ ${c.rating}</span>
        </div>
        <button class="card-btn detail-btn" data-id="${c.id}">Дэлгэрэнгүй &rarr;</button>
      </div>
    `;
    grid.appendChild(card);
  });

  addMarkers(filtered);

  // Detail buttons
  grid.querySelectorAll('.detail-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const c = centers.find(x => x.id === parseInt(btn.dataset.id));
      if (c) openDetail(c);
    });
  });
}

// ===== FAVORITES =====
function toggleFavorite(id) {
  const idx = favorites.indexOf(id);
  if (idx >= 0) favorites.splice(idx, 1);
  else favorites.push(id);
  localStorage.setItem('ubpc_favs', JSON.stringify(favorites));
}

// ===== SEARCH =====
function setupSearch() {
  const input = document.getElementById('searchInput');
  const btn = document.getElementById('searchBtn');

  btn.addEventListener('click', () => {
    renderCards();
    document.getElementById('centers').scrollIntoView({ behavior: 'smooth' });
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      renderCards();
      document.getElementById('centers').scrollIntoView({ behavior: 'smooth' });
    }
  });

  let timeout;
  input.addEventListener('input', () => {
    clearTimeout(timeout);
    timeout = setTimeout(() => renderCards(), 300);
  });
}

// ===== STATS =====
function updateStats() {
  document.getElementById('statCenters').textContent = centers.length + '+';
  const districts = new Set(centers.map(c => c.district));
  document.getElementById('statDistricts').textContent = districts.size;

  // Trending
  const trending = centers.filter(c => c.open).sort((a, b) => b.rating - a.rating)[0];
  if (trending) {
    document.getElementById('trendName').textContent = trending.name;
    document.getElementById('trendDistrict').textContent = trending.district + ' дүүрэг';
  }

  // Map stats
  const openCenters = centers.filter(c => c.open);
  const avgRating = (centers.reduce((s, c) => s + c.rating, 0) / centers.length).toFixed(1);
  document.getElementById('mapStatActive').textContent = openCenters.length + '+';
  document.getElementById('mapStatRating').textContent = avgRating;
  document.getElementById('mapStatOpen').textContent = openCenters.filter(c => c.hours === '24/7').length + ' төв';
  document.getElementById('mapStatDistricts').textContent = districts.size + '+';
}

// ===== NAV =====
function setupNav() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a:not(.nav-login)').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  document.getElementById('viewAll').addEventListener('click', (e) => {
    e.preventDefault();
    showAll = !showAll;
    e.target.textContent = showAll ? 'Хураах' : 'Бүгдийг харах';
    renderCards();
  });

  document.querySelector('.nav-login').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('loginModal').classList.add('active');
  });
}

// ===== SCROLL TO TOP =====
function setupScrollTop() {
  const btn = document.getElementById('scrollTop');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== DETAIL MODAL =====
function openDetail(c) {
  const modal = document.getElementById('detailModal');
  const content = document.getElementById('detailContent');

  content.innerHTML = `
    <h2>${c.name}</h2>
    <p class="detail-district">${c.district} дүүрэг</p>
    <div class="detail-info-grid">
      <div class="detail-info-item">
        <span>Хаяг</span>
        <strong>${c.address}</strong>
      </div>
      <div class="detail-info-item">
        <span>Ажиллах цаг</span>
        <strong>${c.hours}</strong>
      </div>
      <div class="detail-info-item">
        <span>Үнэ</span>
        <strong>₮${c.price.toLocaleString()}/цаг</strong>
      </div>
      <div class="detail-info-item">
        <span>Үнэлгээ</span>
        <strong>⭐ ${c.rating}/5.0</strong>
      </div>
      <div class="detail-info-item">
        <span>Утас</span>
        <strong>${c.phone}</strong>
      </div>
      <div class="detail-info-item">
        <span>Төлөв</span>
        <strong style="color:${c.open ? '#4ade80' : '#f87171'}">${c.open ? 'Нээлттэй' : 'Хаалттай'}</strong>
      </div>
    </div>
    <div class="detail-info-item" style="margin-bottom:20px;">
      <span>Техник үзүүлэлт</span>
      <strong>${c.specs}</strong>
    </div>
    <button class="detail-map-btn" id="detailMapBtn">📍 Газрын зураг дээр харах</button>
  `;

  modal.classList.add('active');

  document.getElementById('detailMapBtn').addEventListener('click', () => {
    modal.classList.remove('active');
    document.getElementById('map-section').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => flyToCenter(c), 500);
  });
}

// ===== MODALS =====
function setupModals() {
  const detailModal = document.getElementById('detailModal');
  detailModal.querySelector('.detail-close').addEventListener('click', () => {
    detailModal.classList.remove('active');
  });
  detailModal.querySelector('.detail-overlay').addEventListener('click', () => {
    detailModal.classList.remove('active');
  });

  const loginModal = document.getElementById('loginModal');
  loginModal.querySelector('.login-close').addEventListener('click', () => {
    loginModal.classList.remove('active');
  });
  loginModal.querySelector('.login-overlay').addEventListener('click', () => {
    loginModal.classList.remove('active');
  });

  document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = loginModal.querySelector('input[type="text"]').value;
    document.querySelector('.nav-login').textContent = name;
    loginModal.classList.remove('active');
    showToast('Амжилттай нэвтэрлээ!');
    e.target.reset();
  });

  // Register modal
  const registerModal = document.getElementById('registerModal');
  registerModal.querySelector('.register-close').addEventListener('click', () => {
    registerModal.classList.remove('active');
  });
  registerModal.querySelector('.register-overlay').addEventListener('click', () => {
    registerModal.classList.remove('active');
  });

  // Switch: login -> register
  document.getElementById('switchToRegister').addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.classList.remove('active');
    registerModal.classList.add('active');
  });

  // Switch: register -> login
  document.getElementById('switchToLogin').addEventListener('click', (e) => {
    e.preventDefault();
    registerModal.classList.remove('active');
    loginModal.classList.add('active');
  });

  // Register form submit
  document.getElementById('registerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const pw = document.getElementById('regPassword').value;
    const pwConfirm = document.getElementById('regPasswordConfirm').value;
    const errorEl = document.getElementById('registerError');

    if (pw.length < 6) {
      errorEl.textContent = 'Нууц үг хамгийн багадаа 6 тэмдэгт байх ёстой';
      return;
    }
    if (pw !== pwConfirm) {
      errorEl.textContent = 'Нууц үг таарахгүй байна';
      return;
    }

    errorEl.textContent = '';
    registerModal.classList.remove('active');
    showToast('Амжилттай бүртгэгдлээ!');
    e.target.reset();
  });

  // Escape key closes all modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      detailModal.classList.remove('active');
      loginModal.classList.remove('active');
      registerModal.classList.remove('active');
    }
  });
}

// ===== CONTACT FORM =====
function setupContact() {
  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Мессеж амжилттай илгээгдлээ!');
    e.target.reset();
  });
}

// ===== THEME TOGGLE =====
function setupTheme() {
  const btn = document.getElementById('themeToggle');
  const saved = localStorage.getItem('ubpc_theme');
  if (saved === 'light') {
    document.body.classList.add('light');
    btn.textContent = '🌙';
  }

  btn.addEventListener('click', () => {
    document.body.classList.toggle('light');
    const isLight = document.body.classList.contains('light');
    btn.textContent = isLight ? '🌙' : '☀️';
    localStorage.setItem('ubpc_theme', isLight ? 'light' : 'dark');
  });
}

// ===== SCROLL ANIMATIONS =====
function setupScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
  });
}

// ===== TOAST =====
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}