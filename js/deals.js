/* =============================================
   DEALS PAGE JS
   ============================================= */

// --- Countdown Timer (8 hours from page load) ---
let endTime = localStorage.getItem('qv_deal_end');
if (!endTime || Date.now() > parseInt(endTime)) {
  endTime = Date.now() + 8 * 60 * 60 * 1000;
  localStorage.setItem('qv_deal_end', endTime);
}

function updateCountdown() {
  const diff = Math.max(0, parseInt(endTime) - Date.now());
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);

  const pad = n => String(n).padStart(2, '0');
  const hEl = document.getElementById('cd-h');
  const mEl = document.getElementById('cd-m');
  const sEl = document.getElementById('cd-s');
  if (hEl) hEl.textContent = pad(h);
  if (mEl) mEl.textContent = pad(m);
  if (sEl) sEl.textContent = pad(s);

  if (diff === 0) {
    clearInterval(cdInterval);
    endTime = Date.now() + 8 * 60 * 60 * 1000;
    localStorage.setItem('qv_deal_end', endTime);
  }
}
const cdInterval = setInterval(updateCountdown, 1000);
updateCountdown();


// --- Add to cart buttons on deals page ---
document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    const card = btn.closest('.deal-card, .product-card');
    const name = card?.querySelector('h4')?.textContent || 'Deal Product';
    const priceEl = card?.querySelector('.deal-new, .product-sub');
    const price = priceEl ? parseFloat(priceEl.textContent.replace('$', '')) : 29.99;

    const cart = JSON.parse(localStorage.getItem('qv_cart') || '[]');
    cart.push({ name, price });
    localStorage.setItem('qv_cart', JSON.stringify(cart));

    document.querySelectorAll('.cart-count').forEach(el => el.textContent = cart.length);

    const orig = btn.textContent;
    btn.textContent = '✓ Added!';
    btn.style.background = '#2e7d32';
    setTimeout(() => {
      btn.textContent = orig;
      btn.style.background = '';
    }, 1500);
  });
});
