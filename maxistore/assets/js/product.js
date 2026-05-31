/* ============================================
   PRODUCT.JS — Single product detail page
   ============================================ */

(function () {
  var products = window.PRODUCTS || [];

  /* DOM refs */
  var container = document.getElementById("product-detail");
  var relatedContainer = document.getElementById("related-grid");
  var notFound = document.getElementById("product-not-found");
  var breadcrumbName = document.getElementById("breadcrumb-product");

  /* --- Utils --- */
  function formatPrice(n) {
    return "₦" + n.toLocaleString("en-US");
  }

  function getProductFromUrl() {
    var params = new URLSearchParams(window.location.search);
    var id = params.get("id");
    return products.find(function (p) { return p.id === id; });
  }

  /* --- Render product --- */
  function renderProduct(product) {
    if (!product) {
      if (container) container.style.display = "none";
      if (notFound) notFound.style.display = "block";
      if (breadcrumbName) breadcrumbName.textContent = "Product not found";
      return;
    }

    if (container) container.style.display = "grid";
    if (notFound) notFound.style.display = "none";
    if (breadcrumbName) breadcrumbName.textContent = product.name;

    /* Update title */
    var titleEl = document.getElementById("product-title");
    if (titleEl) {
      document.title = product.name + " — Maxistore";
    }

    /* Category tag */
    var catEl = document.getElementById("product-category");
    if (catEl) {
      catEl.textContent = product.category;
    }

    /* Breadcrumb category */
    var breadcrumbCat = document.getElementById("breadcrumb-category");
    if (breadcrumbCat) {
      breadcrumbCat.textContent = product.category;
      breadcrumbCat.href = "shop.html?category=" + encodeURIComponent(product.category);
    }

    /* Image */
    var imageEl = document.getElementById("product-image");
    if (imageEl) {
      imageEl.src = product.image;
      imageEl.alt = product.name;
    }

    /* Name */
    var nameEl = document.getElementById("product-name");
    if (nameEl) nameEl.textContent = product.name;

    /* Price */
    var priceEl = document.getElementById("product-price");
    if (priceEl) priceEl.textContent = formatPrice(product.price);

    var originalPriceEl = document.getElementById("product-original-price");
    var savingsEl = document.getElementById("product-savings");
    if (product.originalPrice) {
      if (originalPriceEl) {
        originalPriceEl.style.display = "inline";
        originalPriceEl.textContent = formatPrice(product.originalPrice);
      }
      if (savingsEl) {
        savingsEl.style.display = "inline";
        var saved = product.originalPrice - product.price;
        savingsEl.textContent = "Save ₦" + saved.toLocaleString("en-US");
      }
    } else {
      if (originalPriceEl) originalPriceEl.style.display = "none";
      if (savingsEl) savingsEl.style.display = "none";
    }

    /* Stock */
    var stockEl = document.getElementById("product-stock");
    if (stockEl) {
      if (product.stockLevel === "in-stock") {
        stockEl.className = "product-detail__stock product-detail__stock--in-stock";
        stockEl.innerHTML = '<i class="fas fa-circle" style="font-size:6px"></i> In stock';
      } else if (product.stockLevel === "low") {
        stockEl.className = "product-detail__stock product-detail__stock--low";
        stockEl.innerHTML = '<i class="fas fa-circle" style="font-size:6px"></i> Only few left';
      } else {
        stockEl.className = "product-detail__stock product-detail__stock--out";
        stockEl.innerHTML = '<i class="fas fa-circle" style="font-size:6px"></i> Out of stock';
      }
    }

    /* Description */
    var descEl = document.getElementById("product-description");
    if (descEl) descEl.textContent = product.description;

    /* Specs */
    var specsEl = document.getElementById("product-specs");
    if (specsEl) {
      specsEl.innerHTML = product.specs.map(function (spec) {
        return (
          '<div class="product-detail__spec">' +
            '<span class="product-detail__spec-bullet"></span>' +
            '<span>' + spec + '</span>' +
          '</div>'
        );
      }).join("");
    }

    /* Quantity */
    var qtyValue = document.getElementById("qty-value");
    var qty = 1;

    function updateQty() {
      if (qtyValue) qtyValue.textContent = qty;
      updateWhatsAppLink(qty);
    }

    var qtyMinus = document.getElementById("qty-minus");
    var qtyPlus = document.getElementById("qty-plus");

    if (qtyMinus) {
      qtyMinus.addEventListener("click", function () {
        if (qty > 1) { qty--; updateQty(); }
      });
    }

    if (qtyPlus) {
      qtyPlus.addEventListener("click", function () {
        if (qty < 10) { qty++; updateQty(); }
      });
    }

    /* WhatsApp link */
    function updateWhatsAppLink(quantity) {
      var waBtn = document.getElementById("product-whatsapp-btn");
      if (!waBtn) return;
      var total = product.price * quantity;
      var msg = "Hi Maxistore! 👋\nI'd like to order:\n*" + product.name + "* × " + quantity + "\nPrice: " + formatPrice(total) + "\nPlease confirm availability and delivery to my location.";
      waBtn.href = "https://wa.me/" + STORE.whatsapp + "?text=" + encodeURIComponent(msg);
    }

    /* Add to cart */
    var addBtn = document.getElementById("product-add-btn");
    var addFeedback = document.getElementById("product-add-feedback");

    if (addBtn) {
      addBtn.addEventListener("click", function () {
        var items = getCart();
        var existing = items.find(function (i) { return i.id === product.id; });
        if (existing) {
          existing.qty = Math.min(existing.qty + qty, 10);
        } else {
          items.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            qty: qty
          });
        }
        saveCart(items);
        updateCartCount();

        if (addFeedback) {
          addFeedback.classList.add("product-detail__add-feedback--visible");
          setTimeout(function () {
            addFeedback.classList.remove("product-detail__add-feedback--visible");
          }, 2000);
        }
      });
    }

    updateQty();
  }

  /* --- Related products --- */
  function renderRelated(product) {
    if (!relatedContainer || !product) return;

    var related = products.filter(function (p) {
      return p.category === product.category && p.id !== product.id;
    }).slice(0, 4);

    if (related.length === 0) {
      var parent = relatedContainer.closest(".related");
      if (parent) parent.style.display = "none";
      return;
    }

    var isMobile = window.innerWidth <= 768;

    if (isMobile) {
      relatedContainer.className = "related__scroll";
      relatedContainer.innerHTML = related.map(function (p) {
        var badgeHtml = "";
        if (p.badge) {
          badgeHtml = '<span class="product-card__badge product-card__badge--' + p.badge.toLowerCase() + '">' + p.badge + '</span>';
        }
        var priceHtml = '<span class="product-card__price">' + formatPrice(p.price) + '</span>';
        if (p.originalPrice) {
          priceHtml += ' <span class="product-card__price--original">' + formatPrice(p.originalPrice) + '</span>';
        }

        return (
          '<div class="related__scroll-item">' +
            '<div class="product-card">' +
              '<a href="product.html?id=' + p.id + '">' +
                '<div class="product-card__image-wrap">' +
                  badgeHtml +
                  '<img class="product-card__image" src="' + p.image + '" alt="' + p.name + '" loading="lazy">' +
                '</div>' +
              '</a>' +
              '<div class="product-card__body">' +
                '<a href="product.html?id=' + p.id + '"><div class="product-card__name">' + p.name + '</div></a>' +
                '<div class="product-card__price-row">' + priceHtml + '</div>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }).join("");
    } else {
      relatedContainer.className = "related__grid";
      relatedContainer.innerHTML = related.map(function (p) {
        var badgeHtml = "";
        if (p.badge) {
          badgeHtml = '<span class="product-card__badge product-card__badge--' + p.badge.toLowerCase() + '">' + p.badge + '</span>';
        }
        var priceHtml = '<span class="product-card__price">' + formatPrice(p.price) + '</span>';
        if (p.originalPrice) {
          priceHtml += ' <span class="product-card__price--original">' + formatPrice(p.originalPrice) + '</span>';
        }

        var waMsg = encodeURIComponent(p.whatsappText || "Hi Maxistore! I'd like to order the " + p.name + ".");

        return (
          '<div class="product-card">' +
            '<a href="product.html?id=' + p.id + '">' +
              '<div class="product-card__image-wrap">' +
                badgeHtml +
                '<img class="product-card__image" src="' + p.image + '" alt="' + p.name + '" loading="lazy">' +
              '</div>' +
            '</a>' +
            '<div class="product-card__body">' +
              '<a href="product.html?id=' + p.id + '"><div class="product-card__name">' + p.name + '</div></a>' +
              '<div class="product-card__price-row">' + priceHtml + '</div>' +
              '<button class="product-card__order-btn" onclick="window.open(\'https://wa.me/' + STORE.whatsapp + '?text=' + waMsg + '\', \'_blank\')">' +
                '<i class="fa-brands fa-whatsapp"></i> Order via WhatsApp' +
              '</button>' +
            '</div>' +
          '</div>'
        );
      }).join("");
    }
  }

  /* --- Init --- */
  document.addEventListener("DOMContentLoaded", function () {
    var product = getProductFromUrl();
    renderProduct(product);
    renderRelated(product);
  });
})();
