// ===== MANGA SHOP — Telegram Mini App =====

// Telegram WebApp init
let tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
  tg.setHeaderColor('#0a0a0f');
  tg.setBackgroundColor('#0a0a0f');
}

// ===== DATA =====
const PRODUCTS = [
  { id:1, title:"Naruto Vol. 1", author:"Masashi Kishimoto", price:89000, oldPrice:120000, category:"Shonen", rating:5, badge:"Bestseller", img:"assets/images/manga1.png", desc:"Naruto Uzumaki — yosh ninja bo'lib, ichida kuchli tulki demoni yashiringan. U Hokage — qishloqning eng kuchli ninjasi bo'lishni orzu qiladi." },
  { id:2, title:"Tokyo Ghoul Vol. 1", author:"Sui Ishida", price:75000, oldPrice:null, category:"Seinen", rating:5, badge:"Yangi", img:"assets/images/manga2.png", desc:"Kaneki Ken oddiy talaba edi, toki u g'oulga aylangunicha. Endi u ikki dunyo orasida yashashga majbur." },
  { id:3, title:"Gundam: The Origin", author:"Yoshikazu Yasuhiko", price:95000, oldPrice:130000, category:"Mecha", rating:4, badge:"-27%", img:"assets/images/manga3.png", desc:"Universal Century davridagi buyuk urush va Gundam robotlarining kelib chiqishi haqida epik hikoya." },
  { id:4, title:"Fruits Basket", author:"Natsuki Takaya", price:68000, oldPrice:null, category:"Shojo", rating:5, badge:"Top", img:"assets/images/manga4.png", desc:"Tohru Honda Soma oilasi bilan yashay boshlaydi va ularning sirli la'natini kashf etadi." },
  { id:5, title:"One Piece Vol. 1", author:"Eiichiro Oda", price:85000, oldPrice:110000, category:"Shonen", rating:5, badge:"Bestseller", img:"assets/images/manga1.png", desc:"Monkey D. Luffy qaroqchilar qiroli bo'lish uchun xazina izlab sarguzasht boshlaydi." },
  { id:6, title:"Berserk Vol. 1", author:"Kentaro Miura", price:115000, oldPrice:null, category:"Seinen", rating:5, badge:"Classic", img:"assets/images/manga2.png", desc:"Guts — kuchli jangchi, qorong'u o'tmishidan qochib, o'z taqdiri uchun kurashadi." },
  { id:7, title:"Neon Genesis", author:"Yoshiyuki Sadamoto", price:92000, oldPrice:null, category:"Mecha", rating:4, badge:null, img:"assets/images/manga3.png", desc:"EVA pilotlari insoniyatni sirli dushmanlardan himoya qilish uchun kurashadi." },
  { id:8, title:"Sailor Moon Vol. 1", author:"Naoko Takeuchi", price:72000, oldPrice:95000, category:"Shojo", rating:5, badge:"-24%", img:"assets/images/manga4.png", desc:"Usagi Tsukino Sailor Moon ga aylanib, yovuz kuchlardan Yerni himoya qiladi." },
  { id:9, title:"Sword Art Online", author:"Reki Kawahara", price:78000, oldPrice:null, category:"Isekai", rating:4, badge:"Yangi", img:"assets/images/manga1.png", desc:"O'yinchilar virtual dunyoda qamalib qolishadi va yagona chiqish yo'li — o'yinni tugatish." },
  { id:10, title:"Junji Ito Collection", author:"Junji Ito", price:98000, oldPrice:null, category:"Horror", rating:5, badge:"Limited", img:"assets/images/manga2.png", desc:"Yaponiyaning eng dahshatli manga ustasidan qo'rqinchli hikoyalar to'plami." },
  { id:11, title:"Re:Zero Vol. 1", author:"Tappei Nagatsuki", price:82000, oldPrice:105000, category:"Isekai", rating:4, badge:"-22%", img:"assets/images/manga3.png", desc:"Subaru boshqa dunyoga tushib qoladi va har safar o'lganda qaytadan boshlanadi." },
  { id:12, title:"Uzumaki", author:"Junji Ito", price:88000, oldPrice:null, category:"Horror", rating:5, badge:"Classic", img:"assets/images/manga4.png", desc:"Kichik shahar spirallar la'natiga giriftor bo'ladi — dahshatli va sirli voqealar boshlanadi." }
];

