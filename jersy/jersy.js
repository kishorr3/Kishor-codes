// ─── Data ────────────────────────────────────────────────────────────────────

const jerseyColors = [
    { name: 'Navy', color1: '#1a1a2e', color2: '#16213e' },
    { name: 'Crimson', color1: '#6b1a1a', color2: '#3d0f0f' },
    { name: 'Forest', color1: '#1a3a2a', color2: '#0f2018' },
    { name: 'Midnight', color1: '#0f0f2a', color2: '#080818' },
    { name: 'Gold', color1: '#5a4010', color2: '#3a2808' },
    { name: 'Steel', color1: '#1e2a3a', color2: '#121820' },
];

const products = [
    { id: 1, name: 'Real Madrid', season: '2024/25 Home', league: 'La Liga', type: 'club', price: 89.99, badge: 'new', colors: ['#f0f0f0', '#c9a84c'], sizes: ['S', 'M', 'L', 'XL'] },
    { id: 2, name: 'Barcelona', season: '2024/25 Home', league: 'La Liga', type: 'club', price: 84.99, badge: 'hot', colors: ['#a50044', '#004d98'], sizes: ['S', 'M', 'L', 'XL'] },
    { id: 3, name: 'Man City', season: '2024/25 Home', league: 'Premier Lg', type: 'club', price: 84.99, badge: 'new', colors: ['#6CABDD', '#1C2C5B'], sizes: ['S', 'M', 'L', 'XL', 'XXL'] },
    { id: 4, name: 'Arsenal', season: '2024/25 Home', league: 'Premier Lg', type: 'club', price: 82.99, badge: null, colors: ['#EF0107', '#063672'], sizes: ['S', 'M', 'L', 'XL'] },
    { id: 5, name: 'PSG', season: '2024/25 Home', league: 'Ligue 1', type: 'club', price: 84.99, badge: 'hot', colors: ['#004170', '#DA291C'], sizes: ['S', 'M', 'L', 'XL'] },
    { id: 6, name: 'Bayern', season: '2024/25 Home', league: 'Bundesliga', type: 'club', price: 84.99, badge: null, colors: ['#DC052D', '#0066B2'], sizes: ['S', 'M', 'L', 'XL'] },
    { id: 7, name: 'Juventus', season: '2024/25 Home', league: 'Serie A', type: 'club', price: 79.99, badge: 'sale', colors: ['#000000', '#ffffff'], sizes: ['S', 'M', 'L', 'XL'] },
    { id: 8, name: 'Inter Milan', season: '2024/25 Home', league: 'Serie A', type: 'club', price: 82.99, badge: null, colors: ['#010E80', '#000000'], sizes: ['S', 'M', 'L'] },
    { id: 9, name: 'Brazil', season: 'Copa America', league: 'National', type: 'national', price: 79.99, badge: 'new', colors: ['#009C3B', '#FFDF00'], sizes: ['S', 'M', 'L', 'XL', 'XXL'] },
    { id: 10, name: 'France', season: 'Euro 2024', league: 'National', type: 'national', price: 79.99, badge: 'hot', colors: ['#002654', '#ED2939'], sizes: ['S', 'M', 'L', 'XL'] },
    { id: 11, name: 'Argentina', season: 'Copa America', league: 'National', type: 'national', price: 79.99, badge: null, colors: ['#74ACDF', '#F6B40E'], sizes: ['S', 'M', 'L', 'XL'] },
    { id: 12, name: 'Germany', season: 'Euro 2024', league: 'National', type: 'national', price: 77.99, badge: null, colors: ['#000000', '#DD0000'], sizes: ['S', 'M', 'L', 'XL'] },
    { id: 13, name: 'Portugal', season: 'Euro 2024', league: 'National', type: 'national', price: 77.99, badge: 'sale', colors: ['#006600', '#FF0000'], sizes: ['S', 'M', 'L'] },
    { id: 14, name: 'Liverpool', season: '2024/25 Home', league: 'Premier Lg', type: 'club', price: 84.99, badge: null, colors: ['#C8102E', '#F6EB61'], sizes: ['S', 'M', 'L', 'XL'] },
    { id: 15, name: 'Atlético', season: '2024/25 Home', league: 'La Liga', type: 'club', price: 82.99, badge: null, colors: ['#CE3524', '#272E61'], sizes: ['S', 'M', 'L', 'XL'] },
    { id: 16, name: 'England', season: 'Euro 2024', league: 'National', type: 'national', price: 77.99, badge: 'new', colors: ['#FFFFFF', '#CF081F'], sizes: ['S', 'M', 'L', 'XL'] },
];

const marqueeItems = [
    'Real Madrid', 'Barcelona', 'PSG', 'Bayern Munich', 'Juventus',
    'Arsenal', 'Man City', 'Brazil', 'France', 'Argentina',
    'Liverpool', 'Atlético', 'Portugal', 'Germany', 'England'
];

