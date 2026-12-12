/* Quality Vapes – main.js */

// ── HERO SLIDER ──────────────────────────────
const slides = document.querySelectorAll('.hero-slide');
const dots   = document.querySelectorAll('.hdot');
const pauseBtn = document.getElementById('hero-pause');
let cur = 0, timer, paused = false;

function goSlide(n) {
  if (!slides.length) return;
  slides[cur].classList.remove('active');
  dots[cur]?.classList.remove('active');
  cur = (n + slides.length) % slides.length;
  slides[cur].classList.add('active');
  dots[cur]?.classList.add('active');
}
function startSlider() {
  clearInterval(timer);
  if (!paused && slides.length) {
    timer = setInterval(() => goSlide(cur + 1), 4500);
  }
}

document.getElementById('hero-next')?.addEventListener('click', () => { goSlide(cur + 1); startSlider(); });
document.getElementById('hero-prev')?.addEventListener('click', () => { goSlide(cur - 1); startSlider(); });
dots.forEach((d, i) => d.addEventListener('click', () => { goSlide(i); startSlider(); }));

pauseBtn?.addEventListener('click', () => {
  paused = !paused;
  pauseBtn.innerHTML = paused ? '<i class="fas fa-play"></i>' : '<i class="fas fa-pause"></i>';
  if (paused) clearInterval(timer);
  else startSlider();
});

if (slides.length) startSlider();

// ── POD BRANDS HORIZONTAL ARROWS ─────────────
const podWrap = document.getElementById('pod-logos');
document.getElementById('pod-prev')?.addEventListener('click', () => {
  podWrap?.scrollBy({ left: -280, behavior: 'smooth' });
});
document.getElementById('pod-next')?.addEventListener('click', () => {
  podWrap?.scrollBy({ left: 280, behavior: 'smooth' });
});

// ── FAQ ACCORDION ────────────────────────────
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(el => {
      el.classList.remove('open');
      const icon = el.querySelector('.faq-q i');
      if (icon) icon.className = 'fas fa-plus';
    });
    if (!isOpen) {
      item.classList.add('open');
      const icon = btn.querySelector('i');
      if (icon) icon.className = 'fas fa-minus';
    }
  });
});

// ── CART COUNT ───────────────────────────────
function updateCartUI() {
  const cart = JSON.parse(localStorage.getItem('qv_cart') || '[]');
  document.querySelectorAll('.cart-badge, .cart-count, #cart-badge').forEach(el => {
    el.textContent = cart.length;
    el.style.display = cart.length > 0 ? 'flex' : 'none';
  });
}
updateCartUI();

// Add-to-cart buttons on any page
document.querySelectorAll('.add-to-cart-btn, .add-to-cart-main').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    const card = btn.closest('[data-product], .product-card, .deal-card, .arrival-card, .shop-product-card');
    const name = card?.querySelector('h4, .arrival-name, p')?.textContent?.trim() || 'Product';
    const cart = JSON.parse(localStorage.getItem('qv_cart') || '[]');
    cart.push({ name });
    localStorage.setItem('qv_cart', JSON.stringify(cart));
    updateCartUI();
    const orig = btn.textContent;
    btn.textContent = '✓ Added!';
    btn.style.background = '#2e7d32';
    setTimeout(() => { btn.textContent = orig; btn.style.background = ''; }, 1500);
  });
});

// ── STICKY HEADER SHADOW ─────────────────────
window.addEventListener('scroll', () => {
  const h = document.getElementById('header');
  if (h) h.style.boxShadow = scrollY > 50 ? '0 4px 20px rgba(0,0,0,.10)' : 'none';
});

// ── BACK TO TOP ──────────────────────────────
document.getElementById('back-top')?.addEventListener('click', e => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
