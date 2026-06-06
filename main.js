// ==========================================================================
// DATABASE OF PRODUCTS (Using local Recursos folder)
// ==========================================================================
const PRODUCTS = [
  {
    id: 1,
    title: "Tote Denim Universitaria",
    category: "universidad",
    badge: "Recomendado",
    price: 39.99,
    image: "/Recursos/Cartera1.png",
    desc: "Asas de mezclilla resistente y bolsillo frontal upcycled. Diseñado especialmente para estudiantes con espacio para tabletas y cuadernos."
  },
  {
    id: 2,
    title: "Tote Flora Silvestre",
    category: "universidad",
    badge: "Hecho a Mano",
    price: 45.00,
    image: "/Recursos/Cartera2.png",
    desc: "Bordes verdes y hermosos apliques florales tejidos. Un toque artesanal y fresco para llevar a tus clases o salidas informales."
  },
  {
    id: 3,
    title: "Maletín Ejecutivo Yute",
    category: "oficina",
    badge: "Elegante",
    price: 49.99,
    image: "/Recursos/Cartera3.png",
    desc: "Estructura semirrígida con asas reforzadas en cuero vegano. Compartimento acolchado apto para laptops de hasta 15 pulgadas."
  },
  {
    id: 4,
    title: "Sling Urban Yute",
    category: "universidad",
    badge: "Novedad",
    price: 34.99,
    image: "/Recursos/Cartera4.png",
    desc: "Práctica bandolera ajustable con forro interno impermeable. Ideal para quienes se desplazan constantemente en el campus."
  },
  {
    id: 5,
    title: "Clutch Minimalista",
    category: "oficina",
    badge: "Edición Limitada",
    price: 29.99,
    image: "/Recursos/Cartera5.png",
    desc: "Un sobre compacto y sofisticado de yute natural con costuras invisibles. Aporta un aire eco-chic a tus reuniones de negocios."
  },
  {
    id: 6,
    title: "Tote Oficina Expandible",
    category: "oficina",
    badge: "Alta Capacidad",
    price: 55.00,
    image: "/Recursos/Cartera6.png",
    desc: "Laterales con cremallera para ajustar el tamaño. Múltiples separadores internos para organizar agendas, termos y almuerzo."
  },
  {
    id: 7,
    title: "Cartera Básica Universitaria",
    category: "universidad",
    badge: "Básico",
    price: 25.90,
    image: "/Recursos/Cartera7.png",
    desc: "Diseño clásico de yute crudo de alta densidad. Resiste hasta 10 kg de peso continuos, ideal para libros pesados."
  }
];

// ==========================================================================
// STATE MANAGEMENT
// ==========================================================================
let cart = [];
let customizerState = {
  style: "denim",
  img: "/Recursos/Cartera1.png",
  patch: "leaf",
  monogramText: "Y.D",
  monogramColor: "#1f2d1d",
  price: 45.00
};

// ==========================================================================
// APP INITIALIZATION & SELECTORS
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  renderCatalog("all");
  initNavbarScroll();
  initCartListeners();
  initCustomizerListeners();
  initCheckoutListeners();
  initEcoStatsObserver();
  initMobileMenu();
});

// Mobile menu toggle
function initMobileMenu() {
  const toggle = document.getElementById("mobile-menu-toggle");
  const menu = document.getElementById("nav-menu");
  
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      menu.classList.toggle("open");
      const icon = toggle.querySelector("i");
      if (menu.classList.contains("open")) {
        icon.className = "fa-solid fa-xmark";
      } else {
        icon.className = "fa-solid fa-bars";
      }
    });

    // Close when clicking links
    menu.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        menu.classList.remove("open");
        toggle.querySelector("i").className = "fa-solid fa-bars";
      });
    });
  }
}

// Navbar scroll response
function initNavbarScroll() {
  const navbar = document.getElementById("main-navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
    highlightNavLink();
  });
}

