/* ============================================
   MAIN.JS — Navigation, Cart Drawer,
   WhatsApp Utils, Announcement Bar, Animations
   Runs on ALL pages
   ============================================ */

/* --- Store Config --- */
const STORE = {
  name: "Maxistore",
  whatsapp: "2348012345678",
  email: "hello@maxistore.ng",
  address: "14 Rumuola Road, Port Harcourt, Rivers State",
  instagram: "https://instagram.com/maxistore.ng",
  tiktok: "https://tiktok.com/@maxistore"
};

window.STORE = STORE;

/* --- DOM refs --- */
const announcementBar = document.getElementById("announcement-bar");
const announcementClose = document.getElementById("announcement-close");
const nav = document.getElementById("nav");
const navToggle = document.getElementById("nav-toggle");
const navMobile = document.getElementById("nav-mobile");
const navSearchBtn = document.getElementById("nav-search-btn");
const navSearch = document.getElementById("nav-search");
const navSearchInput = document.getElementById("nav-search-input");
const navSearchClose = document.getElementById("nav-search-close");
const cartBtn = document.getElementById("cart-btn");
const cartOverlay = document.getElementById("cart-overlay");
const cartDrawer = document.getElementById("cart-drawer");
const cartClose = document.getElementById("cart-close");
const cartCount = document.getElementById("cart-count");
const cartItemsContainer = document.getElementById("cart-items");
const cartEmpty = document.getElementById("cart-empty");
const cartTotalAmount = document.getElementById("cart-total-amount");
const cartWhatsappBtn = document.getElementById("cart-whatsapp-btn");
const cartContinue = document.getElementById("cart-continue");

/* --- Announcement Bar --- */
function getMainContent() {
  return document.querySelector(".main-content");
}

function initAnnouncement() {
  if (!announcementBar) return;
  const dismissed = sessionStorage.getItem("maxistore_announcement_dismissed");
  if (dismissed === "true") {
    announcementBar.style.display = "none";
    const main = getMainContent();
    if (main) main.classList.add("main-content--no-announcement");
  } else {
    announcementBar.classList.add("visible");
  }
}

function dismissAnnouncement() {
  if (!announcementBar) return;
  sessionStorage.setItem("maxistore_announcement_dismissed", "true");
  announcementBar.style.display = "none";
  const main = getMainContent();
  if (main) main.classList.add("main-content--no-announcement");
}

if (announcementClose) {
  announcementClose.addEventListener("click", dismissAnnouncement);
}

function toggleMobileMenu() {
  if (!navMobile || !navToggle) return;
  const isOpen = navMobile.classList.contains("nav-mobile--open");
  navMobile.classList.toggle("nav-mobile--open");
  navToggle.innerHTML = isOpen
    ? '<i class="fas fa-bars"></i>'
    : '<i class="fas fa-times"></i>';
}

if (navToggle) {
  navToggle.addEventListener("click", toggleMobileMenu);
}

/* --- Inline Search --- */
function toggleSearch() {
  if (!navSearch) return;
  const isOpen = navSearch.classList.contains("nav-search--open");
  navSearch.classList.toggle("nav-search--open");
  if (!isOpen && navSearchInput) {
    navSearchInput.focus();
  }
}

if (navSearchBtn) {
  navSearchBtn.addEventListener("click", toggleSearch);
}
if (navSearchClose) {
  navSearchClose.addEventListener("click", toggleSearch);
}

/* --- Cart --- */
function getCart() {
  try {
    return JSON.parse(localStorage.getItem("maxistore_cart")) || [];
  } catch {
    return [];
  }
}

function saveCart(items) {
  localStorage.setItem("maxistore_cart", JSON.stringify(items));
}

function updateCartCount() {
  const items = getCart();
  const totalQty = items.reduce(function (sum, item) { return sum + item.qty; }, 0);
  if (cartCount) {
    if (totalQty > 0) {
      cartCount.textContent = totalQty;
      cartCount.classList.remove("nav__cart-count--hidden");
    } else {
      cartCount.classList.add("nav__cart-count--hidden");
    }
  }
}

function formatPrice(amount) {
  return "₦" + amount.toLocaleString("en-US");
}

