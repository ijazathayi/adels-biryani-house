// Product page JS

// Flavour buttons
document.querySelectorAll('.flavour-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.flavour-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// Thumbnails
document.querySelectorAll('.thumb').forEach(thumb => {
  thumb.addEventListener('click', () => {
    document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
    thumb.classList.add('active');
    const mainImg = document.getElementById('main-img-tag');
    if (mainImg && thumb.dataset.img) {
      mainImg.src = thumb.dataset.img;
    }
  });
});

// Qty
let qty = 1;
document.getElementById('qty-minus')?.addEventListener('click', () => {
  if (qty > 1) { qty--; document.getElementById('qty-val').textContent = qty; }
});
document.getElementById('qty-plus')?.addEventListener('click', () => {
  qty++;
  document.getElementById('qty-val').textContent = qty;
});

// Add to cart main
document.querySelector('.add-to-cart-main')?.addEventListener('click', function() {
  const cart = JSON.parse(localStorage.getItem('qv_cart') || '[]');
  const flavour = document.querySelector('.flavour-btn.active')?.textContent || 'Default';
  for (let i = 0; i < qty; i++) {
    cart.push({ name: 'Insta Bar 160K', flavour, price: 37.99 });
  }
  localStorage.setItem('qv_cart', JSON.stringify(cart));
  const el = document.querySelector('.cart-count');
  if (el) el.textContent = cart.length;
  this.textContent = '✓ Added to Cart!';
  this.style.background = '#2e7d32';
  setTimeout(() => {
    this.innerHTML = '<i class="fas fa-shopping-basket"></i> Add to Cart';
    this.style.background = '';
  }, 1800);
});

// Buy now
document.querySelector('.buy-now-btn')?.addEventListener('click', () => {
  window.location.href = 'cart.html';
});

// Product tabs
document.querySelectorAll('.prod-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.prod-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.prod-tab-content').forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    const target = document.getElementById('tab-' + tab.dataset.tab);
    if (target) target.classList.add('active');
  });
});
