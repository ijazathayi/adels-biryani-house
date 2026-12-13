// Adel's Biryani House — English / French language support

const LANG_KEY = "adels_lang";

const FR = {
  "meta.title": "Adel's Biryani House | Biryani dum de Chennai — Windsor, ON",
  "meta.desc":
    "Adel's Biryani House, au 900 Ottawa Street à Windsor (Ontario). Biryanis dum de Chennai, entrées, plats indo-chinois et bread halwa depuis 1981. Ni frigo, ni congélateur — préparé frais chaque jour.",
  "top.promise": "<strong>Ni frigo. Ni congélateur.</strong> Biryanis frais préparés chaque jour",
  "top.address": "900 Ottawa Street, Windsor, ON",
  "top.hours": "Ouvert tous les jours de 12 h à 23 h 30",
  "brand.sub": "Adel The Biryani Man • Depuis 1981",
  "nav.specials": "Spéciaux",
  "nav.menu": "Menu",
  "nav.reserve": "Réserver",
  "nav.rewards": "Récompenses",
  "nav.chef": "Le chef",
  "nav.connect": "Visite et contact",
  "nav.order": "Commander",
  "pts": "pts",
  "lang.label": "Langue",
  "hero.rating": "★ 4,5 (715+ avis)",
  "hero.location": "Windsor, Ontario • Depuis 1981",
  "hero.title": "Le vrai biryani dum de Chennai, préparé frais chaque jour.",
  "hero.desc":
    "Bienvenue chez <strong>Adel's Biryani House</strong>, sur Ottawa Street. Sous la direction du chef Adel (<em>« Adel The Biryani Man »</em>), nous cuisons lentement des biryanis au basmati parfumé, des entrées du sud de l'Inde et notre fameux Bread Halwa, faits maison — jamais congelés, jamais réchauffés.",
  "hero.cta1": "Commander en ligne et gagner des points",
  "hero.cta2": "Réserver une table",
  "hero.metric1": "Biryanis signature",
  "hero.metric2": "Repas typique",
  "hero.metric3": "Récompenses en ligne",
  "hero.caption": "Sur place • Emporter • Traiteur",
  "hero.flyer": "Voir le dépliant",
  "hero.chefBubble": "Bienvenue, mon ami! La marmite est prête.",
  "ribbon.noFridge": "Sans frigo",
  "ribbon.noFreezer": "Sans congélateur",
  "ribbon.fresh": "Cuit frais chaque jour",
  "ribbon.since": "Style Chennai depuis 1981",
  "ribbon.windsor": "Windsor, Ontario",
  "ribbon.services": "Sur place • Emporter • Traiteur",
  "welcome.bubble": "Vanakkam! Entrez, asseyez-vous — je vous apporte le biryani moi-même.",
  "welcome.eyebrow": "Un mot de bienvenue du chef Adel",
  "welcome.title": "Prenez place — <em>vous êtes de la famille.</em>",
  "welcome.p1":
    "Je suis Adel. Depuis plus de quarante ans, je me lève avant le soleil pour torréfier les épices entières, mariner à la main et sceller chaque marmite de biryani dum à l'ancienne, comme à Chennai. Passez la porte : l'odeur vous accueille en premier — riz au safran, feuilles de curry et masala mijoté.",
  "welcome.p2":
    "Rien ne passe la nuit ici. Pas de frigo, pas de congélateur. Chaque assiette est préparée pour vous, le jour même. Si c'est votre première visite, dites-le-moi — je vous conseille le biryani Chicken 65 et je termine avec un Bread Halwa tiède.",
  "welcome.signRole": "— The Biryani Man",
  "welcome.cta1": "Voir le menu et commander",
  "welcome.cta2": "Réserver votre table",
  "specials.eyebrow": "Chaque vendredi • Lot frais limité",
  "specials.title": "Les spécialités du vendredi",
  "specials.intro":
    "Préparées en petits lots chaque vendredi avec un masala thokku de Chennai mijoté, des épices entières et du riz basmati vapeur servi avec un œuf dur.",
  "specials.item1": "Biryani thokku au poulet avec œuf",
  "specials.item1Desc":
    "Masala thokku de poulet épicé mijoté, plié dans un riz basmati dum parfumé, avec œuf.",
  "specials.item2": "Biryani thokku au poulet et poivre, avec œuf",
  "specials.item2Desc":
    "Poulet rôti au poivre noir concassé, superposé à un biryani dum au safran, avec œuf.",
  "specials.add": "+ Ajouter",
  "menu.eyebrow": "100 % frais chaque jour • Zéro congélateur",
  "menu.title": "Menu du restaurant",
  "menu.intro":
    "Choisissez une catégorie et une portion pour ajouter des plats à votre commande et gagner des points de fidélité.",
  "menu.tabAll": "Tous les plats",
  "menu.tabBiryani": "Biryanis",
  "menu.tabStarters": "Entrées et currys",
  "menu.tabIndo": "Indo-chinois",
  "menu.tabCombos": "Combos",
  "menu.tabTrays": "Plateaux festifs",
  "menu.tabDrinks": "Boissons et desserts",
  "menu.search": "Rechercher un plat (mouton, pakoda, halwa)...",
  "menu.scrollHint":
    "Faites défiler la liste pour voir tous les plats, ou filtrez par catégorie ci-dessus.",
  "reserve.eyebrow": "Expérience sur place • 900 Ottawa St",
  "reserve.title": "Réservez votre table",
  "reserve.desc":
    "Venez déguster un biryani dum de Chennai fraîchement cuit, servi chaud à votre table. Réservez pour un dîner en famille, les spécialités du vendredi ou une fête — et gagnez <strong>+50 points de récompense</strong> en réservant en ligne.",
  "reserve.h1t": "Ouvert tous les jours",
  "reserve.h1s": "12 h – 23 h 30",
  "reserve.h2t": "Confirmation immédiate",
  "reserve.h2s": "Aucun prépaiement",
  "reserve.h3t": "Idéal en groupe",
  "reserve.h3s": "Jusqu'à 12 personnes et plus, avec banquettes familiales",
  "reserve.date": "Date",
  "reserve.time": "Heure",
  "reserve.t1": "12 h 30 (déjeuner)",
  "reserve.t2": "13 h 30 (déjeuner)",
  "reserve.t3": "17 h 30 (dîner tôt)",
  "reserve.t4": "19 h (dîner)",
  "reserve.t5": "20 h (dîner)",
  "reserve.t6": "21 h (dîner tard)",
  "reserve.t7": "22 h (soirée)",
  "reserve.partySize": "Nombre de personnes",
  "reserve.g2": "2 personnes",
  "reserve.g3": "3 personnes",
  "reserve.g4": "4 personnes",
  "reserve.g6": "6 personnes",
  "reserve.g8": "8 personnes",
  "reserve.g10": "10 personnes et plus (groupe)",
  "reserve.seating": "Préférence de place",
  "reserve.s1": "Salle principale",
  "reserve.s2": "Banquette familiale",
  "reserve.s3": "Table près de la fenêtre",
  "reserve.name": "Nom complet",
  "reserve.namePh": "Votre nom",
  "reserve.phone": "Téléphone",
  "reserve.notes": "Demandes spéciales (facultatif)",
  "reserve.notesPh": "Chaise haute, moins épicé, dessert d'anniversaire...",
  "reserve.submit": "Confirmer la réservation (+50 pts)",
  "reserve.badge": "✓ Table réservée",
  "reserve.confirmTitle": "Nous avons hâte de vous recevoir!",
  "reserve.ref": "Référence :",
  "reserve.again": "Faire une autre réservation",
  "rewards.eyebrow": "Programme de fidélité d'Adel",
  "rewards.title": "Gagnez des récompenses à chaque commande en ligne",
  "rewards.desc":
    "Gagnez <strong>10 points par 1 $ CAD</strong> dépensé en ligne. Échangez vos points au paiement contre un Bread Halwa, un lassi à la mangue, une réduction ou un biryani au poulet gratuit.",
  "rewards.perk1t": "Bread Halwa gratuit (2 oz)",
  "rewards.perk1s": "Dessert caramélisé de Chennai au ghee et aux noix de cajou",
  "rewards.perk2t": "Lassi à la mangue gratuit",
  "rewards.perk2s": "Boisson fraîche au yogourt et à la mangue Alphonso",
  "rewards.perk3t": "5,00 $ de réduction",
  "rewards.perk3s": "Réduction appliquée dans votre panier",
  "rewards.perk4t": "Biryani au poulet régulier gratuit",
  "rewards.perk4s": "Notre biryani dum signature au basmati, offert",
  "rewards.kicker": "CARTE DE RÉCOMPENSES NUMÉRIQUE",
  "rewards.pointsLabel": "POINTS DISPONIBLES",
  "rewards.passLabel": "Personnalisez votre carte",
  "rewards.passPh": "Votre nom ou courriel",
  "rewards.save": "Enregistrer",
  "chef.eyebrow": "Le chef",
  "chef.title": "Le chef Adel — « Adel The Biryani Man »",
  "chef.p1":
    "Ses racines culinaires remontent à <strong>1981</strong>. Le chef Adel a fait d'<strong>Adel's Biryani House</strong>, au 900 Ottawa Street, une institution aimée de Windsor. Fier de porter la feuille d'érable canadienne sur sa veste, il apporte la vraie cuisson dum de Chennai aux tables de l'Ontario.",
  "chef.p2":
    "Chaque marmite est préparée selon une règle stricte : <strong>ni frigo, ni congélateur</strong>. Viandes marinées du jour, épices torréfiées à la main et riz basmati vieilli, scellés et cuits à la vapeur chaque jour jusqu'à 23 h 30.",
  "chef.c1t": "Depuis 1981",
  "chef.c1s": "Recette traditionnelle",
  "chef.c2t": "Note 4,5 ★",
  "chef.c2s": "715+ avis",
  "chef.c3t": "100 % frais",
  "chef.c3s": "Cuit chaque jour",
  "connect.eyebrow": "Suivez-nous et commandez",
  "connect.title": "Venez nous voir et restez en contact",
  "connect.intro":
    "Mangez sur place sur Ottawa Street, suivez-nous sur les réseaux ou commandez chez votre livreur préféré.",
  "connect.fbDesc": "Spéciaux du vendredi, annonces de traiteur et nouvelles de Windsor.",
  "connect.fbLink": "Suivre sur Facebook →",
  "connect.igDesc": "Marmites tout juste ouvertes, Chicken 65 croustillant et vidéos de Bread Halwa.",
  "connect.igLink": "Suivre sur Instagram →",
  "connect.ueDesc": "Livraison rapide partout à Windsor, directement du 900 Ottawa St.",
  "connect.ueLink": "Commander sur Uber Eats →",
  "connect.ddDesc": "Commandez repas, combos et plateaux familiaux avec DoorDash ou SkipTheDishes.",
  "connect.ddLink": "Commander sur DoorDash →",
  "connect.hours":
    '<strong>Heures :</strong> Tous les jours de 12 h à 23 h 30 &nbsp;•&nbsp; <strong>Téléphone :</strong> <a href="tel:2265066901">(226) 506-6901</a>',
  "connect.services": "<strong>Services :</strong> Sur place • Emporter • Plateaux et traiteur",
  "connect.directions": "Itinéraire",
  "connect.reviews": "Avis Google (4,5 ★)",
  "connect.shareTitle": "Partagez avec vos amis",
  "connect.shareDesc": "Invitez vos amis de Windsor à goûter un vrai biryani dum de Chennai.",
  "connect.copy": "Copier le lien",
  "cart.title": "Votre commande en ligne",
  "cart.sub": "Gagnez 10 points par 1 $ CAD",
  "cart.pickup": "Ramassage (900 Ottawa St)",
  "cart.delivery": "Livraison locale",
  "cart.redeem": "Échanger des points",
  "cart.ptsAvail": "pts disponibles",
  "cart.savePts": "Garder mes points pour plus tard",
  "cart.rw1": "100 pts → Bread Halwa gratuit (-1,00 $)",
  "cart.rw2": "250 pts → Lassi à la mangue gratuit (-3,00 $)",
  "cart.rw3": "500 pts → 5,00 $ de réduction (-5,00 $)",
  "cart.rw4": "1 000 pts → Biryani au poulet gratuit (-6,00 $)",
  "cart.subtotal": "Sous-total",
  "cart.discount": "Réduction fidélité",
  "cart.tax": "TVH (13 % ON)",
  "cart.total": "Total (CAD)",
  "cart.earn": "Vous gagnerez",
  "cart.earnSuffix": "sur cette commande",
  "cart.checkout": "Passer la commande"
};

