/* ═══════════════════════════════════════════════════
   SHAHVYN — Main Application v2.0
   ═══════════════════════════════════════════════════ */

// ─── PRODUCT DATA ───
const PRODUCTS = [
  { id:1, name:"Royal Ivory Panjabi", cat:"SHAHVYN VARENSH", collection:"varensh",
    price:3490, oldPrice:4200, badge:"Bestseller", img:"images/panjabi-ivory.jpg",
    desc:"Premium ivory jacquard Panjabi with intricate self-embroidery on collar, cuffs and placket. Luxurious feel with a modern silhouette. Features the SHAHVYN SV crown monogram.",
    sizes:["S","M","L","XL","XXL"],
    colors:[{n:"Ivory",hex:"#F0EAD6",img:"images/panjabi-ivory.jpg"},{n:"Grey",hex:"#6B6B6B",img:"images/panjabi-grey.jpg"}] },

  { id:2, name:"Noir Jacquard Panjabi", cat:"SHAHVYN VARENSH", collection:"varensh",
    price:3690, badge:"Signature", img:"images/panjabi-black.jpg",
    desc:"Statement black jacquard Panjabi with self-pattern embroidery and gold SV crown monogram. Bold, refined, unforgettable. The SHAHVYN signature piece.",
    sizes:["S","M","L","XL","XXL"],
    colors:[{n:"Noir",hex:"#1A1A1A",img:"images/panjabi-black.jpg"},{n:"Navy",hex:"#1B2A4A",img:"images/panjabi-navy.jpg"}] },

  { id:3, name:"Royal Maroon Panjabi", cat:"SHAHVYN ROYAL EID", collection:"eid",
    price:4290, badge:"Eid Special", img:"images/panjabi-maroon.jpg",
    desc:"Deep maroon premium jacquard with tone-on-tone embroidery. A rich, regal choice for Eid and wedding occasions. Gold SV monogram on chest.",
    sizes:["M","L","XL","XXL"],
    colors:[{n:"Maroon",hex:"#5B1A2A",img:"images/panjabi-maroon.jpg"},{n:"Noir",hex:"#1A1A1A",img:"images/panjabi-black.jpg"}] },

  { id:4, name:"Emerald Heritage Panjabi", cat:"SHAHVYN ROYAL EID", collection:"eid",
    price:4490, badge:"Limited", img:"images/panjabi-green.jpg",
    desc:"Exquisite emerald green with gold-accent embroidery on collar, cuffs and V-shaped placket. Rajshahi heritage meets royal Eid celebration.",
    sizes:["S","M","L","XL","XXL"],
    colors:[{n:"Emerald",hex:"#1A4A2E",img:"images/panjabi-green.jpg"},{n:"Maroon",hex:"#5B1A2A",img:"images/panjabi-maroon.jpg"}] },

  { id:5, name:"Navy Commander Panjabi", cat:"SHAHVYN ELITE", collection:"elite",
    price:3290, img:"images/panjabi-navy.jpg",
    desc:"Deep navy premium Panjabi with subtle geometric embroidery. Perfect for formal occasions and corporate events. Clean, authoritative, refined.",
    sizes:["S","M","L","XL","XXL"],
    colors:[{n:"Navy",hex:"#1B2A4A",img:"images/panjabi-navy.jpg"},{n:"Noir",hex:"#1A1A1A",img:"images/panjabi-black.jpg"}] },

  { id:6, name:"Steel Charcoal Panjabi", cat:"SHAHVYN ELITE", collection:"elite",
    price:2990, oldPrice:3490, img:"images/panjabi-grey.jpg",
    desc:"Sophisticated charcoal grey with tonal jacquard pattern and delicate cuff detailing. A versatile piece for day-to-night elegance.",
    sizes:["M","L","XL","XXL"],
    colors:[{n:"Steel",hex:"#5A5A5A",img:"images/panjabi-grey.jpg"},{n:"Ivory",hex:"#F0EAD6",img:"images/panjabi-ivory.jpg"}] },
];

// ─── STATE ───
let cart = JSON.parse(localStorage.getItem('shahvyn-cart') || '[]');
let currentFilter = 'all';
let modalProduct = null;
let selectedSize = null;

// ─── INIT ───
document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initTheme();
  initNavbar();
  initScrollReveal();
  initProducts();
  init3DProductHover();
  updateCartUI();
  markActiveNavLink();
  setTimeout(() => document.body.classList.add('loaded'), 100);
});

