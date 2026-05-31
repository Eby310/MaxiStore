/* ============================================
   SHOP.JS — Product catalogue logic
   Filter, search, sort, render
   ============================================ */

(function () {
  var products = window.PRODUCTS || [];
  var filtered = products.slice();

  var state = {
    category: "All",
    search: "",
    sort: "featured",
    minPrice: "",
    maxPrice: "",
    inStockOnly: false
  };

  /* DOM refs */
  var grid = document.getElementById("shop-grid");
  var countEl = document.getElementById("shop-count-num");
  var sortSelect = document.getElementById("shop-sort");
  var searchInput = document.getElementById("shop-search-input");
  var searchClear = document.getElementById("shop-search-clear");
  var emptyState = document.getElementById("shop-empty");

  var categoryBtns = document.querySelectorAll("[data-category]");
  var clearSidebar = document.getElementById("shop-sidebar-clear");

  var minPriceInput = document.getElementById("shop-min-price");
  var maxPriceInput = document.getElementById("shop-max-price");
  var priceApply = document.getElementById("shop-price-apply");

  var stockToggle = document.getElementById("shop-stock-toggle");
  var stockTrack = document.getElementById("shop-stock-track");
  var applyBtn = document.getElementById("shop-apply-filters");

  /* Mobile drawer */
  var mobileTrigger = document.getElementById("shop-mobile-trigger");
  var mobileDrawer = document.getElementById("shop-mobile-drawer");
  var mobileOverlay = document.getElementById("shop-mobile-overlay");
  var mobileClose = document.getElementById("shop-mobile-close");
  var mobileApply = document.getElementById("shop-mobile-apply");

  /* --- Utils --- */
  function formatPrice(n) {
    return "₦" + n.toLocaleString("en-US");
  }

  /* --- Filter logic --- */
  function applyFilters() {
    var result = products.slice();

    /* Category */
    if (state.category !== "All") {
      result = result.filter(function (p) { return p.category === state.category; });
    }

    /* Search */
    if (state.search.trim()) {
      var q = state.search.trim().toLowerCase();
      result = result.filter(function (p) {
        return p.name.toLowerCase().indexOf(q) !== -1 ||
               p.brand.toLowerCase().indexOf(q) !== -1 ||
               p.category.toLowerCase().indexOf(q) !== -1;
      });
    }

    /* Price range */
    if (state.minPrice !== "") {
      var min = parseFloat(state.minPrice);
      if (!isNaN(min)) result = result.filter(function (p) { return p.price >= min; });
    }
    if (state.maxPrice !== "") {
      var max = parseFloat(state.maxPrice);
      if (!isNaN(max)) result = result.filter(function (p) { return p.price <= max; });
    }

    /* In stock */
    if (state.inStockOnly) {
      result = result.filter(function (p) { return p.inStock; });
    }

    filtered = result;
    sortProducts();
    render();
  }

  /* --- Sort --- */
  function sortProducts() {
    var s = state.sort;
    if (s === "price-asc") {
      filtered.sort(function (a, b) { return a.price - b.price; });
    } else if (s === "price-desc") {
      filtered.sort(function (a, b) { return b.price - a.price; });
    } else if (s === "name-asc") {
      filtered.sort(function (a, b) { return a.name.localeCompare(b.name); });
    } else if (s === "newest") {
      /* Keep original order but badge first */
      filtered.sort(function (a, b) {
        if (a.badge === "New" && b.badge !== "New") return -1;
        if (a.badge !== "New" && b.badge === "New") return 1;
        return 0;
      });
    } else {
      /* Featured: hot first, then new, then sale */
      var order = { Hot: 0, New: 1, Sale: 2 };
      filtered.sort(function (a, b) {
        var ao = order[a.badge] !== undefined ? order[a.badge] : 3;
        var bo = order[b.badge] !== undefined ? order[b.badge] : 3;
        return ao - bo;
      });
    }
  }

  /* --- Render --- */
  function render() {
    if (!grid) return;

    if (filtered.length === 0) {
      grid.innerHTML = "";
      if (emptyState) emptyState.classList.add("shop-empty--visible");
      if (countEl) countEl.textContent = "0";
      return;
    }

    if (emptyState) emptyState.classList.remove("shop-empty--visible");

    grid.innerHTML = filtered.map(function (p) {
      var badgeHtml = "";
      if (p.badge) {
        var cls = "product-card__badge--" + p.badge.toLowerCase();
        badgeHtml = '<span class="product-card__badge ' + cls + '">' + p.badge + '</span>';
      }

      var stockHtml = "";
      if (p.stockLevel === "low") {
        stockHtml = '<span class="product-card__stock product-card__stock--low"><i class="fas fa-circle"></i> Only few left</span>';
      } else if (p.stockLevel === "out") {
        stockHtml = '<span class="product-card__stock product-card__stock--out"><i class="fas fa-circle"></i> Out of stock</span>';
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

    if (countEl) countEl.textContent = filtered.length;
  }

  /* --- Event handlers --- */

  function syncCategoryButtons() {
    categoryBtns.forEach(function (b) {
      if (b.dataset.category === state.category) {
        b.classList.add("shop-filter-category--active");
      } else {
        b.classList.remove("shop-filter-category--active");
      }
    });
  }

  /* Category buttons */
  categoryBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.category = btn.dataset.category;
      syncCategoryButtons();
      applyFilters();
    });
  });

  /* Search */
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      state.search = searchInput.value;
      if (searchClear) {
        searchClear.classList.toggle("shop-search__clear--visible", searchInput.value.length > 0);
      }
      applyFilters();
    });
  }

  if (searchClear) {
    searchClear.addEventListener("click", function () {
      if (searchInput) {
        searchInput.value = "";
        state.search = "";
        searchClear.classList.remove("shop-search__clear--visible");
        applyFilters();
      }
    });
  }

  /* Sort */
  if (sortSelect) {
    sortSelect.addEventListener("change", function () {
      state.sort = sortSelect.value;
      applyFilters();
    });
  }

  /* Price range */
  if (priceApply) {
    priceApply.addEventListener("click", function () {
      state.minPrice = minPriceInput ? minPriceInput.value : "";
      state.maxPrice = maxPriceInput ? maxPriceInput.value : "";
      applyFilters();
    });
  }

  /* Price enter key */
  [minPriceInput, maxPriceInput].forEach(function (el) {
    if (el) {
      el.addEventListener("keydown", function (e) {
        if (e.key === "Enter" && priceApply) {
          priceApply.click();
        }
      });
    }
  });

  /* Stock toggle */
  if (stockToggle) {
    stockToggle.addEventListener("click", function () {
      state.inStockOnly = !state.inStockOnly;
      if (stockTrack) stockTrack.classList.toggle("toggle-switch__track--active", state.inStockOnly);
      applyFilters();
    });
  }

  /* Apply filters (desktop) */
  if (applyBtn) {
    applyBtn.addEventListener("click", applyFilters);
  }

  /* Clear sidebar */
  if (clearSidebar) {
    clearSidebar.addEventListener("click", function () {
      state.category = "All";
      state.search = "";
      state.sort = "featured";
      state.minPrice = "";
      state.maxPrice = "";
      state.inStockOnly = false;

      syncCategoryButtons();

      if (searchInput) searchInput.value = "";
      if (searchClear) searchClear.classList.remove("shop-search__clear--visible");
      if (sortSelect) sortSelect.value = "featured";
      if (minPriceInput) minPriceInput.value = "";
      if (maxPriceInput) maxPriceInput.value = "";
      if (stockTrack) stockTrack.classList.remove("toggle-switch__track--active");

      applyFilters();
    });
  }

  /* --- URL params --- */
  function initFromUrl() {
    var params = new URLSearchParams(window.location.search);
    var cat = params.get("category");
    if (cat) {
      state.category = cat;
      syncCategoryButtons();
    }
    applyFilters();
  }

  /* --- Mobile drawer --- */
  function openMobileDrawer() {
    syncCategoryButtons();
    /* Sync sort select to mobile */
    var mobileSort = document.getElementById("shop-mobile-sort");
    if (mobileSort && sortSelect) mobileSort.value = sortSelect.value;
    if (mobileDrawer) mobileDrawer.classList.add("shop-mobile-drawer--open");
    if (mobileOverlay) mobileOverlay.classList.add("shop-mobile-overlay--open");
  }

  function closeMobileDrawer() {
    if (mobileDrawer) mobileDrawer.classList.remove("shop-mobile-drawer--open");
    if (mobileOverlay) mobileOverlay.classList.remove("shop-mobile-overlay--open");
  }

  if (mobileTrigger) {
    mobileTrigger.addEventListener("click", openMobileDrawer);
  }
  if (mobileClose) {
    mobileClose.addEventListener("click", closeMobileDrawer);
  }
  if (mobileOverlay) {
    mobileOverlay.addEventListener("click", closeMobileDrawer);
  }
if (mobileApply) {
  mobileApply.addEventListener("click", function () {
    /* Sync mobile values to state */
    state.minPrice = document.getElementById("shop-mobile-min-price") ? document.getElementById("shop-mobile-min-price").value : "";
    state.maxPrice = document.getElementById("shop-mobile-max-price") ? document.getElementById("shop-mobile-max-price").value : "";
    var mobileSort = document.getElementById("shop-mobile-sort");
    if (mobileSort) {
      state.sort = mobileSort.value;
      if (sortSelect) sortSelect.value = mobileSort.value;
    }
    applyFilters();
    closeMobileDrawer();
  });
}

  /* --- Init --- */
  document.addEventListener("DOMContentLoaded", function () {
    initFromUrl();
  });
})();