// Highlight active section link on scroll
function highlightNavLink() {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");
  
  let currentId = "hero";
  sections.forEach(sec => {
    const secTop = sec.offsetTop - 120;
    if (window.scrollY >= secTop) {
      currentId = sec.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${currentId}`) {
      link.classList.add("active");
    }
  });
}

// ==========================================================================
// CATALOG ENGINE
// ==========================================================================
function renderCatalog(filter = "all") {
  const grid = document.getElementById("products-grid");
  if (!grid) return;
  
  grid.innerHTML = "";
  
  const filtered = filter === "all" 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === filter);
    
  filtered.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
      <div class="product-image-container">
        <img src="${p.image}" alt="${p.title}" class="product-img">
        <div class="product-quick-view" data-id="${p.id}">
          <i class="fa-solid fa-magnifying-glass"></i> Vista Rápida
        </div>
      </div>
      <div class="product-info">
        <h3 class="product-title">${p.title}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="product-footer">
          <span class="product-price">$${p.price.toFixed(2)}</span>
          <div class="product-actions">
            <button class="quick-cart-btn" data-id="${p.id}" title="Añadir al carrito">
              <i class="fa-solid fa-cart-plus"></i>
            </button>
            <button class="buy-now-btn" data-id="${p.id}">Comprar ya</button>
          </div>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  // Attach dynamic event listeners to catalog buttons
  grid.querySelectorAll(".quick-cart-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const id = parseInt(btn.dataset.id);
      addToCart(id);
    });
  });

  grid.querySelectorAll(".buy-now-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const id = parseInt(btn.dataset.id);
      addToCart(id, false); // Add without opening cart drawer
      openCheckout();
    });
  });

  grid.querySelectorAll(".product-quick-view").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      showQuickView(id);
    });
  });
}

// Hook up category filter buttons
const filterContainer = document.getElementById("catalog-filters");
if (filterContainer) {
  filterContainer.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      filterContainer.querySelector(".filter-btn.active").classList.remove("active");
      btn.classList.add("active");
      renderCatalog(btn.dataset.filter);
    });
  });
}

// Quick View simulation (scrolls to customizer or shows mock alert for detail)
function showQuickView(productId) {
  const p = PRODUCTS.find(prod => prod.id === productId);
  if (p) {
    // If it's Cartera 1 or 2, we load it into customizer and scroll
    if (productId <= 3) {
      const option = document.querySelector(`.option-btn[data-img="${p.image}"]`);
      if (option) {
        option.click();
        document.getElementById("personalizador").scrollIntoView({ behavior: "smooth" });
      }
    } else {
      // Just highlight product with temporary styling
      const cards = document.querySelectorAll(".product-card");
      cards.forEach(c => {
        if (c.querySelector(`.product-title`).textContent === p.title) {
          c.style.transform = "scale(1.05)";
          c.style.borderColor = "var(--accent)";
          setTimeout(() => {
            c.style.transform = "";
            c.style.borderColor = "";
          }, 1500);
        }
      });
      document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
    }
  }
}

// ==========================================================================
// SHOPPING CART ENGINE
// ==========================================================================
function initCartListeners() {
  const openBtn = document.getElementById("open-cart-btn");
  const closeBtn = document.getElementById("close-cart-btn");
  const overlay = document.getElementById("cart-overlay");
  const continueBtn = document.getElementById("continue-shopping-btn");
  const proceedBtn = document.getElementById("proceed-to-checkout-btn");

  if (openBtn) openBtn.addEventListener("click", openCart);
  if (closeBtn) closeBtn.addEventListener("click", closeCart);
  if (overlay) overlay.addEventListener("click", closeCart);
  if (continueBtn) continueBtn.addEventListener("click", closeCart);
  if (proceedBtn) {
    proceedBtn.addEventListener("click", () => {
      closeCart();
      openCheckout();
    });
  }
}

function openCart() {
  document.getElementById("cart-drawer").classList.add("open");
}

function closeCart() {
  document.getElementById("cart-drawer").classList.remove("open");
}

function addToCart(productId, openDrawer = true) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId && !item.isCustom);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      isCustom: false,
      quantity: 1
    });
  }

  updateCartUI();
  
  if (openDrawer) {
    openCart();
  } else {
    // Animate badge
    const badge = document.getElementById("cart-badge-count");
    badge.style.transform = "scale(1.4)";
    setTimeout(() => { badge.style.transform = ""; }, 300);
  }
}

function addCustomItemToCart(customItem) {
  // Generate random custom id
  const customId = `custom-${Date.now()}`;
  cart.push({
    id: customId,
    title: customItem.title,
    price: customItem.price,
    image: customItem.image,
    isCustom: true,
    meta: customItem.meta,
    quantity: 1
  });

  updateCartUI();
  openCart();
}

function updateCartUI() {
  const container = document.getElementById("cart-items-container");
  const badgeCount = document.getElementById("cart-badge-count");
  const subtotalLabel = document.getElementById("cart-subtotal");
  const totalLabel = document.getElementById("cart-total");
  
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty-state">
        <i class="fa-solid fa-bag-shopping"></i>
        <p>Tu carrito está vacío. ¡Elige un diseño sustentable para comenzar!</p>
      </div>
    `;
    badgeCount.textContent = "0";
    subtotalLabel.textContent = "$0.00";
    totalLabel.textContent = "$0.00";
    return;
  }

  container.innerHTML = "";
  let subtotal = 0;
  let totalQty = 0;

  cart.forEach(item => {
    subtotal += item.price * item.quantity;
    totalQty += item.quantity;

    const itemRow = document.createElement("div");
    itemRow.className = "cart-item";
    
    // Build metadata text for custom items
    let metaText = "";
    if (item.isCustom && item.meta) {
      metaText = `<div class="cart-item-meta">${item.meta}</div>`;
    }

    itemRow.innerHTML = `
      <div class="cart-item-img-container">
        <img src="${item.image}" alt="${item.title}">
      </div>
      <div class="cart-item-info">
        <h4 class="cart-item-title">${item.title}</h4>
        ${metaText}
        <span class="cart-item-price">$${item.price.toFixed(2)}</span>
      </div>
      <div class="cart-item-actions">
        <div class="cart-qty-ctrl">
          <button class="cart-qty-btn decrease-qty" data-id="${item.id}">-</button>
          <span class="cart-qty-val">${item.quantity}</span>
          <button class="cart-qty-btn increase-qty" data-id="${item.id}">+</button>
        </div>
        <button class="cart-item-remove" data-id="${item.id}">
          <i class="fa-solid fa-trash"></i> Eliminar
        </button>
      </div>
    `;
    container.appendChild(itemRow);
  });

  badgeCount.textContent = totalQty;
  subtotalLabel.textContent = `$${subtotal.toFixed(2)}`;
  totalLabel.textContent = `$${subtotal.toFixed(2)}`;

  // Attach event handlers for cart item actions
  container.querySelectorAll(".increase-qty").forEach(btn => {
    btn.addEventListener("click", () => {
      modifyQty(btn.dataset.id, 1);
    });
  });

  container.querySelectorAll(".decrease-qty").forEach(btn => {
    btn.addEventListener("click", () => {
      modifyQty(btn.dataset.id, -1);
    });
  });

  container.querySelectorAll(".cart-item-remove").forEach(btn => {
    btn.addEventListener("click", () => {
      removeItem(btn.dataset.id);
    });
  });
}

function modifyQty(itemId, amount) {
  const item = cart.find(i => i.id == itemId);
  if (!item) return;

  item.quantity += amount;
  if (item.quantity <= 0) {
    removeItem(itemId);
  } else {
    updateCartUI();
  }
}

function removeItem(itemId) {
  cart = cart.filter(i => i.id != itemId);
  updateCartUI();
}

// ==========================================================================
// INTERACTIVE CUSTOMIZER ENGINE
// ==========================================================================
function initCustomizerListeners() {
  const detailButtons = document.querySelectorAll("#custom-details .option-btn");
  const patchButtons = document.querySelectorAll("#custom-patches .option-btn");
  const monogramInput = document.getElementById("monogram-input");
  const monogramColors = document.querySelectorAll("#monogram-colors .color-dot");
  const addBtn = document.getElementById("add-custom-to-cart");

  // Handle Detail selection (Asa changes base canvas image)
  detailButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelector("#custom-details .option-btn.active").classList.remove("active");
      btn.classList.add("active");
      
      customizerState.style = btn.dataset.style;
      customizerState.img = btn.dataset.img;
      
      // Update canvas image
      const canvasImg = document.getElementById("canvas-base-img");
      if (canvasImg) canvasImg.src = customizerState.img;
    });
  });

  // Handle Patch selection
  patchButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelector("#custom-patches .option-btn.active").classList.remove("active");
      btn.classList.add("active");
      
      customizerState.patch = btn.dataset.patch;
      updateCanvasPatch();
    });
  });

  // Handle Monogram text entry
  if (monogramInput) {
    monogramInput.addEventListener("input", (e) => {
      customizerState.monogramText = e.target.value.trim().toUpperCase();
      updateCanvasMonogram();
    });
  }

  // Handle Monogram Color selection
  monogramColors.forEach(dot => {
    dot.addEventListener("click", () => {
      document.querySelector("#monogram-colors .color-dot.active").classList.remove("active");
      dot.classList.add("active");
      
      customizerState.monogramColor = dot.dataset.color;
      updateCanvasMonogram();
    });
  });

  // Add customized item to cart
  if (addBtn) {
    addBtn.addEventListener("click", () => {
      const patchName = getPatchName(customizerState.patch);
      const styleName = getStyleName(customizerState.style);
      const initials = customizerState.monogramText ? `Iniciales: ${customizerState.monogramText}` : "Sin iniciales";
      
      const customItem = {
        title: `Cartera Yute Personalizada`,
        price: customizerState.price,
        image: customizerState.img,
        meta: `Detalle: ${styleName} | Parche: ${patchName} | ${initials}`
      };
      
      addCustomItemToCart(customItem);
      
      // Reset customizer text input
      if (monogramInput) monogramInput.value = "";
      customizerState.monogramText = "";
      updateCanvasMonogram();
    });
  }
  
  // Initial updates for customizer
  updateCanvasPatch();
  updateCanvasMonogram();
}

