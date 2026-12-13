// Adel's Biryani House — Menu, Online Ordering & Rewards

const MENU_ITEMS = [
  // Biryanis
  {
    id: "chicken-biryani",
    category: "biryani",
    categoryLabel: "Signature Biryani",
    name: "Chicken Biryani (Basmati Rice)",
    description: "Authentic Chennai-style dum biryani layered with tender spiced chicken & saffron basmati.",
    variants: [
      { label: "Regular", price: 6.00 },
      { label: "Medium", price: 8.00 },
      { label: "Large", price: 10.00 }
    ]
  },
  {
    id: "mutton-biryani",
    category: "biryani",
    categoryLabel: "Signature Biryani",
    name: "Mutton Biryani (Basmati Rice)",
    description: "Slow-braised bone-in goat cooked with whole Chennai spices and aromatic basmati rice.",
    variants: [
      { label: "Regular", price: 8.00 },
      { label: "Medium", price: 10.00 },
      { label: "Large", price: 12.00 }
    ]
  },
  {
    id: "chicken-65-biryani",
    category: "biryani",
    categoryLabel: "Signature Biryani",
    name: "Chicken 65 Biryani",
    description: "Crispy South Indian spiced Chicken 65 pieces served over fragrant dum biryani.",
    variants: [
      { label: "Regular", price: 6.99 },
      { label: "Medium", price: 8.99 },
      { label: "Large", price: 10.99 }
    ]
  },
  {
    id: "gongura-biryani",
    category: "biryani",
    categoryLabel: "Signature Biryani",
    name: "Gongura Chicken Biryani",
    description: "Tangy sorrel leaf masala blended with tender chicken and steamed basmati dum rice.",
    variants: [{ label: "Regular", price: 11.99 }]
  },
  {
    id: "beef-kabsa-biryani",
    category: "biryani",
    categoryLabel: "Signature Biryani",
    name: "Beef Kabsa Biryani",
    description: "Slow-cooked spiced beef layered with fragrant Arabian-South Indian basmati rice.",
    variants: [{ label: "Regular", price: 12.99 }]
  },

  // Starters & Curries
  {
    id: "goat-paya",
    category: "starters",
    categoryLabel: "Starters & Curries",
    name: "Goat Paya",
    description: "Traditional slow-simmered spiced goat trotters broth—rich and comforting.",
    variants: [
      { label: "16 oz", price: 6.99 },
      { label: "With 2 Parotta Combo", price: 9.99 }
    ]
  },
  {
    id: "haleem",
    category: "starters",
    categoryLabel: "Starters & Curries",
    name: "Haleem",
    description: "Velvety slow-cooked wheat, lentils & tender meat topped with fried onions and ghee.",
    variants: [
      { label: "8 oz", price: 5.99 },
      { label: "12 oz", price: 9.00 }
    ]
  },
  {
    id: "pepper-chicken",
    category: "starters",
    categoryLabel: "Starters & Curries",
    name: "Pepper Chicken",
    description: "Pan-roasted boneless chicken coated in freshly cracked black pepper & curry leaves.",
    variants: [
      { label: "8 oz", price: 4.99 },
      { label: "With Egg", price: 6.99 }
    ]
  },
  {
    id: "chicken-pakoda",
    category: "starters",
    categoryLabel: "Starters & Curries",
    name: "South Indian Chicken Pakoda",
    description: "Crispy golden boneless chicken bites tossed with curry leaves and spices.",
    variants: [
      { label: "100 g", price: 4.00 },
      { label: "200 g", price: 8.00 },
      { label: "250 g", price: 10.00 },
      { label: "1 kg", price: 40.00 }
    ]
  },
  {
    id: "butter-chicken",
    category: "starters",
    categoryLabel: "Starters & Curries",
    name: "Butter Chicken",
    description: "Creamy, mildly spiced tomato-butter gravy with tender tandoori chicken.",
    variants: [{ label: "8 oz", price: 5.99 }]
  },
  {
    id: "tandoori-chicken",
    category: "starters",
    categoryLabel: "Starters & Curries",
    name: "Tandoori Chicken (Quarter)",
    description: "Char-grilled yogurt & spice marinated quarter chicken with onions & lemon.",
    variants: [{ label: "Quarter", price: 4.99 }]
  },
  {
    id: "chili-paneer",
    category: "starters",
    categoryLabel: "Starters & Curries",
    name: "Chili Paneer",
    description: "Crisp cottage cheese cubes tossed with bell peppers, garlic & tangy chili glaze.",
    variants: [{ label: "Regular", price: 9.99 }]
  },
  {
    id: "beef-nihari",
    category: "starters",
    categoryLabel: "Starters & Curries",
    name: "Beef Shank Nihari",
    description: "Overnight-simmered beef shank curry infused with warm whole spices.",
    variants: [{ label: "Regular", price: 13.99 }]
  },

  // Indo-Chinese
  {
    id: "chicken-fried-rice",
    category: "indo",
    categoryLabel: "Indo-Chinese",
    name: "Roadside Chicken Fried Rice",
    description: "Wok-tossed basmati rice with tender chicken, crisp vegetables & street-style spices.",
    variants: [{ label: "Regular", price: 10.99 }]
  },
  {
    id: "szechuan-noodles",
    category: "indo",
    categoryLabel: "Indo-Chinese",
    name: "Szechuan Chicken Noodles",
    description: "Fiery wok-seared noodles with shredded chicken, cabbage & house Szechuan sauce.",
    variants: [{ label: "Regular", price: 10.99 }]
  },

  // Combos
  {
    id: "combos",
    category: "combos",
    categoryLabel: "Value Combos",
    name: "Biryani Meal Combos",
    description: "Served with raita & sides. Upgrade biryani size to Medium (+$2) or Large (+$4).",
    variants: [
      { label: "Combo 1 (Regular)", price: 10.00 },
      { label: "Combo 2 (Regular)", price: 10.00 },
      { label: "Combo 3 (Regular)", price: 12.00 },
      { label: "Combo 1 (Medium)", price: 12.00 },
      { label: "Combo 1 (Large)", price: 14.00 }
    ]
  },

  // Party Trays
  {
    id: "tray-chicken",
    category: "trays",
    categoryLabel: "Party Trays",
    name: "Chicken Biryani Party Tray",
    description: "Freshly steamed catering tray for family gatherings, events & office lunches.",
    variants: [
      { label: "5-Serve Tray", price: 30.00 },
      { label: "10-Serve Tray", price: 60.00 }
    ]
  },
  {
    id: "tray-mutton",
    category: "trays",
    categoryLabel: "Party Trays",
    name: "Mutton Biryani Party Tray",
    description: "Generous Chennai-style mutton dum biryani tray prepared fresh to order.",
    variants: [
      { label: "5-Serve Tray", price: 40.00 },
      { label: "10-Serve Tray", price: 80.00 }
    ]
  },
  {
    id: "tray-chicken65",
    category: "trays",
    categoryLabel: "Party Trays",
    name: "Chicken 65 Biryani Tray",
    description: "Crowd-pleasing Chicken 65 Biryani available in Half or Full party trays.",
    variants: [
      { label: "Half Tray", price: 35.00 },
      { label: "Full Tray", price: 70.00 }
    ]
  },

  // Drinks & Desserts
  {
    id: "bread-halwa",
    category: "drinks",
    categoryLabel: "Drinks & Desserts",
    name: "Bread Halwa",
    description: "Signature caramelized Chennai-style bread dessert with ghee, cashews & cardamom.",
    variants: [{ label: "2 oz", price: 1.00 }]
  },
  {
    id: "mango-lassi",
    category: "drinks",
    categoryLabel: "Drinks & Desserts",
    name: "Mango Lassi",
    description: "Chilled, creamy Alphonso mango & yogurt smoothie.",
    variants: [{ label: "16 oz Cup", price: 3.00 }]
  },
  {
    id: "gulab-jamun",
    category: "drinks",
    categoryLabel: "Drinks & Desserts",
    name: "Gulab Jamun",
    description: "Warm golden milk dumplings soaked in rose-cardamom syrup.",
    variants: [{ label: "Single", price: 1.00 }]
  },
  {
    id: "kaju-katli",
    category: "drinks",
    categoryLabel: "Drinks & Desserts",
    name: "Kaju Katli",
    description: "Classic melt-in-the-mouth cashew fudge diamonds.",
    variants: [{ label: "2 Pieces", price: 1.00 }]
  },
  {
    id: "soft-drinks",
    category: "drinks",
    categoryLabel: "Drinks & Desserts",
    name: "Soft Drinks (Coke / Sprite / Soda)",
    description: "Ice-cold canned or bottled soft drinks.",
    variants: [
      { label: "355 ml Can", price: 1.00 },
      { label: "710 ml Bottle", price: 1.50 }
    ]
  }
];