// Dynamic messages used by app.js
const MSG = {
  en: {
    "toast.added": "Added {name} ({variant}) to your order.",
    "toast.needReward": "You need {cost} pts to redeem that reward.",
    "toast.orderPlaced": "Order placed for {type}! You earned +{earned} Rewards pts.",
    "toast.passSaved": "Rewards pass saved for {name}.",
    "toast.bonus": "+100 Rewards Points added!",
    "toast.copied": "Link copied to clipboard!",
    "toast.share": "Share Adel's Biryani House: 900 Ottawa St, Windsor, ON!",
    "toast.needItems": "Add items to your cart before placing an order.",
    "toast.reserved": "Table reserved! +50 Rewards Points added to your pass.",
    "confirm.summary": "Reserved for {name} ({guests}, {seating}) on {date} at {time} at 900 Ottawa Street, Windsor.",
    "tier.silver": "Silver Spice",
    "tier.gold": "Gold Dum",
    "tier.platinum": "Platinum Biryani Man",
    "tier.toGold": "{n} pts to Gold Dum Tier",
    "tier.toPlatinum": "{n} pts to Platinum Biryani Man",
    "tier.top": "Top Tier Unlocked • VIP Rewards",
    "empty.title": "Your order is empty",
    "empty.text": "Add Chennai-style biryanis, starters, or Bread Halwa to start earning rewards.",
    "menu.empty": 'No dishes matched "<strong>{q}</strong>". Try another keyword or select "All Dishes".',
    "cart.earnPts": "{n} pts",
    "cart.emptyRow": "No dishes matched",
    "type.pickup": "pickup",
    "type.delivery": "local delivery",
    "guest.default": "Guest Foodie",
    "bonus.claimed": "✓ 100 Social Connect Bonus Claimed",
    "bonus.claim": "+ Claim 100 Social Connect Bonus",
    "unit.pts": "pts"
  },
  fr: {
    "toast.added": "Ajouté : {name} ({variant}).",
    "toast.needReward": "Il vous faut {cost} pts pour cette récompense.",
    "toast.orderPlaced": "Commande passée pour {type}! Vous avez gagné +{earned} points.",
    "toast.passSaved": "Carte de récompenses enregistrée pour {name}.",
    "toast.bonus": "+100 points de récompense ajoutés!",
    "toast.copied": "Lien copié!",
    "toast.share": "Partagez Adel's Biryani House : 900 Ottawa St, Windsor, ON!",
    "toast.needItems": "Ajoutez des plats avant de passer la commande.",
    "toast.reserved": "Table réservée! +50 points ajoutés à votre carte.",
    "confirm.summary": "Réservé pour {name} ({guests}, {seating}) le {date} à {time}, au 900 Ottawa Street, Windsor.",
    "tier.silver": "Épice argent",
    "tier.gold": "Dum or",
    "tier.platinum": "Platine Biryani Man",
    "tier.toGold": "{n} pts avant le niveau Dum or",
    "tier.toPlatinum": "{n} pts avant Platine Biryani Man",
    "tier.top": "Niveau suprême débloqué • Récompenses VIP",
    "empty.title": "Votre commande est vide",
    "empty.text": "Ajoutez un biryani de Chennai, une entrée ou un Bread Halwa pour gagner des récompenses.",
    "menu.empty": 'Aucun plat ne correspond à « <strong>{q}</strong> ». Essayez un autre mot ou « Tous les plats ».',
    "cart.earnPts": "{n} pts",
    "cart.emptyRow": "Aucun plat",
    "type.pickup": "le ramassage",
    "type.delivery": "la livraison locale",
    "guest.default": "Client Gourmand",
    "bonus.claimed": "✓ Bonus social de 100 pts réclamé",
    "bonus.claim": "+ Réclamer 100 points bonus",
    "unit.pts": "pts"
  }
};