function updateCanvasPatch() {
  const patchElement = document.getElementById("canvas-patch");
  if (!patchElement) return;

  if (customizerState.patch === "none") {
    patchElement.style.display = "none";
  } else {
    patchElement.style.display = "flex";
    const icon = patchElement.querySelector("i");
    if (customizerState.patch === "leaf") {
      icon.className = "fa-solid fa-leaf";
      patchElement.style.color = "var(--primary)";
    } else if (customizerState.patch === "heart") {
      icon.className = "fa-solid fa-heart";
      patchElement.style.color = "var(--accent)";
    } else if (customizerState.patch === "star") {
      icon.className = "fa-solid fa-star";
      patchElement.style.color = "#d9b430";
    }
  }
}

function updateCanvasMonogram() {
  const monoElement = document.getElementById("canvas-monogram");
  if (!monoElement) return;

  if (customizerState.monogramText) {
    monoElement.style.display = "block";
    monoElement.textContent = customizerState.monogramText;
    monoElement.style.color = customizerState.monogramColor;
  } else {
    monoElement.style.display = "none";
  }
}

function getPatchName(code) {
  switch(code) {
    case "leaf": return "Hoja Bordada";
    case "heart": return "Corazón Denim";
    case "star": return "Estrella Textil";
    default: return "Sin Parche";
  }
}