const STORAGE_KEY = "adels_biryani_state_v2";
const loadState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return {
    cart: [],
    points: 150,
    memberName: "Guest Foodie",
    socialBonusClaimed: false,
    orderType: "pickup"
  };
};

let state = loadState();
let activeCategory = "all";
let searchQuery = "";
const selectedVariants = {};
MENU_ITEMS.forEach((item) => {
  selectedVariants[item.id] = 0;
});

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const saveState = () => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {}
};

const menuGrid = document.getElementById("menuGrid");
const cartCountEl = document.getElementById("cartCount");
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const cartSubtotalEl = document.getElementById("cartSubtotal");
const cartTaxEl = document.getElementById("cartTax");
const cartTotalEl = document.getElementById("cartTotal");
const discountRow = document.getElementById("discountRow");
const cartDiscountEl = document.getElementById("cartDiscount");
const pointsToEarnEl = document.getElementById("pointsToEarn");
const rewardSelect = document.getElementById("rewardSelect");
const toastEl = document.getElementById("toast");

let toastTimer;
const showToast = (msg) => {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3000);
};

const renderMenu = () => {
  const q = searchQuery.trim().toLowerCase();
  const filtered = MENU_ITEMS.filter((i) => {
    const matchesCat = activeCategory === "all" || i.category === activeCategory;
    const matchesSearch =
      !q ||
      i.name.toLowerCase().includes(q) ||
      i.description.toLowerCase().includes(q) ||
      i.categoryLabel.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const scrollBox = document.getElementById("menuScrollBox");
  const scrollHint = document.querySelector(".menu-scroll-hint");
  if (scrollBox) scrollBox.scrollTop = 0;
  if (scrollHint) {
    scrollHint.style.display = filtered.length > 6 ? "block" : "none";
  }

  if (filtered.length === 0) {
    menuGrid.innerHTML = `<div class="menu-empty">${tf("menu.empty", { q: escapeHtml(searchQuery) })}</div>`;
    return;
  }

  menuGrid.innerHTML = filtered
    .map((item) => {
      const activeIdx = selectedVariants[item.id] || 0;
      const activeVariant = item.variants[activeIdx];

      const controlLeft =
        item.variants.length > 1
          ? `<select class="variant-select" data-item="${item.id}" aria-label="Select portion for ${item.name}">
              ${item.variants
                .map(
                  (v, idx) =>
                    `<option value="${idx}" ${idx === activeIdx ? "selected" : ""}>${trVariant(v.label)} — $${v.price.toFixed(2)}</option>`
                )
                .join("")}
            </select>`
          : `<span class="single-price">CAD $${activeVariant.price.toFixed(2)}</span>`;

      return `
        <article class="menu-card">
          <div>
            <span class="menu-cat">${trCategory(item)}</span>
            <h3>${trDishName(item)}</h3>
            <p>${trDishDesc(item)}</p>
          </div>
          <div class="menu-controls">
            ${controlLeft}
            <button type="button" class="btn btn-sm btn-primary add-menu-btn" data-item="${item.id}">
              ${tr("specials.add", "+ Add")}
            </button>
          </div>
        </article>`;
    })
    .join("");
};

const renderRewards = () => {
  const pts = state.points;
  document.getElementById("navPointsCount").textContent = pts;
  document.getElementById("rewardsBalanceLarge").textContent = pts;
  document.getElementById("drawerPointsAvail").textContent = pts;
  const defaultNames = ["Guest Foodie", "Client Gourmand"];
  document.getElementById("memberNameDisplay").textContent = defaultNames.includes(state.memberName)
    ? tf("guest.default")
    : state.memberName;

  let tier = tf("tier.silver");
  let nextText = tf("tier.toGold", { n: Math.max(0, 500 - pts) });
  let pct = Math.min(100, (pts / 500) * 100);

  if (pts >= 1000) {
    tier = tf("tier.platinum");
    nextText = tf("tier.top");
    pct = 100;
  } else if (pts >= 500) {
    tier = tf("tier.gold");
    nextText = tf("tier.toPlatinum", { n: 1000 - pts });
    pct = Math.min(100, ((pts - 500) / 500) * 100);
  }

  document.getElementById("memberTierBadge").textContent = tier;
  document.getElementById("tierNextText").textContent = nextText;
  document.getElementById("tierProgressFill").style.width = `${pct}%`;

  const bonusBtn = document.getElementById("demoBonusBtn");
  bonusBtn.textContent = state.socialBonusClaimed ? tf("bonus.claimed") : tf("bonus.claim");
  if (state.socialBonusClaimed) bonusBtn.disabled = true;
};

const addToCart = (id, name, variant, price) => {
  const key = `${id}__${variant}`;
  const existing = state.cart.find((c) => c.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ key, id, name, variant, price: Number(price), qty: 1 });
  }
  saveState();
  renderCart();
  showToast(tf("toast.added", { name: trDishNameOr(id, name), variant: trVariant(variant) }));
};