// ─── State ────────────────────────────────────────────────────────────────────

let cart = [];
let activeLeague = 'all';
let activeType = 'all';
let priceSort = 'default';
let selectedSize = 'M';
let selectedColor = jerseyColors[0];

// ─── SVG Jersey Helper ────────────────────────────────────────────────────────

function jerseyPath(c1, c2) {
    const id = c1.replace('#', '');
    return `
    <defs>
      <linearGradient id="jg${id}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%"   stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <path d="M55 40 L15 80 L35 90 L35 200 L165 200 L165 90 L185 80 L145 40 L125 55 Q100 65 75 55 Z"
          fill="url(#jg${id})"/>
    <path d="M75 55 Q100 75 125 55" stroke="rgba(255,255,255,0.4)" stroke-width="2.5" fill="none"/>
    <path d="M15 80 L35 90"   stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
    <path d="M185 80 L165 90" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
    <rect x="35" y="100" width="130" height="6" fill="rgba(255,255,255,0.08)"/>
  `;
}

// ─── Marquee ─────────────────────────────────────────────────────────────────

function buildMarquee() {
    const track = document.getElementById('marqueeTrack');
    const items = [...marqueeItems, ...marqueeItems];
    track.innerHTML = items
        .map(i => `<span class="marquee-item">${i}</span>`)
        .join('');
}

// ─── Filters ─────────────────────────────────────────────────────────────────

function buildFilters() {
    const leagues = ['all', ...new Set(products.map(p => p.league))];
    const types = ['all', 'club', 'national'];

    document.getElementById('leagueFilters').innerHTML = leagues
        .map(l => `
      <button
        class="filter-btn ${l === 'all' ? 'active' : ''}"
        id="lf-${l.replace(/\s/g, '')}"
        onclick="setLeague('${l}')">
        ${l === 'all' ? 'All Leagues' : l}
      </button>`)
        .join('');

    document.getElementById('typeFilters').innerHTML = types
        .map(t => `
      <button
        class="filter-btn ${t === 'all' ? 'active' : ''}"
        id="tf-${t}"
        onclick="setType('${t}')">
        ${t === 'all' ? 'All Types' : t.charAt(0).toUpperCase() + t.slice(1)}
      </button>`)
        .join('');
}

function setLeague(l) {
    activeLeague = l;
    document.querySelectorAll('#leagueFilters .filter-btn')
        .forEach(b => b.classList.remove('active'));
    document.getElementById('lf-' + l.replace(/\s/g, '')).classList.add('active');
    applyFilters();
}

function setType(t) {
    activeType = t;
    document.querySelectorAll('#typeFilters .filter-btn')
        .forEach(b => b.classList.remove('active'));
    document.getElementById('tf-' + t).classList.add('active');
    applyFilters();
}

function applyFilters() {
    priceSort = document.getElementById('priceSort').value;

    let filtered = products.filter(p => {
        if (activeLeague !== 'all' && p.league !== activeLeague) return false;
        if (activeType !== 'all' && p.type !== activeType) return false;
        return true;
    });

    if (priceSort === 'low') filtered.sort((a, b) => a.price - b.price);
    if (priceSort === 'high') filtered.sort((a, b) => b.price - a.price);

    document.getElementById('productCount').textContent =
        `${filtered.length} item${filtered.length !== 1 ? 's' : ''}`;

    renderProducts(filtered);
}

// ─── Product Rendering ────────────────────────────────────────────────────────

function renderProducts(list) {
    const grid = document.getElementById('productGrid');

    if (list.length === 0) {
        grid.innerHTML = '<div class="no-results">No jerseys found for this filter combination.</div>';
        return;
    }

    grid.innerHTML = list.map((p, i) => {
        const badgeHtml = p.badge
            ? `<div class="product-badge badge-${p.badge}">${p.badge}</div>`
            : '';
        const svgContent = jerseyPath(p.colors[0], p.colors[1]);
        const sizeDots = p.sizes
            .map(s => `<div class="size-dot">${s}</div>`)
            .join('');
        const salePrice = p.badge === 'sale'
            ? `<span class="product-price-old">€ ${(p.price * 1.2).toFixed(2)}</span>`
            : '';

        return `
      <div class="product-card" style="animation-delay:${i * 0.05}s">
        ${badgeHtml}
        <div class="product-img">
          <div class="jersey-visual">
            <svg class="jersey-svg" viewBox="0 0 200 230">${svgContent}</svg>
          </div>
          <div class="product-overlay">
            <button class="overlay-btn"       onclick="addToCart(${p.id})">Add to Cart</button>
            <button class="overlay-btn-ghost" onclick="quickView(${p.id})">Quick View</button>
          </div>
        </div>
        <div class="product-info">
          <div class="product-league">${p.league}</div>
          <div class="product-name">${p.name}</div>
          <div class="product-season">${p.season}</div>
          <div class="product-footer">
            <div>
              <span class="product-price">€ ${p.price.toFixed(2)}</span>
              ${salePrice}
            </div>
            <div class="product-sizes">${sizeDots}</div>
          </div>
        </div>
      </div>`;
    }).join('');
}