function getStyleName(code) {
  switch(code) {
    case "denim": return "Asas Denim Reciclado";
    case "green": return "Asas Orgánicas Verdes";
    default: return "Asas Fibra Clásica";
  }
}

// ==========================================================================
// EXPRESS CHECKOUT & GATEWAY SIMULATOR
// ==========================================================================
function initCheckoutListeners() {
  const modal = document.getElementById("checkout-modal");
  const closeBtn = document.getElementById("close-checkout-btn");
  const form = document.getElementById("checkout-form");
  const autofillBtn = document.getElementById("autofill-card-btn");
  const cardInput = document.getElementById("checkout-card");
  const closeSuccessBtn = document.getElementById("close-success-btn");

  if (closeBtn) closeBtn.addEventListener("click", closeCheckout);
  if (closeSuccessBtn) closeSuccessBtn.addEventListener("click", closeCheckout);
  
  if (autofillBtn) {
    autofillBtn.addEventListener("click", () => {
      document.getElementById("checkout-email").value = "cliente.prueba@udla.edu.ec";
      document.getElementById("checkout-name").value = "Estudiante UDLA";
      cardInput.value = "4000 1234 5678 9010";
      document.getElementById("checkout-expiry").value = "12/28";
      document.getElementById("checkout-cvc").value = "123";
      
      // Trigger card brand icon update
      detectCardBrand("4000");
    });
  }

  // Card formatting handler (adds spaces every 4 digits)
  if (cardInput) {
    cardInput.addEventListener("input", (e) => {
      let val = e.target.value.replace(/\D/g, "");
      let formatted = "";
      for (let i = 0; i < val.length; i++) {
        if (i > 0 && i % 4 === 0) formatted += " ";
        formatted += val[i];
      }
      e.target.value = formatted;
      detectCardBrand(val);
    });
  }

  // Handle expiration format (MM/AA)
  const expiryInput = document.getElementById("checkout-expiry");
  if (expiryInput) {
    expiryInput.addEventListener("input", (e) => {
      let val = e.target.value.replace(/\D/g, "");
      if (val.length >= 2) {
        e.target.value = val.substring(0, 2) + "/" + val.substring(2, 4);
      } else {
        e.target.value = val;
      }
    });
  }

  // Form submit (Simulate transaction)
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      
      // Calculate payment total
      let subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
      
      // Hide form elements, show loader
      form.classList.add("hidden");
      document.getElementById("checkout-processing-state").classList.add("active");
      
      // Simulate network request (2 seconds)
      setTimeout(() => {
        // Complete transaction
        document.getElementById("checkout-processing-state").classList.remove("active");
        
        // Show success state
        const successState = document.getElementById("checkout-success-state");
        successState.classList.add("active");
        
        // Update receipt details
        document.getElementById("receipt-tx-code").textContent = `YT-${Math.floor(10000000 + Math.random() * 90000000)}`;
        const fullCardNum = cardInput.value;
        const last4 = fullCardNum.length >= 4 ? fullCardNum.slice(-4) : "9010";
        document.getElementById("receipt-card-last4").textContent = last4;
        document.getElementById("receipt-total-val").textContent = `$${subtotal.toFixed(2)}`;
        
        // Empty local cart
        cart = [];
        updateCartUI();
      }, 2200);
    });
  }
}