const ORDERS_DATA = [
  { id:"MNG-2026-001", status:"delivered", date:"10-may, 2026", items:[
    {title:"Naruto Vol. 1", img:"assets/images/manga1.png", qty:1, price:89000},
    {title:"Tokyo Ghoul Vol. 1", img:"assets/images/manga2.png", qty:1, price:75000}
  ], total:179000, tracking:[
    {step:"Buyurtma qabul qilindi", time:"10-may, 09:00", done:true},
    {step:"To'lov tasdiqlandi", time:"10-may, 09:15", done:true},
    {step:"Yig'ilmoqda", time:"10-may, 11:00", done:true},
    {step:"Yetkazilmoqda", time:"10-may, 14:30", done:true},
    {step:"Yetkazildi ✓", time:"10-may, 17:45", done:true}
  ]},
  { id:"MNG-2026-002", status:"shipping", date:"11-may, 2026", items:[
    {title:"Gundam: The Origin", img:"assets/images/manga3.png", qty:2, price:190000}
  ], total:205000, tracking:[
    {step:"Buyurtma qabul qilindi", time:"11-may, 08:00", done:true},
    {step:"To'lov tasdiqlandi", time:"11-may, 08:10", done:true},
    {step:"Yig'ilmoqda", time:"11-may, 10:00", done:true},
    {step:"Yetkazilmoqda", time:"11-may, 12:30", active:true},
    {step:"Yetkazildi", time:"—", done:false}
  ]},
  { id:"MNG-2026-003", status:"processing", date:"11-may, 2026", items:[
    {title:"One Piece Vol. 1", img:"assets/images/manga1.png", qty:1, price:85000},
    {title:"Berserk Vol. 1", img:"assets/images/manga2.png", qty:1, price:115000}
  ], total:215000, tracking:[
    {step:"Buyurtma qabul qilindi", time:"11-may, 13:00", done:true},
    {step:"To'lov tasdiqlandi", time:"11-may, 13:05", done:true},
    {step:"Yig'ilmoqda", time:"—", active:true},
    {step:"Yetkazilmoqda", time:"—", done:false},
    {step:"Yetkazildi", time:"—", done:false}
  ]}
];

// ===== STATE =====
let cart = JSON.parse(localStorage.getItem('manga_cart') || '[]');
let currentFilter = 'all';
let bannerIndex = 0;
let loyaltyPoints = parseInt(localStorage.getItem('manga_loyalty') || '1250');
let appliedPromo = null;
let selectedPayMethod = 'payme';
let checkoutTotal = 0;
const PROMOS = {MANGA15:{discount:0.15,label:'15% chegirma'},BUY3GET1:{discount:0.25,label:'25% chegirma'},GOLD2X:{discount:0.10,label:'10% chegirma'}};

// ===== NAVIGATION =====
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const navBtns = document.querySelectorAll('.nav-item');
  const map = {home:0, catalog:1, loyalty:2, orders:3, profile:4};
  if (map[name] !== undefined) navBtns[map[name]].classList.add('active');
  window.scrollTo({top:0, behavior:'smooth'});
  if (name === 'cart') renderCart();
  if (name === 'orders') renderOrders();
  if (name === 'catalog') renderCatalog();
}

// ===== FORMAT PRICE =====
function fmt(n) { return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + " so'm"; }

// ===== RENDER STARS =====
function renderStars(r) { return '⭐'.repeat(r) + '☆'.repeat(5-r); }

// ===== PRODUCT CARD HTML =====
function productCardHTML(p) {
  return `<div class="product-card" onclick="openProduct(${p.id})">
    <div class="product-img">
      <img src="${p.img}" alt="${p.title}" loading="lazy">
      ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
      <button class="product-fav" onclick="event.stopPropagation();toggleFav(this)">♡</button>
    </div>
    <div class="product-info">
      <div class="stars"><span>${renderStars(p.rating)}</span></div>
      <h4>${p.title}</h4>
      <p class="author">${p.author}</p>
      <div class="product-price">
        <div>
          <span class="price">${fmt(p.price)}</span>
          ${p.oldPrice ? `<span class="old-price">${fmt(p.oldPrice)}</span>` : ''}
        </div>
        <button class="add-cart-btn" onclick="event.stopPropagation();addToCart(${p.id})" title="Savatga">+</button>
      </div>
    </div>
  </div>`;
}

// ===== TRENDING CARD =====
function trendingCardHTML(p) {
  return `<div class="h-card" onclick="openProduct(${p.id})">
    <img src="${p.img}" alt="${p.title}" loading="lazy">
    <div class="h-info"><h4>${p.title}</h4><p>${fmt(p.price)}</p></div>
  </div>`;
}