// ─── PRELOADER ───
function initPreloader() {
  const pre = document.getElementById('preloader');
  if (!pre) return;
  const fill = pre.querySelector('.preloader-fill');
  let pct = 0;
  const iv = setInterval(() => {
    pct += Math.random() * 25 + 10;
    if (pct > 100) pct = 100;
    if (fill) fill.style.width = pct + '%';
    if (pct >= 100) {
      clearInterval(iv);
      setTimeout(() => pre.classList.add('hide'), 300);
    }
  }, 200);
  window.addEventListener('load', () => { pct = 100; });
}

// ─── THEME ───
function initTheme() {
  const saved = localStorage.getItem('shahvyn-theme');
  if (saved) document.documentElement.setAttribute('data-theme', saved);
  updateThemeIcon();
}

function toggleTheme() {
  const html = document.documentElement;
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('shahvyn-theme', next);
  updateThemeIcon();
}

function updateThemeIcon() {
  const el = document.getElementById('themeIcon');
  if (!el) return;
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  el.innerHTML = isDark
    ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.73 12.73l1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
    : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>';
}

// ─── NAVBAR ───
function initNavbar() {
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    const btt = document.getElementById('scrollTop');
    const y = window.scrollY;

    if (nav) nav.classList.toggle('scrolled', y > 60);
    if (btt) btt.classList.toggle('show', y > 500);

    lastScroll = y;
  }, { passive: true });
}

function toggleMobileNav() {
  const nav = document.getElementById('mobileNav');
  const btn = document.querySelector('.menu-toggle');
  if (nav) nav.classList.toggle('open');
  if (btn) btn.classList.toggle('open');
}

function markActiveNavLink() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === 'index.html' && (href === '/' || href === 'index.html'))) {
      a.classList.add('active');
    }
  });
}

// ─── PAGE TRANSITIONS ───
function navigateTo(url) {
  const overlay = document.getElementById('pageTransition');
  if (!overlay) { window.location.href = url; return; }
  overlay.classList.add('active');
  setTimeout(() => { window.location.href = url; }, 500);
}

// ─── SCROLL REVEAL ───
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('vis');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function refreshReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('vis'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal:not(.vis)').forEach(el => observer.observe(el));
}

// ─── 3D PRODUCT HOVER ───
function init3DProductHover() {
  document.querySelectorAll('.product-image-wrap').forEach(wrap => {
    const img = wrap.querySelector('img');
    if (!img) return;

    wrap.addEventListener('mousemove', (e) => {
      const rect = wrap.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      img.style.transform = `scale(1.04) rotateY(${x * 8}deg) rotateX(${-y * 5}deg)`;
    });

    wrap.addEventListener('mouseleave', () => {
      img.style.transform = 'scale(1) rotateY(0) rotateX(0)';
    });
  });
}

// ─── PRODUCTS ───
function initProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  renderProducts('all');
}

function renderProducts(filter) {
  currentFilter = filter;
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  const items = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.collection === filter);

  grid.innerHTML = items.map(p => `
    <div class="product-card reveal vis">
      <div class="product-image-wrap">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        <div class="product-overlay">
          <button class="product-overlay-btn" onclick="openQuickView(${p.id})">Quick View</button>
          <button class="product-overlay-btn icon-only" onclick="event.stopPropagation();toast('Added to wishlist ♡')">♡</button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-cat">${p.cat}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-price">
          ৳${p.price.toLocaleString()}
          ${p.oldPrice ? `<span class="product-price-old">৳${p.oldPrice.toLocaleString()}</span>` : ''}
        </div>
        <div class="product-rating">★★★★★ <span style="color:var(--text-muted);margin-left:3px">5.0</span></div>
        ${p.colors ? `<div class="product-colors">${p.colors.map(c =>
          `<div class="color-swatch" style="background:${c.hex}" title="${c.n}"></div>`
        ).join('')}</div>` : ''}
      </div>
    </div>
  `).join('');

  // Update filter button states
  document.querySelectorAll('.filter-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });

  init3DProductHover();
}

function setFilter(filter, el) {
  document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
  if (el) el.classList.add('active');
  renderProducts(filter);
}