function detectCardBrand(digits) {
  const brandIcon = document.getElementById("card-brand-icon");
  if (!brandIcon) return;

  if (digits.startsWith("4")) {
    brandIcon.innerHTML = `<i class="fa-brands fa-cc-visa" style="color: #1a1f71;"></i>`;
  } else if (digits.startsWith("5")) {
    brandIcon.innerHTML = `<i class="fa-brands fa-cc-mastercard" style="color: #eb001b;"></i>`;
  } else {
    brandIcon.innerHTML = `<i class="fa-solid fa-credit-card"></i>`;
  }
}

function openCheckout() {
  if (cart.length === 0) {
    alert("Agrega al menos un producto al carrito antes de realizar la compra.");
    return;
  }
  
  const modal = document.getElementById("checkout-modal");
  const form = document.getElementById("checkout-form");
  const processing = document.getElementById("checkout-processing-state");
  const success = document.getElementById("checkout-success-state");
  const countLabel = document.getElementById("checkout-item-count");
  const totalLabel = document.getElementById("checkout-total-amount");
  const btnPrice = document.getElementById("payment-btn-price");
  
  // Calculate pricing
  let subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  let totalQty = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Set checkout price labels
  countLabel.textContent = totalQty;
  totalLabel.textContent = `$${subtotal.toFixed(2)}`;
  btnPrice.textContent = `$${subtotal.toFixed(2)}`;

  // Reset form states
  form.reset();
  form.classList.remove("hidden");
  processing.classList.remove("active");
  success.classList.remove("active");
  detectCardBrand("");

  modal.classList.add("open");
}

function closeCheckout() {
  document.getElementById("checkout-modal").classList.remove("open");
}

// ==========================================================================
// SCROLL COUNTER ANIMATION FOR ECO-STATS SECTION
// ==========================================================================
function initEcoStatsObserver() {
  const statSection = document.getElementById("impacto");
  if (!statSection) return;

  let hasAnimated = false;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasAnimated) {
        animateStats();
        hasAnimated = true;
      }
    });
  }, { threshold: 0.3 });

  observer.observe(statSection);
}

function animateStats() {
  const targets = [
    { elementId: "stat-bags", endValue: 5420, suffix: "+", duration: 1500 },
    { elementId: "stat-co2", endValue: 1240, suffix: " kg", duration: 1500 },
    { elementId: "stat-water", endValue: 85300, suffix: " L", duration: 1800 }
  ];

  targets.forEach(t => {
    const el = document.getElementById(t.elementId);
    if (!el) return;

    let start = 0;
    const end = t.endValue;
    const duration = t.duration;
    const startTime = performance.now();

    function updateCounter(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function outQuad
      const easedProgress = progress * (2 - progress);
      const currentVal = Math.floor(easedProgress * end);
      
      // Format big numbers with commas
      el.textContent = currentVal.toLocaleString() + t.suffix;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        el.textContent = end.toLocaleString() + t.suffix;
      }
    }

    requestAnimationFrame(updateCounter);
  });
}

// ==========================================================================
// NEWSLETTER NEWS FEEDBACK
// ==========================================================================
const newsletter = document.getElementById("newsletter-form");
if (newsletter) {
  newsletter.addEventListener("submit", (e) => {
    e.preventDefault();
    newsletter.querySelector("input").value = "";
    const successMsg = document.getElementById("newsletter-success");
    if (successMsg) {
      successMsg.style.display = "block";
      setTimeout(() => {
        successMsg.style.display = "none";
      }, 4000);
    }
  });
}