// ===== INIT HOME =====
function initHome() {
  const trending = document.getElementById('trendingScroll');
  trending.innerHTML = PRODUCTS.slice(0,6).map(trendingCardHTML).join('');
  const popular = document.getElementById('popularGrid');
  popular.innerHTML = PRODUCTS.slice(0,4).map(productCardHTML).join('');
}

// ===== CATALOG =====
function renderCatalog() {
  let filtered = currentFilter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === currentFilter);
  const q = document.getElementById('searchInput')?.value?.toLowerCase() || '';
  if (q) filtered = filtered.filter(p => p.title.toLowerCase().includes(q) || p.author.toLowerCase().includes(q));
  document.getElementById('catalogGrid').innerHTML = filtered.length ? filtered.map(productCardHTML).join('') : '<div class="empty-state"><div class="empty-icon">🔍</div><h3>Topilmadi</h3><p>Boshqa kalit so\'z bilan qidiring</p></div>';
}

function filterCatalog(cat) {
  currentFilter = cat;
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  document.querySelectorAll('.chip').forEach(c => { if (c.textContent === cat || (cat === 'all' && c.textContent === 'Barchasi')) c.classList.add('active'); });
  showPage('catalog');
  renderCatalog();
}

function searchProducts() { renderCatalog(); }

// ===== PRODUCT DETAIL =====
function openProduct(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  document.getElementById('modalImg').src = p.img;
  document.getElementById('modalTitle').textContent = p.title;
  document.getElementById('modalAuthor').textContent = p.author + ' • ' + p.category;
  document.getElementById('modalDesc').textContent = p.desc;
  document.getElementById('modalPrice').textContent = fmt(p.price);
  document.getElementById('modalStars').innerHTML = '<span>' + renderStars(p.rating) + '</span>';
  document.getElementById('modalAddBtn').onclick = () => { addToCart(id); closeModal(); };
  document.getElementById('productModal').classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('productModal').classList.remove('show');
  document.body.style.overflow = '';
}

// ===== CART =====
function addToCart(id) {
  const existing = cart.find(c => c.id === id);
  if (existing) { existing.qty++; }
  else { cart.push({id, qty:1}); }
  saveCart();
  updateCartBadge();
  showToast('✅ Savatga qo\'shildi!');
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  saveCart(); renderCart(); updateCartBadge();
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(id); return; }
  saveCart(); renderCart();
}

function saveCart() { localStorage.setItem('manga_cart', JSON.stringify(cart)); }

function updateCartBadge() {
  const total = cart.reduce((s, c) => s + c.qty, 0);
  const badge = document.getElementById('cartBadge');
  badge.textContent = total;
  badge.style.display = total > 0 ? 'flex' : 'none';
}

function renderCart() {
  const container = document.getElementById('cartItems');
  const summaryBlock = document.getElementById('cartSummaryBlock');
  const emptyBlock = document.getElementById('cartEmpty');
  if (cart.length === 0) {
    container.innerHTML = '';
    summaryBlock.style.display = 'none';
    emptyBlock.style.display = 'flex';
    return;
  }
  emptyBlock.style.display = 'none';
  summaryBlock.style.display = 'block';
  container.innerHTML = cart.map(c => {
    const p = PRODUCTS.find(x => x.id === c.id);
    if (!p) return '';
    return `<div class="cart-item">
      <div class="cart-item-img"><img src="${p.img}" alt="${p.title}"></div>
      <div class="cart-item-info">
        <div><h4>${p.title}</h4><p class="cart-author">${p.author}</p></div>
        <div style="display:flex;align-items:center;justify-content:space-between">
          <div class="cart-qty">
            <button class="qty-btn" onclick="changeQty(${p.id},-1)">−</button>
            <span style="font-weight:600">${c.qty}</span>
            <button class="qty-btn" onclick="changeQty(${p.id},1)">+</button>
          </div>
          <span class="cart-item-price">${fmt(p.price * c.qty)}</span>
        </div>
      </div>
      <button class="cart-remove" onclick="removeFromCart(${p.id})">✕</button>
    </div>`;
  }).join('');

  const subtotal = cart.reduce((s,c) => { const p=PRODUCTS.find(x=>x.id===c.id); return s+(p?p.price*c.qty:0);},0);
  const shipping = subtotal > 200000 ? 0 : 15000;
  const promoDiscount = appliedPromo ? Math.floor(subtotal * PROMOS[appliedPromo].discount) : 0;
  const loyaltyDiscount = Math.floor(subtotal * 0.03);
  const total = subtotal + shipping - promoDiscount - loyaltyDiscount;
  checkoutTotal = total;
  document.getElementById('cartSubtotal').textContent = fmt(subtotal);
  document.getElementById('cartShipping').textContent = shipping === 0 ? 'Bepul 🎉' : fmt(shipping);
  document.getElementById('cartPromo').textContent = '-' + fmt(promoDiscount);
  document.getElementById('cartLoyalty').textContent = '-' + fmt(loyaltyDiscount);
  document.getElementById('cartTotal').textContent = fmt(total);
}

