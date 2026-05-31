/* ============================================
   HOME.JS — Homepage rendering
   ============================================ */

(function () {
  const products = window.PRODUCTS || [];
  const categories = window.CATEGORIES || [];

  /* --- Hero product stack --- */
  function renderHeroProducts() {
    const container = document.getElementById("hero-products");
    if (!container) return;

    const featured = products.filter(function (p) {
      return p.badge === "Hot" || p.badge === "New";
    }).slice(0, 3);

    if (featured.length === 0) {
      container.innerHTML = "";
      return;
    }

    container.innerHTML = featured.map(function (p, i) {
      return (
        '<a href="product.html?id=' + p.id + '" class="hero__product-card hero__product-card--' + (i + 1) + '">' +
          '<img class="hero__product-image" src="' + p.image + '" alt="' + p.name + '" loading="lazy">' +
          '<div class="hero__product-info">' +
            '<div class="hero__product-name">' + p.name + '</div>' +
            '<div class="hero__product-price">₦' + p.price.toLocaleString("en-US") + '</div>' +
          '</div>' +
        '</a>'
      );
    }).join("");
  }

  /* --- Categories --- */
  function renderCategories() {
    const container = document.getElementById("category-grid");
    if (!container) return;

    container.innerHTML = categories.map(function (cat) {
      const count = products.filter(function (p) { return p.category === cat.name; }).length;
      return (
        '<a href="shop.html?category=' + encodeURIComponent(cat.name) + '" class="category-card">' +
          '<i class="fa-solid ' + cat.icon + ' category-card__icon"></i>' +
          '<div class="category-card__name">' + cat.name + '</div>' +
          '<div class="category-card__count">' + count + ' items</div>' +
        '</a>'
      );
    }).join("");
  }

  /* --- Featured products --- */
  function renderFeaturedProducts() {
    const container = document.getElementById("featured-grid");
    if (!container) return;

    const featured = products.filter(function (p) {
      return p.badge === "Hot" || p.badge === "New" || p.badge === "Sale";
    }).slice(0, 8);

    container.innerHTML = featured.map(function (p) {
      var badgeHtml = "";
      if (p.badge) {
        const cls = "product-card__badge--" + p.badge.toLowerCase();
        badgeHtml = '<span class="product-card__badge ' + cls + '">' + p.badge + '</span>';
      }

      var stockHtml = "";
      if (p.stockLevel === "low") {
        stockHtml = '<span class="product-card__stock product-card__stock--low"><i class="fas fa-circle"></i> Only few left</span>';
      } else if (p.stockLevel === "out") {
        stockHtml = '<span class="product-card__stock product-card__stock--out"><i class="fas fa-circle"></i> Out of stock</span>';
      }

      var priceHtml = '<span class="product-card__price">₦' + p.price.toLocaleString("en-US") + '</span>';
      if (p.originalPrice) {
        priceHtml += ' <span class="product-card__price--original">₦' + p.originalPrice.toLocaleString("en-US") + '</span>';
      }

      const waMsg = encodeURIComponent(p.whatsappText || "Hi Maxistore! I'd like to order the " + p.name + ".");

      return (
        '<div class="product-card">' +
          '<a href="product.html?id=' + p.id + '">' +
            '<div class="product-card__image-wrap">' +
              badgeHtml +
              '<img class="product-card__image" src="' + p.image + '" alt="' + p.name + '" loading="lazy">' +
            '</div>' +
          '</a>' +
          '<div class="product-card__body">' +
            '<a href="product.html?id=' + p.id + '">' +
              '<div class="product-card__name">' + p.name + '</div>' +
            '</a>' +
            '<div class="product-card__price-row">' +
              priceHtml +
            '</div>' +
            stockHtml +
            '<button class="product-card__order-btn" onclick="window.open(\'https://wa.me/' + STORE.whatsapp + '?text=' + waMsg + '\', \'_blank\')">' +
              '<i class="fa-brands fa-whatsapp"></i> Order via WhatsApp' +
            '</button>' +
          '</div>' +
        '</div>'
      );
    }).join("");
  }

  /* --- Hero WhatsApp button --- */
  function initHeroWhatsApp() {
    const btn = document.getElementById("hero-whatsapp-btn");
    if (!btn) return;
    btn.addEventListener("click", function () {
      const msg = encodeURIComponent("Hi Maxistore! I saw your site and I'd like to make an enquiry.");
      window.open("https://wa.me/" + STORE.whatsapp + "?text=" + msg, "_blank");
    });
  }

  /* --- Promo banner WhatsApp --- */
  function initPromoWhatsApp() {
    const btn = document.getElementById("promo-whatsapp-btn");
    if (!btn) return;
    btn.addEventListener("click", function () {
      const msg = encodeURIComponent("Hi Maxistore! I'd like to place an order. Please help me.");
      window.open("https://wa.me/" + STORE.whatsapp + "?text=" + msg, "_blank");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderHeroProducts();
    renderCategories();
    renderFeaturedProducts();
    initHeroWhatsApp();
    initPromoWhatsApp();
  });
})();