function renderCart() {
  const items = getCart();
  if (!cartItemsContainer || !cartEmpty || !cartTotalAmount || !cartWhatsappBtn) return;

  if (items.length === 0) {
    cartItemsContainer.style.display = "none";
    cartEmpty.style.display = "flex";
    cartTotalAmount.textContent = "₦0";
    if (cartWhatsappBtn) cartWhatsappBtn.style.display = "none";
    updateCartCount();
    return;
  }

  cartItemsContainer.style.display = "flex";
  cartEmpty.style.display = "none";
  if (cartWhatsappBtn) cartWhatsappBtn.style.display = "flex";

  cartItemsContainer.innerHTML = "";
  var total = 0;

  items.forEach(function (item, index) {
    total += item.price * item.qty;
    const el = document.createElement("div");
    el.className = "cart-item";
    el.innerHTML =
      '<img class="cart-item__image" src="' + item.image + '" alt="' + item.name + '" loading="lazy">' +
      '<div class="cart-item__info">' +
        '<div class="cart-item__name">' + item.name + '</div>' +
        '<div class="cart-item__price">' + formatPrice(item.price) + '</div>' +
        '<div class="cart-item__actions">' +
          '<button class="cart-item__qty-btn" data-index="' + index + '" data-action="dec">−</button>' +
          '<span class="cart-item__qty">' + item.qty + '</span>' +
          '<button class="cart-item__qty-btn" data-index="' + index + '" data-action="inc">+</button>' +
          '<button class="cart-item__remove" data-index="' + index + '"><i class="fas fa-trash-can"></i></button>' +
        '</div>' +
      '</div>';
    cartItemsContainer.appendChild(el);
  });

  cartTotalAmount.textContent = formatPrice(total);

  /* Attach events */
  cartItemsContainer.querySelectorAll(".cart-item__qty-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const idx = parseInt(btn.dataset.index);
      const action = btn.dataset.action;
      const items = getCart();
      if (action === "inc") {
        items[idx].qty = Math.min(items[idx].qty + 1, 10);
      } else {
        items[idx].qty = Math.max(items[idx].qty - 1, 1);
      }
      saveCart(items);
      renderCart();
    });
  });

  cartItemsContainer.querySelectorAll(".cart-item__remove").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const idx = parseInt(btn.dataset.index);
      const items = getCart();
      items.splice(idx, 1);
      saveCart(items);
      renderCart();
    });
  });

  updateCartCount();
}

function openCart() {
  if (cartOverlay) cartOverlay.classList.add("cart-overlay--open");
  if (cartDrawer) cartDrawer.classList.add("cart-drawer--open");
  document.body.style.overflow = "hidden";
  renderCart();
}

function closeCart() {
  if (cartOverlay) cartOverlay.classList.remove("cart-overlay--open");
  if (cartDrawer) cartDrawer.classList.remove("cart-drawer--open");
  document.body.style.overflow = "";
}

if (cartBtn) {
  cartBtn.addEventListener("click", openCart);
}
if (cartClose) {
  cartClose.addEventListener("click", closeCart);
}
if (cartOverlay) {
  cartOverlay.addEventListener("click", closeCart);
}
if (cartContinue) {
  cartContinue.addEventListener("click", closeCart);
}

/* WhatsApp utils */
function openWhatsApp(text) {
  const encoded = encodeURIComponent(text);
  window.open("https://wa.me/" + STORE.whatsapp + "?text=" + encoded, "_blank");
}

function sendCartEnquiry() {
  const items = getCart();
  if (items.length === 0) return;
  let msg = "Hi Maxistore! 👋\nI'd like to order the following:\n";
  var total = 0;
  items.forEach(function (item, i) {
    const subtotal = item.price * item.qty;
    total += subtotal;
    msg += (i + 1) + ". " + item.name + " × " + item.qty + " — " + formatPrice(subtotal) + "\n";
  });
  msg += "\n*Total: " + formatPrice(total) + "*\n";
  msg += "Please confirm availability and delivery details. Thank you!";
  openWhatsApp(msg);
}

if (cartWhatsappBtn) {
  cartWhatsappBtn.addEventListener("click", sendCartEnquiry);
}

/* --- Page-specific active nav link --- */
function setActiveNav() {
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav__link").forEach(function (link) {
    const href = link.getAttribute("href");
    if (href === path) {
      link.classList.add("nav__link--active");
    } else {
      link.classList.remove("nav__link--active");
    }
  });
  document.querySelectorAll(".nav-mobile__link").forEach(function (link) {
    const href = link.getAttribute("href");
    if (href === path) {
      link.classList.add("nav-mobile__link--active");
    } else {
      link.classList.remove("nav-mobile__link--active");
    }
  });
}

/* --- Scroll Animations (IntersectionObserver) --- */
function initAnimations() {
  const els = document.querySelectorAll(".anim-fade-up");
  if (els.length === 0) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.animDelay || 0;
        setTimeout(function () {
          entry.target.classList.add("anim-fade-up--visible");
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });

  els.forEach(function (el) {
    observer.observe(el);
  });
}

/* Stagger children */
function initStaggerAnimations() {
  document.querySelectorAll("[data-stagger]").forEach(function (parent) {
    const children = parent.children;
    Array.from(children).forEach(function (child, i) {
      child.dataset.animDelay = i * 50;
    });
  });
}

/* --- Initialize --- */
document.addEventListener("DOMContentLoaded", function () {
  initAnnouncement();
  setActiveNav();
  updateCartCount();
  initStaggerAnimations();
  initAnimations();
});