// Menu content in French
const DISH_FR = {
  "chicken-biryani": {
    n: "Biryani au poulet (riz basmati)",
    d: "Vrai biryani dum de Chennai, couches de poulet épicé et de basmati au safran."
  },
  "mutton-biryani": {
    n: "Biryani au mouton (riz basmati)",
    d: "Chèvre avec os, mijotée avec des épices entières de Chennai et du riz basmati parfumé."
  },
  "chicken-65-biryani": {
    n: "Biryani Chicken 65",
    d: "Poulet 65 croustillant et épicé du sud de l'Inde, servi sur un biryani dum parfumé."
  },
  "gongura-biryani": {
    n: "Biryani au poulet gongura",
    d: "Masala d'oseille acidulé, mélangé à du poulet tendre et du basmati cuit à la vapeur."
  },
  "beef-kabsa-biryani": {
    n: "Biryani kabsa au bœuf",
    d: "Bœuf épicé mijoté, superposé à un riz basmati parfumé arabo-sud-indien."
  },
  "goat-paya": {
    n: "Pieds de chèvre (paya)",
    d: "Bouillon de pieds de chèvre épicé, mijoté longtemps — riche et réconfortant."
  },
  haleem: {
    n: "Haleem",
    d: "Blé, lentilles et viande tendre mijotés en velouté, garnis d'oignons frits et de ghee."
  },
  "pepper-chicken": {
    n: "Poulet au poivre",
    d: "Poulet désossé rôti à la poêle, enrobé de poivre noir concassé et de feuilles de curry."
  },
  "chicken-pakoda": {
    n: "Pakoda au poulet du sud de l'Inde",
    d: "Bouchées de poulet croustillantes et dorées, aux feuilles de curry et aux épices."
  },
  "butter-chicken": {
    n: "Poulet au beurre",
    d: "Sauce crémeuse tomate-beurre, légèrement épicée, avec du poulet tandoori tendre."
  },
  "tandoori-chicken": {
    n: "Poulet tandoori (quart)",
    d: "Quart de poulet mariné au yogourt et aux épices, grillé au charbon, avec oignons et citron."
  },
  "chili-paneer": {
    n: "Paneer au piment",
    d: "Dés de fromage paneer croustillants, sautés avec poivrons, ail et glaçage pimenté."
  },
  "beef-nihari": {
    n: "Nihari au jarret de bœuf",
    d: "Jarret de bœuf mijoté toute la nuit avec des épices entières."
  },
  "chicken-fried-rice": {
    n: "Riz frit au poulet",
    d: "Riz basmati sauté au wok avec poulet tendre, légumes croquants et épices de rue."
  },
  "szechuan-noodles": {
    n: "Nouilles poulet Sichuan",
    d: "Nouilles sautées au wok, poulet effiloché, chou et sauce Sichuan maison."
  },
  combos: {
    n: "Combos repas biryani",
    d: "Servis avec raita. Passez au format moyen (+2 $) ou grand (+4 $)."
  },
  "tray-chicken": {
    n: "Plateau festif de biryani au poulet",
    d: "Plateau traiteur cuit du jour pour les familles, les fêtes et les bureaux."
  },
  "tray-mutton": {
    n: "Plateau festif de biryani au mouton",
    d: "Généreux plateau de biryani dum au mouton, préparé à la commande."
  },
  "tray-chicken65": {
    n: "Plateau de biryani Chicken 65",
    d: "Biryani Chicken 65 qui plaît à tous, en demi-plateau ou plateau complet."
  },
  "bread-halwa": {
    n: "Bread Halwa",
    d: "Dessert caramélisé signature de Chennai au ghee, noix de cajou et cardamome."
  },
  "mango-lassi": {
    n: "Lassi à la mangue",
    d: "Smoothie frais et crémeux à la mangue Alphonso et au yogourt."
  },
  "gulab-jamun": {
    n: "Gulab Jamun",
    d: "Beignets de lait dorés et tièdes, imbibés de sirop à la rose et à la cardamome."
  },
  "kaju-katli": {
    n: "Kaju Katli",
    d: "Losanges de fudge à la noix de cajou, fondants en bouche."
  },
  "soft-drinks": {
    n: "Boissons gazeuses (Coke / Sprite / Soda)",
    d: "Boissons gazeuses bien fraîches, en canette ou en bouteille."
  }
};