function checkout() {
  if (cart.length === 0) return;
  document.getElementById('payStep1').style.display = 'block';
  document.getElementById('payStep2').style.display = 'none';
  document.getElementById('payStepTitle').textContent = '📍 Yetkazish manzili';
  document.getElementById('paymentModal').classList.add('show');
  document.body.style.overflow = 'hidden';
}

function goPayStep2() {
  const name = document.getElementById('payName').value.trim();
  const phone = document.getElementById('payPhone').value.trim();
  if (!name || !phone) { showToast('⚠️ Ism va telefon kiriting!'); return; }
  document.getElementById('payStep1').style.display = 'none';
  document.getElementById('payStep2').style.display = 'block';
  document.getElementById('payStepTitle').textContent = '💳 To\'lov usuli';
  document.getElementById('payTotal').textContent = fmt(checkoutTotal);
}

function selectPayMethod(el, method) {
  document.querySelectorAll('.pay-method').forEach(m => m.classList.remove('selected'));
  el.classList.add('selected');
  selectedPayMethod = method;
}

function closePayment() {
  document.getElementById('paymentModal').classList.remove('show');
  document.body.style.overflow = '';
}

function confirmPayment() {
  const btn = document.getElementById('payConfirmBtn');
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner"></span> To\'lov jarayonda...';
  setTimeout(() => {
    btn.disabled = false;
    btn.innerHTML = '✅ To\'lashni tasdiqlash';
    closePayment();
    const now = new Date();
    const timeStr = now.getHours()+':'+String(now.getMinutes()).padStart(2,'0');
    const dateStr = now.getDate()+'-'+['yan','fev','mar','apr','may','iyn','iyl','avg','sen','okt','noy','dek'][now.getMonth()]+', '+now.getFullYear();
    const newOrder = {
      id: 'MNG-2026-' + String(ORDERS_DATA.length + 1).padStart(3,'0'),
      status: 'processing',
      date: dateStr,
      items: cart.map(c => {const p=PRODUCTS.find(x=>x.id===c.id); return {title:p.title,img:p.img,qty:c.qty,price:p.price*c.qty};}),
      total: checkoutTotal,
      payMethod: selectedPayMethod,
      address: document.getElementById('payAddress').value,
      tracking: [
        {step:'Buyurtma qabul qilindi', time:dateStr+' '+timeStr, done:true},
        {step:'To\'lov tasdiqlandi ('+selectedPayMethod+')', time:dateStr+' '+timeStr, done:true},
        {step:'Yig\'ilmoqda', time:'—', active:true},
        {step:'Yetkazilmoqda', time:'—', done:false},
        {step:'Yetkazildi', time:'—', done:false}
      ]
    };
    ORDERS_DATA.unshift(newOrder);
    const earned = Math.floor(checkoutTotal / 1000);
    loyaltyPoints += earned;
    localStorage.setItem('manga_loyalty', loyaltyPoints);
    updateLoyaltyUI();
    cart = []; appliedPromo = null;
    saveCart(); updateCartBadge();
    document.getElementById('successMsg').innerHTML = 
      'Buyurtma: <b>'+newOrder.id+'</b><br>To\'lov: '+selectedPayMethod+'<br>Yetkazish: '+document.getElementById('payAddress').value+'<br><span style="color:var(--accent-green)">+'+earned+' loyalty ball qo\'shildi!</span>';
    document.getElementById('successOverlay').classList.add('show');
  }, 2000);
}

function closeSuccess() {
  document.getElementById('successOverlay').classList.remove('show');
  showPage('orders');
}