const trDishNameOr = (id, fallback) => {
  const found = MENU_ITEMS.find((i) => i.id === id);
  return found ? trDishName(found) : trSpecialName(id, fallback);
};

const renderCart = () => {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  cartCountEl.textContent = totalQty;

  if (state.cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="empty-cart">
        <strong>${tf("empty.title")}</strong>
        <p>${tf("empty.text")}</p>
      </div>`;
  } else {
    cartItemsContainer.innerHTML = state.cart
      .map(
        (item) => `
        <div class="cart-item">
          <div class="cart-item-info">
            <strong>${trDishNameOr(item.id, item.name)}</strong>
            <span>${trVariant(item.variant)} • CAD $${item.price.toFixed(2)}</span>
          </div>
          <div class="cart-item-controls">
            <button type="button" class="qty-btn" data-action="dec" data-key="${item.key}">-</button>
            <strong>${item.qty}</strong>
            <button type="button" class="qty-btn" data-action="inc" data-key="${item.key}">+</button>
          </div>
        </div>`
      )
      .join("");
  }

  const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const selectedOpt = rewardSelect.options[rewardSelect.selectedIndex];
  const cost = Number(selectedOpt.dataset.cost || 0);
  let discount = Number(selectedOpt.dataset.discount || 0);

  if (cost > state.points || subtotal === 0) {
    if (cost > state.points && rewardSelect.value !== "none") {
      rewardSelect.value = "none";
      showToast(tf("toast.needReward", { cost }));
    }
    discount = 0;
  }

  discount = Math.min(discount, subtotal);
  const discountedSub = Math.max(0, subtotal - discount);
  const tax = discountedSub * 0.13;
  const total = discountedSub + tax;
  const earnPts = Math.floor(discountedSub * 10);

  cartSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  if (discount > 0) {
    discountRow.style.display = "flex";
    cartDiscountEl.textContent = `-$${discount.toFixed(2)}`;
  } else {
    discountRow.style.display = "none";
  }
  cartTaxEl.textContent = `$${tax.toFixed(2)}`;
  cartTotalEl.textContent = `$${total.toFixed(2)}`;
  pointsToEarnEl.textContent = tf("cart.earnPts", { n: earnPts });
};

// Event Listeners
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderMenu();
  });
});

menuGrid.addEventListener("change", (e) => {
  const select = e.target.closest(".variant-select");
  if (select) {
    selectedVariants[select.dataset.item] = Number(select.value);
  }
});

menuGrid.addEventListener("click", (e) => {
  const addBtn = e.target.closest(".add-menu-btn");
  if (!addBtn) return;
  const item = MENU_ITEMS.find((i) => i.id === addBtn.dataset.item);
  const variant = item.variants[selectedVariants[item.id] || 0];
  addToCart(item.id, item.name, variant.label, variant.price);
});

document.querySelectorAll(".add-direct-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    addToCart(btn.dataset.id, btn.dataset.name, btn.dataset.variant, btn.dataset.price);
  });
});

cartItemsContainer.addEventListener("click", (e) => {
  const btn = e.target.closest(".qty-btn");
  if (!btn) return;
  const item = state.cart.find((c) => c.key === btn.dataset.key);
  if (!item) return;

  if (btn.dataset.action === "inc") {
    item.qty += 1;
  } else {
    item.qty -= 1;
    if (item.qty <= 0) {
      state.cart = state.cart.filter((c) => c.key !== btn.dataset.key);
    }
  }
  saveState();
  renderCart();
});

rewardSelect.addEventListener("change", renderCart);

document.querySelectorAll(".order-type-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".order-type-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.orderType = btn.dataset.type;
    saveState();
  });
});

const openCart = () => {
  cartDrawer.classList.add("open");
  cartBackdrop.classList.add("open");
};
const closeCart = () => {
  cartDrawer.classList.remove("open");
  cartBackdrop.classList.remove("open");
};

document.getElementById("openCartBtn").addEventListener("click", openCart);
document.getElementById("closeCartBtn").addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (state.cart.length === 0) {
    showToast(tf("toast.needItems"));
    return;
  }

  const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const selectedOpt = rewardSelect.options[rewardSelect.selectedIndex];
  const cost = Number(selectedOpt.dataset.cost || 0);
  const discount = Math.min(Number(selectedOpt.dataset.discount || 0), subtotal);
  const discountedSub = Math.max(0, subtotal - discount);
  const earned = Math.floor(discountedSub * 10);

  state.points = state.points - cost + earned;
  state.cart = [];
  rewardSelect.value = "none";
  saveState();
  renderCart();
  renderRewards();
  closeCart();

  showToast(tf("toast.orderPlaced", { type: tf("type." + state.orderType), earned }));
});

document.getElementById("memberForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("memberNameInput");
  const val = input.value.trim();
  if (!val) return;
  state.memberName = val;
  input.value = "";
  saveState();
  renderRewards();
  showToast(tf("toast.passSaved", { name: val }));
});

document.getElementById("demoBonusBtn").addEventListener("click", () => {
  if (state.socialBonusClaimed) return;
  state.points += 100;
  state.socialBonusClaimed = true;
  saveState();
  renderRewards();
  renderCart();
  showToast(tf("toast.bonus"));
});

document.getElementById("openRewardsBtn").addEventListener("click", () => {
  document.getElementById("rewards").scrollIntoView({ behavior: "smooth" });
});

// Flyer Modal
const flyerModal = document.getElementById("flyerModal");
const openFlyer = () => flyerModal.classList.add("open");
const closeFlyer = () => flyerModal.classList.remove("open");

document.getElementById("openFlyerBtn").addEventListener("click", openFlyer);
document.getElementById("closeFlyerModal").addEventListener("click", closeFlyer);
flyerModal.addEventListener("click", (e) => {
  if (e.target === flyerModal) closeFlyer();
});

// Share Copy
document.getElementById("shareCopyBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    showToast(tf("toast.copied"));
  } catch (_) {
    showToast(tf("toast.share"));
  }
});

// Mobile Menu
const navLinks = document.getElementById("navLinks");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
mobileMenuBtn.setAttribute("aria-expanded", "false");
mobileMenuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    navLinks.classList.remove("open");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
    closeCart();
    closeFlyer();
  }
});

// Menu Search
const menuSearchInput = document.getElementById("menuSearchInput");
if (menuSearchInput) {
  menuSearchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderMenu();
  });
}

// Table Reservation Logic
const resDateInput = document.getElementById("resDate");
if (resDateInput) {
  const todayStr = new Date().toISOString().split("T")[0];
  resDateInput.min = todayStr;
  resDateInput.value = todayStr;
}

const reservationForm = document.getElementById("reservationForm");
const reservationConfirmation = document.getElementById("reservationConfirmation");
if (reservationForm) {
  reservationForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const date = document.getElementById("resDate").value;
    const time = document.getElementById("resTime").value;
    const guests = document.getElementById("resGuests").value;
    const seating = document.getElementById("resSeating").value;
    const name = document.getElementById("resName").value.trim();

    const refCode = "ABH-" + Math.floor(100000 + Math.random() * 900000);
    const guestsLabel = document.getElementById("resGuests").selectedOptions[0].textContent.trim();
    const seatingLabel = document.getElementById("resSeating").selectedOptions[0].textContent.trim();
    const timeLabel = document.getElementById("resTime").selectedOptions[0].textContent.trim();
    document.getElementById("confirmSummary").textContent = tf("confirm.summary", {
      name,
      guests: guestsLabel,
      seating: seatingLabel,
      date,
      time: timeLabel
    });
    document.getElementById("confirmRefCode").textContent = refCode;

    state.points += 50;
    saveState();
    renderRewards();
    renderCart();

    reservationForm.style.display = "none";
    reservationConfirmation.style.display = "block";
    showToast(tf("toast.reserved"));
  });

  document.getElementById("newReservationBtn").addEventListener("click", () => {
    reservationForm.reset();
    if (resDateInput) resDateInput.value = new Date().toISOString().split("T")[0];
    reservationConfirmation.style.display = "none";
    reservationForm.style.display = "grid";
  });
}

// Re-render dynamic content when the language changes
document.addEventListener("languagechange", () => {
  renderMenu();
  renderRewards();
  renderCart();
});

// Scroll Reveal
const revealEls = document.querySelectorAll(".reveal-on-scroll");
if (revealEls.length && "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("js-reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("in-view"));
}

// Init
renderMenu();
renderRewards();
renderCart();