const SPECIAL_FR = {
  "friday-chicken-thokku": "Biryani thokku au poulet avec œuf",
  "friday-pepper-thokku": "Biryani thokku au poulet et poivre, avec œuf"
};

const CATEGORY_FR = {
  biryani: "Biryani signature",
  starters: "Entrées et currys",
  indo: "Indo-chinois",
  combos: "Combos avantage",
  trays: "Plateaux festifs",
  drinks: "Boissons et desserts"
};

const VARIANT_FR = {
  Regular: "Régulier",
  Medium: "Moyen",
  Large: "Grand",
  "With 2 Parotta Combo": "Avec combo 2 parotta",
  "With Egg": "Avec œuf",
  Quarter: "Quart",
  Single: "Unité",
  "2 Pieces": "2 morceaux",
  "5-Serve Tray": "Plateau 5 portions",
  "10-Serve Tray": "Plateau 10 portions",
  "Half Tray": "Demi-plateau",
  "Full Tray": "Plateau complet",
  "16 oz Cup": "Tasse 16 oz",
  "355 ml Can": "Canette 355 ml",
  "710 ml Bottle": "Bouteille 710 ml",
  "Combo 1 (Regular)": "Combo 1 (régulier)",
  "Combo 2 (Regular)": "Combo 2 (régulier)",
  "Combo 3 (Regular)": "Combo 3 (régulier)",
  "Combo 1 (Medium)": "Combo 1 (moyen)",
  "Combo 1 (Large)": "Combo 1 (grand)",
  "Friday Special": "Spécial du vendredi"
};

