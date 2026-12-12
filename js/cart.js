/* =============================================
   CART PAGE JS
   ============================================= */

// Sample product catalogue for rendering cart items with colours
const PRODUCT_CATALOG = {
  'Insta Bar 160K': { price: 37.99, bg: 'linear-gradient(135deg,#00695c,#004d40)', icon: 'fa-smoking', brand: 'INSTA BAR' },
  'Ripper 2.0 Pods 150K': { price: 34.99, bg: 'linear-gradient(135deg,#b71c1c,#d32f2f)', icon: 'fa-smoking', brand: 'RIPPER' },
  'ORBITO LUMO AI Pro+ 180K': { price: 39.99, bg: 'linear-gradient(135deg,#4527a0,#6a1b9a)', icon: 'fa-bolt', brand: 'ORBITO' },
  'Vice Nexa 80K Disposable': { price: 29.99, bg: 'linear-gradient(135deg,#1565c0,#0288d1)', icon: 'fa-wind', brand: 'VICE' },
  'Ripper Matrix 130K': { price: 32.99, bg: 'linear-gradient(135deg,#4e342e,#6d4c41)', icon: 'fa-th-large', brand: 'RIPPER' },
  'ELFBAR 70K Puffs': { price: 28.99, bg: 'linear-gradient(135deg,#283593,#303f9f)', icon: 'fa-gem', brand: 'ELFBAR' },
};
const DEFAULT_PRODUCT = { price: 29.99, bg: 'linear-gradient(135deg,#37474f,#546e7a)', icon: 'fa-smoking', brand: 'QUALITY VAPES' };

// --- Merge duplicate cart items into quantities ---
function getGroupedCart() {
  const raw = JSON.parse(localStorage.getItem('qv_cart') || '[]');
  const groups = {};
  raw.forEach(item => {
    const key = item.name + '||' + (item.flavour || '');
    if (groups[key]) {
      groups[key].qty++;
    } else {
      groups[key] = { ...item, qty: 1 };
    }
  });
  return Object.values(groups);
}

function saveGroupedCart(grouped) {
  const expanded = [];
  grouped.forEach(item => {
    for (let i = 0; i < item.qty; i++) {
      expanded.push({ name: item.name, flavour: item.flavour, price: item.price });
    }
  });
  localStorage.setItem('qv_cart', JSON.stringify(expanded));
  // update header count
  document.querySelectorAll('.cart-count').forEach(el => el.textContent = expanded.length);
}

function getItemPrice(item) {
  if (item.price) return parseFloat(item.price);
  const cat = PRODUCT_CATALOG[item.name];
  return cat ? cat.price : DEFAULT_PRODUCT.price;
}

function getBundleDiscount(total, totalQty) {
  if (totalQty >= 10) return total * 0.10;
  if (totalQty >= 7) return total * 0.07;
  if (totalQty >= 5) return total * 0.05;
  return 0;
}

function renderCart() {
  const grouped = getGroupedCart();
  const wrap = document.getElementById('cart-items-wrap');
  const emptyEl = document.getElementById('cart-empty');
  const continueEl = document.getElementById('cart-continue');
  const summaryEl = document.getElementById('cart-summary');

  if (!wrap) return;

  if (grouped.length === 0) {
    wrap.innerHTML = '';
    if (emptyEl) emptyEl.style.display = 'block';
    if (continueEl) continueEl.style.display = 'none';
    updateSummary([], 0);
    return;
  }

  if (emptyEl) emptyEl.style.display = 'none';
  if (continueEl) continueEl.style.display = 'block';

  wrap.innerHTML = grouped.map((item, idx) => {
    const cat = PRODUCT_CATALOG[item.name] || DEFAULT_PRODUCT;
    const price = getItemPrice(item);
    const lineTotal = (price * item.qty).toFixed(2);
    return `
      <div class="cart-item" data-idx="${idx}">
        <div class="ci-img" style="background:${cat.bg};">
          <i class="fas ${cat.icon}"></i>
        </div>
        <div class="ci-info">
          <div class="ci-brand">${cat.brand}</div>
          <div class="ci-name">${item.name}</div>
          ${item.flavour ? `<div class="ci-flavour">Flavour: ${item.flavour}</div>` : ''}
          <div class="ci-controls">
            <div class="ci-qty">
              <button class="ci-qty-btn" data-action="minus" data-idx="${idx}">−</button>
              <span class="ci-qty-val">${item.qty}</span>
              <button class="ci-qty-btn" data-action="plus" data-idx="${idx}">+</button>
            </div>
            <button class="ci-remove" data-idx="${idx}"><i class="fas fa-trash-alt"></i> Remove</button>
          </div>
        </div>
        <div class="ci-price">$${lineTotal}</div>
      </div>
    `;
  }).join('');

  // Events
  document.querySelectorAll('.ci-qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.idx);
      const action = btn.dataset.action;
      const g = getGroupedCart();
      if (action === 'plus') {
        g[idx].qty++;
      } else {
        g[idx].qty--;
        if (g[idx].qty <= 0) g.splice(idx, 1);
      }
      saveGroupedCart(g);
      renderCart();
    });
  });

  document.querySelectorAll('.ci-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.idx);
      const g = getGroupedCart();
      g.splice(idx, 1);
      saveGroupedCart(g);
      renderCart();
    });
  });

  // Calculate totals
  let subtotal = 0;
  let totalQty = 0;
  grouped.forEach(item => {
    subtotal += getItemPrice(item) * item.qty;
    totalQty += item.qty;
  });
  updateSummary(grouped, subtotal, totalQty);
}

function updateSummary(grouped, subtotal, totalQty = 0) {
  const subtotalEl = document.getElementById('summary-subtotal');
  const shippingEl = document.getElementById('summary-shipping');
  const totalEl = document.getElementById('summary-total');
  const bundleLine = document.getElementById('bundle-line');
  const bundleDiscount = document.getElementById('bundle-discount');

  const discount = getBundleDiscount(subtotal, totalQty);
  const shipping = subtotal >= 99 ? 0 : (subtotal > 0 ? 9.99 : 0);
  const total = subtotal - discount + shipping;

  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  if (shippingEl) shippingEl.textContent = shipping === 0 && subtotal > 0 ? 'FREE 🎉' : (subtotal === 0 ? 'Calculated at checkout' : `$${shipping.toFixed(2)}`);
  if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;

  if (bundleLine && bundleDiscount) {
    if (discount > 0) {
      bundleLine.style.display = 'flex';
      bundleDiscount.textContent = `-$${discount.toFixed(2)}`;
    } else {
      bundleLine.style.display = 'none';
    }
  }
}

// Promo code
document.getElementById('promo-btn')?.addEventListener('click', () => {
  const val = document.getElementById('promo-input')?.value.trim().toUpperCase();
  const btn = document.getElementById('promo-btn');
  if (val === 'QUALITY10') {
    btn.textContent = '✓ Applied!';
    btn.style.background = '#2e7d32';
  } else {
    btn.textContent = 'Invalid';
    btn.style.background = '#c62828';
    setTimeout(() => { btn.textContent = 'Apply'; btn.style.background = ''; }, 1500);
  }
});

// Checkout button
document.getElementById('checkout-btn')?.addEventListener('click', () => {
  const grouped = getGroupedCart();
  if (grouped.length === 0) {
    alert('Your cart is empty!');
    return;
  }
  alert('Proceeding to checkout! (Demo)');
});

// Init
renderCart();