// ─── QUICK VIEW ───
function openQuickView(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  modalProduct = p;
  selectedSize = null;

  const modal = document.getElementById('quickViewModal');
  document.getElementById('qvCat').textContent = p.cat;
  document.getElementById('qvName').textContent = p.name;
  document.getElementById('qvPrice').innerHTML = `৳${p.price.toLocaleString()}${p.oldPrice ? `<span class="product-price-old" style="font-size:0.95rem;margin-left:10px">৳${p.oldPrice.toLocaleString()}</span>` : ''}`;
  document.getElementById('qvDesc').textContent = p.desc;
  document.getElementById('qvImg').src = p.img;
  document.getElementById('qvImg').alt = p.name;
  document.getElementById('qvAddPrice').textContent = `৳${p.price.toLocaleString()}`;

  const sizeWrap = document.getElementById('qvSizes');
  sizeWrap.innerHTML = p.sizes.map(s =>
    `<button class="size-option" onclick="pickSize('${s}',this)">${s}</button>`
  ).join('');

  modal.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeQuickView() {
  document.getElementById('quickViewModal').classList.remove('show');
  document.body.style.overflow = '';
}

function pickSize(size, el) {
  selectedSize = size;
  document.querySelectorAll('#qvSizes .size-option').forEach(b => b.classList.remove('selected'));
  el.classList.add('selected');
}

// ─── CART ───
function addFromModal() {
  if (!selectedSize) { toast('Please select a size'); return; }
  const p = modalProduct;
  const existing = cart.find(c => c.id === p.id && c.size === selectedSize);
  if (existing) existing.qty++;
  else cart.push({ id:p.id, name:p.name, cat:p.cat, img:p.img, price:p.price, size:selectedSize, qty:1 });
  saveCart();
  updateCartUI();
  closeQuickView();
  toast(`<b>${p.name}</b> (${selectedSize}) added`);
  openCart();
}

function saveCart() { localStorage.setItem('shahvyn-cart', JSON.stringify(cart)); }

function updateCartUI() {
  const countEl = document.getElementById('cartCount');
  const bodyEl = document.getElementById('cartBody');
  const footEl = document.getElementById('cartFoot');
  const totalEl = document.getElementById('cartTotal');
  if (!countEl) return;

  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const count = cart.reduce((s, c) => s + c.qty, 0);
  countEl.textContent = count;

  if (!cart.length) {
    bodyEl.innerHTML = '<div class="cart-empty"><span class="cart-empty-icon">♛</span><p>Your bag is empty</p><p style="font-size:0.72rem;margin-top:6px;color:var(--text-muted)">Start shopping our collection</p></div>';
    footEl.style.display = 'none';
  } else {
    bodyEl.innerHTML = cart.map((c, i) => `
      <div class="cart-item">
        <div class="cart-item-thumb"><img src="${c.img}" alt="${c.name}"></div>
        <div class="cart-item-detail">
          <div class="cart-item-name">${c.name}</div>
          <div class="cart-item-meta">Size: ${c.size} · ${c.cat}</div>
          <div class="cart-item-row">
            <div class="qty-control">
              <button onclick="updateQty(${i},-1)">−</button>
              <span>${c.qty}</span>
              <button onclick="updateQty(${i},1)">+</button>
            </div>
            <span class="cart-item-price">৳${(c.price * c.qty).toLocaleString()}</span>
          </div>
        </div>
      </div>
    `).join('');
    footEl.style.display = 'block';
    totalEl.textContent = `৳${total.toLocaleString()}`;
  }
}

function updateQty(i, d) {
  cart[i].qty += d;
  if (cart[i].qty <= 0) cart.splice(i, 1);
  saveCart();
  updateCartUI();
}

function openCart() {
  document.getElementById('cartOverlay').classList.add('active');
  document.getElementById('cartDrawer').classList.add('active');
}

function closeCart() {
  document.getElementById('cartOverlay').classList.remove('active');
  document.getElementById('cartDrawer').classList.remove('active');
}

function checkout() {
  const msg = cart.map(c => `• ${c.name} (${c.size}) x${c.qty} — ৳${(c.price*c.qty).toLocaleString()}`).join('%0A');
  const total = cart.reduce((s,c) => s + c.price*c.qty, 0);
  window.open(`https://wa.me/8801XXXXXXXXX?text=🛒 *SHAHVYN Order*%0A%0A${msg}%0A%0A*Total: ৳${total.toLocaleString()}*%0A%0APlease confirm!`, '_blank');
}

// ─── NEWSLETTER ───
function subscribe() {
  const input = document.getElementById('emailInput');
  if (!input) return;
  const email = input.value;
  if (!email || !email.includes('@')) { toast('Please enter a valid email'); return; }
  toast('Welcome to the <b>Royal Circle</b>!');
  input.value = '';
}

// ─── TOAST ───
function toast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.innerHTML = msg;
  el.classList.add('visible');
  setTimeout(() => el.classList.remove('visible'), 2800);
}

// ─── SCROLL TOP ───
function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }

// ─── SOCIAL ICONS SVG ───
const SOCIAL_ICONS = {
  facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>',
  youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>'
};