function getLang() {
  try {
    return localStorage.getItem(LANG_KEY) === "fr" ? "fr" : "en";
  } catch (_) {
    return "en";
  }
}

// Static string for JavaScript-rendered content
function tr(key, fallback) {
  if (getLang() !== "fr") return fallback;
  return FR[key] !== undefined ? FR[key] : fallback;
}

// Formatted message with {placeholders}
function tf(key, vars) {
  const lang = getLang();
  const tpl = MSG[lang][key] !== undefined ? MSG[lang][key] : MSG.en[key];
  if (tpl === undefined) return "";
  return tpl.replace(/\{(\w+)\}/g, (_, name) => (vars && vars[name] !== undefined ? vars[name] : ""));
}

function trVariant(label) {
  if (getLang() !== "fr") return label;
  return VARIANT_FR[label] || label;
}

function trCategory(item) {
  if (getLang() !== "fr") return item.categoryLabel;
  return CATEGORY_FR[item.category] || item.categoryLabel;
}

function trDishName(item) {
  if (getLang() !== "fr") return item.name;
  return (DISH_FR[item.id] && DISH_FR[item.id].n) || item.name;
}

function trDishDesc(item) {
  if (getLang() !== "fr") return item.description;
  return (DISH_FR[item.id] && DISH_FR[item.id].d) || item.description;
}