// ===== ORDERS =====
function renderOrders(filter = 'all') {
  const container = document.getElementById('ordersContainer');
  let orders = filter === 'all' ? ORDERS_DATA : ORDERS_DATA.filter(o => o.status === filter);
  if (orders.length === 0) {
    container.innerHTML = '<div class="empty-state"><div class="empty-icon">📦</div><h3>Buyurtmalar yo\'q</h3><p>Hali buyurtma bermadingiz</p></div>';
    return;
  }
  container.innerHTML = orders.map(o => {
    const statusMap = {delivered:'Yetkazilgan', shipping:'Yetkazilmoqda', processing:'Jarayonda', cancelled:'Bekor qilingan'};
    return `<div class="order-card">
      <div class="order-header">
        <span class="order-id">${o.id}</span>
        <span class="order-status status-${o.status}">${statusMap[o.status]}</span>
      </div>
      <div class="order-items">
        ${o.items.map(i => `<div class="order-item-img"><img src="${i.img}" alt="${i.title}"></div>`).join('')}
        <div class="order-details">
          <h4>${o.items.map(i=>i.title).join(', ')}</h4>
          <p>${o.items.reduce((s,i)=>s+i.qty,0)} ta mahsulot</p>
        </div>
      </div>
      <div class="tracking-steps">
        ${o.tracking.map(t => `<div class="tracking-step ${t.done?'done':''} ${t.active?'active':''}"><h5>${t.step}</h5><p>${t.time}</p></div>`).join('')}
      </div>
      <div class="order-footer">
        <span class="order-date">📅 ${o.date}</span>
        <span class="order-total">${fmt(o.total)}</span>
      </div>
    </div>`;
  }).join('');
}

function filterOrders(status, btn) {
  document.querySelectorAll('.order-tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderOrders(status);
}

// ===== FAVORITES =====
function toggleFav(btn) {
  btn.classList.toggle('active');
  btn.textContent = btn.classList.contains('active') ? '♥' : '♡';
  showToast(btn.classList.contains('active') ? '❤️ Sevimlilarga qo\'shildi' : 'Sevimlilardan olib tashlandi');
}

// ===== BANNER SLIDER =====
function initBanner() {
  const track = document.getElementById('bannerTrack');
  const dots = document.querySelectorAll('#bannerDots span');
  setInterval(() => {
    bannerIndex = (bannerIndex + 1) % 2;
    track.style.transform = `translateX(-${bannerIndex * 100}%)`;
    dots.forEach((d,i) => d.classList.toggle('active', i === bannerIndex));
  }, 4000);
  dots.forEach((d,i) => d.addEventListener('click', () => {
    bannerIndex = i;
    track.style.transform = `translateX(-${bannerIndex * 100}%)`;
    dots.forEach((dd,j) => dd.classList.toggle('active', j === i));
  }));
}

// ===== TOAST =====
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

// ===== TELEGRAM USER =====
function initTelegramUser() {
  if (tg?.initDataUnsafe?.user) {
    const u = tg.initDataUnsafe.user;
    const name = (u.first_name || '') + ' ' + (u.last_name || '');
    document.getElementById('profileName').textContent = name.trim() || 'Manga Fan';
  }
}

// ===== PROMO CODES =====
function applyPromo() {
  const code = document.getElementById('promoInput').value.trim().toUpperCase();
  if (PROMOS[code]) {
    appliedPromo = code;
    document.getElementById('promoApplied').style.display = 'block';
    document.getElementById('promoApplied').textContent = '✅ "'+code+'" qo\'llandi — '+PROMOS[code].label;
    showToast('🎉 Promo kod qo\'llandi!');
    renderCart();
  } else {
    showToast('❌ Noto\'g\'ri promo kod');
  }
}

// ===== LOYALTY REWARDS =====
function claimReward(cost, name) {
  if (loyaltyPoints < cost) { showToast('❌ Ballar yetarli emas!'); return; }
  loyaltyPoints -= cost;
  localStorage.setItem('manga_loyalty', loyaltyPoints);
  updateLoyaltyUI();
  showToast('🎁 "'+name+'" olindi!');
}

function updateLoyaltyUI() {
  const lvls = [{n:'BRONZE',min:0,max:2500},{n:'SILVER',min:2500,max:5000},{n:'GOLD',min:5000,max:10000},{n:'PLATINUM',min:10000,max:99999}];
  let lvl = lvls[0];
  lvls.forEach((l,i) => { if (loyaltyPoints >= l.min) lvl = l; });
  document.getElementById('loyaltyLevel').textContent = lvl.n + " A'ZO";
  document.getElementById('loyaltyPoints').textContent = loyaltyPoints.toLocaleString();
  const pct = Math.min(100, ((loyaltyPoints - lvl.min) / (lvl.max - lvl.min)) * 100);
  document.getElementById('loyaltyProgress').style.width = pct + '%';
  document.getElementById('statPoints').textContent = loyaltyPoints.toLocaleString();
  document.getElementById('statOrders').textContent = ORDERS_DATA.length;
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initHome();
  initBanner();
  updateCartBadge();
  initTelegramUser();
  renderOrders();
  updateLoyaltyUI();
});

// Close modals on overlay click
document.getElementById('productModal').addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) closeModal();
});
document.getElementById('paymentModal').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closePayment();
});