// ─── Cart ─────────────────────────────────────────────────────────────────────

function addToCart(id) {
    const p = products.find(x => x.id === id);
    const existing = cart.find(c => c.id === id);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...p, qty: 1, size: 'M', custom: false });
    }

    updateCartUI();
    showToast(`${p.name} added to cart`);
}

function addCustomToCart() {
    const name = document.getElementById('customName').value || 'CUSTOM';
    const num = document.getElementById('customNumber').value || '10';

    cart.push({
        id: Date.now(),
        name: `Custom — ${name} #${num}`,
        season: `Size: ${selectedSize}`,
        price: 89.99,
        qty: 1,
        colors: [selectedColor.color1, selectedColor.color2],
        custom: true,
    });

    updateCartUI();
    showToast('Custom jersey added to cart!');
}

function removeFromCart(id) {
    cart = cart.filter(c => c.id !== id);
    updateCartUI();
}

function changeQty(id, delta) {
    const item = cart.find(c => c.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(c => c.id !== id);
    updateCartUI();
}

function updateCartUI() {
    const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
    const count = cart.reduce((s, c) => s + c.qty, 0);

    document.getElementById('cartCount').textContent = count;
    document.getElementById('cartTotal').textContent = `€ ${total.toFixed(2)}`;
    document.getElementById('cartFooter').style.display = cart.length ? 'block' : 'none';

    const itemsEl = document.getElementById('cartItems');

    if (cart.length === 0) {
        itemsEl.innerHTML = '<div class="cart-empty">Your cart is empty.<br>Add some jerseys!</div>';
        return;
    }

    itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">
        <svg viewBox="0 0 200 230" style="width:50px;height:58px;">
          ${jerseyPath(item.colors?.[0] || '#1a1a2e', item.colors?.[1] || '#16213e')}
        </svg>
      </div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-meta">${item.season} · € ${item.price.toFixed(2)} ea.</div>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
          <button class="cart-remove" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
      </div>
      <div class="cart-item-price">€ ${(item.price * item.qty).toFixed(2)}</div>
    </div>
  `).join('');
}

function toggleCart() {
    document.getElementById('cartOverlay').classList.toggle('open');
    document.getElementById('cartDrawer').classList.toggle('open');
}

function checkout() {
    showToast('Checkout coming soon!');
    toggleCart();
}

function quickView(id) {
    const p = products.find(x => x.id === id);
    showToast(`${p.name} — ${p.season} · € ${p.price.toFixed(2)}`);
}

// ─── Customizer ───────────────────────────────────────────────────────────────

function buildCustomizer() {
    // Colour swatches
    document.getElementById('colorSelector').innerHTML = jerseyColors
        .map((c, i) => `
      <div
        class="color-swatch ${i === 0 ? 'active' : ''}"
        style="background: linear-gradient(135deg, ${c.color1}, ${c.color2});"
        title="${c.name}"
        onclick="selectColor(${i})">
      </div>`)
        .join('');

    // Size buttons
    ['XS', 'S', 'M', 'L', 'XL', 'XXL'].forEach(s => {
        const btn = document.createElement('button');
        btn.className = 'size-btn' + (s === 'M' ? ' active' : '');
        btn.textContent = s;
        btn.onclick = () => {
            document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedSize = s;
        };
        document.getElementById('customSizes').appendChild(btn);
    });
}

function selectColor(i) {
    selectedColor = jerseyColors[i];

    document.querySelectorAll('.color-swatch')
        .forEach((s, j) => s.classList.toggle('active', j === i));

    const gradStart = document.getElementById('gradStart');
    const gradEnd = document.getElementById('gradEnd');
    if (gradStart) gradStart.setAttribute('stop-color', selectedColor.color1);
    if (gradEnd) gradEnd.setAttribute('stop-color', selectedColor.color2);
}

function updatePreview() {
    const name = document.getElementById('customName').value.toUpperCase() || 'YOUR NAME';
    const num = document.getElementById('customNumber').value || '10';
    document.getElementById('previewNameText').textContent = name;
    document.getElementById('previewNumText').textContent = num;
}

// ─── Toast ────────────────────────────────────────────────────────────────────

function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2500);
}

// ─── Init ─────────────────────────────────────────────────────────────────────

buildMarquee();
buildFilters();
applyFilters();
buildCustomizer();
updateCartUI();