function trSpecialName(id, fallback) {
  if (getLang() !== "fr") return fallback;
  return SPECIAL_FR[id] || fallback;
}

function applyLanguage(lang) {
  const isFr = lang === "fr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    if (el.dataset.enText === undefined) el.dataset.enText = el.textContent;
    const value = isFr ? FR[el.dataset.i18n] : undefined;
    el.textContent = value !== undefined ? value : el.dataset.enText;
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    if (el.dataset.enHtml === undefined) el.dataset.enHtml = el.innerHTML;
    const value = isFr ? FR[el.dataset.i18nHtml] : undefined;
    el.innerHTML = value !== undefined ? value : el.dataset.enHtml;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    if (el.dataset.enPlaceholder === undefined) el.dataset.enPlaceholder = el.getAttribute("placeholder") || "";
    const value = isFr ? FR[el.dataset.i18nPlaceholder] : undefined;
    el.setAttribute("placeholder", value !== undefined ? value : el.dataset.enPlaceholder);
  });

  if (document.body.dataset.enTitle === undefined) document.body.dataset.enTitle = document.title;
  document.title = isFr ? FR["meta.title"] : document.body.dataset.enTitle;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    if (metaDesc.dataset.enContent === undefined) metaDesc.dataset.enContent = metaDesc.getAttribute("content") || "";
    metaDesc.setAttribute("content", isFr ? FR["meta.desc"] : metaDesc.dataset.enContent);
  }

  document.documentElement.lang = lang;

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  });

  document.dispatchEvent(new CustomEvent("languagechange", { detail: { lang } }));
}

function setLanguage(lang) {
  try {
    localStorage.setItem(LANG_KEY, lang === "fr" ? "fr" : "en");
  } catch (_) {}
  applyLanguage(lang);
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });
  applyLanguage(getLang());
});
