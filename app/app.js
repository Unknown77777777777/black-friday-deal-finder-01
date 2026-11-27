/* DoorBuster — logika client-side. Semua lokal, tanpa network request. */
(function () {
  "use strict";

  var CATEGORIES = ["Semua", "Audio", "TV", "Laptop", "Wearable", "Smart Home", "Gaming", "Home"];
  var STORES = ["Semua toko", "Amazon", "Best Buy", "Walmart", "Target", "Kate Spade Outlet"];
  var SORTS = [
    { value: "discount", label: "% diskon tertinggi" },
    { value: "price", label: "Harga termurah" },
    { value: "savings", label: "Hemat terbesar" },
    { value: "az", label: "A–Z" }
  ];

  var state = { q: "", cat: "Semua", store: "Semua toko", sort: "discount", verifiedOnly: true };

  var $ = function (id) { return document.getElementById(id); };
  var grid = $("grid"), countEl = $("result-count"), emptyEl = $("empty-state"),
      emptyText = $("empty-text"), searchInput = $("search"),
      storeSelect = $("store-filter"), sortSelect = $("sort-filter"),
      verifiedToggle = $("verified-only"), chipsEl = $("chips");

  function money(n) {
    return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function discountPct(d) { return (d.was - d.deal) / d.was * 100; }
  function savings(d) { return d.was - d.deal; }

  function sorted(list) {
    var arr = list.slice();
    if (state.sort === "discount") {
      arr.sort(function (a, b) { return discountPct(b) - discountPct(a) || savings(b) - savings(a); });
    } else if (state.sort === "price") {
      arr.sort(function (a, b) { return a.deal - b.deal; });
    } else if (state.sort === "savings") {
      arr.sort(function (a, b) { return savings(b) - savings(a); });
    } else {
      arr.sort(function (a, b) { return a.name.localeCompare(b.name); });
    }
    return arr;
  }

  function filtered() {
    var q = state.q.trim().toLowerCase();
    return DEALS.filter(function (d) {
      if (state.verifiedOnly && d.verified === false) return false; /* semua deal di data.js terverifikasi */
      if (state.cat !== "Semua" && d.category !== state.cat) return false;
      if (state.store !== "Semua toko" && d.store !== state.store) return false;
      if (q && d.name.toLowerCase().indexOf(q) === -1 && d.store.toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
  }

  function badgeFor(d) {
    if (d.signal === "new-low") return '<span class="badge badge-low">HARGA TERENDAH</span>';
    return '<span class="badge badge-strong">HARGA KUAT</span>';
  }

  function cardHtml(d) {
    var pct = discountPct(d);
    var pctText = pct.toFixed(1);
    var note = d.note ? '<p class="note">' + escapeHtml(d.note) + "</p>" : "";
    return '<article class="card" data-id="' + d.id + '">' +
      '<div class="card-top">' + badgeFor(d) +
      '<span class="badge badge-verified">✓ Terverifikasi</span></div>' +
      '<h3 class="card-name">' + escapeHtml(d.name) + "</h3>" +
      '<p class="card-meta"><span class="store">' + escapeHtml(d.store) + '</span>' +
      '<span class="chip-cat">' + escapeHtml(d.category) + "</span></p>" +
      '<p class="price-row"><span class="price-deal">' + money(d.deal) + "</span>" +
      '<span class="price-was">' + money(d.was) + "</span>" +
      '<span class="pct">−' + pctText + "%</span></p>" +
      '<p class="savings">Hemat ' + money(savings(d)) + "</p>" +
      '<div class="bar" role="img" aria-label="Diskon ' + pctText + ' persen">' +
      '<div class="bar-fill" style="width:' + Math.min(100, pct).toFixed(1) + '%"></div></div>' +
      '<p class="source">Dicek ' + VERIFIED_DATE_SHORT + " · Sumber: " + escapeHtml(d.source) + "</p>" +
      note +
      '<div class="card-actions">' +
      '<button type="button" class="btn-copy" data-url="' + escapeHtml(d.url) + '">Salin link</button>' +
      '<a class="link-store" href="' + escapeHtml(d.url) + '" target="_blank" rel="noopener">Lihat di toko ↗</a>' +
      "</div></article>";
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function render() {
    var list = sorted(filtered());
    var n = list.length;
    var anyFilter = state.q.trim() !== "" || state.cat !== "Semua" || state.store !== "Semua toko" || !state.verifiedOnly;
    countEl.textContent = n === 0 ? "0 deal" : (anyFilter ? n + " hasil" : n + " deal");
    if (n === 0) {
      grid.innerHTML = "";
      emptyEl.hidden = false;
      emptyText.textContent = state.q.trim() !== ""
        ? "Tidak ada deal untuk '" + state.q.trim() + "'"
        : "Tidak ada deal yang cocok dengan filter ini";
    } else {
      emptyEl.hidden = true;
      grid.innerHTML = list.map(cardHtml).join("");
    }
  }

  function buildChips() {
    chipsEl.innerHTML = CATEGORIES.map(function (c) {
      return '<button type="button" class="chip' + (c === state.cat ? " active" : "") +
        '" data-cat="' + escapeHtml(c) + '">' + escapeHtml(c) + "</button>";
    }).join("");
    chipsEl.addEventListener("click", function (e) {
      var btn = e.target.closest(".chip");
      if (!btn) return;
      state.cat = btn.getAttribute("data-cat");
      chipsEl.querySelectorAll(".chip").forEach(function (c) {
        c.classList.toggle("active", c.getAttribute("data-cat") === state.cat);
      });
      render();
    });
  }

  function buildSelects() {
    storeSelect.innerHTML = STORES.map(function (s) {
      return '<option value="' + escapeHtml(s) + '">' + escapeHtml(s) + "</option>";
    }).join("");
    sortSelect.innerHTML = SORTS.map(function (s) {
      return '<option value="' + s.value + '">' + escapeHtml(s.label) + "</option>";
    }).join("");
    storeSelect.value = state.store;
    sortSelect.value = state.sort;
  }

  function copyText(text, btn) {
    function done() {
      var old = btn.textContent;
      btn.textContent = "Disalin ✓";
      btn.disabled = true;
      setTimeout(function () { btn.textContent = old; btn.disabled = false; }, 1500);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  }
  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) { /* clipboard tidak tersedia */ }
    document.body.removeChild(ta);
    done();
  }

  function resetFilters() {
    state.q = ""; state.cat = "Semua"; state.store = "Semua toko";
    state.sort = "discount"; state.verifiedOnly = true;
    searchInput.value = ""; storeSelect.value = state.store; sortSelect.value = state.sort;
    verifiedToggle.checked = true;
    chipsEl.querySelectorAll(".chip").forEach(function (c) {
      c.classList.toggle("active", c.getAttribute("data-cat") === "Semua");
    });
    render();
  }

  /* State awal dari location.hash, mis. #cat=Audio&store=Walmart&q=pro */
  function applyHash() {
    if (!location.hash || location.hash.length < 2) return;
    var p = new URLSearchParams(location.hash.slice(1));
    var cat = p.get("cat"), store = p.get("store"), q = p.get("q"), sort = p.get("sort");
    if (cat && CATEGORIES.indexOf(cat) !== -1) state.cat = cat;
    if (store && STORES.indexOf(store) !== -1) state.store = store;
    if (q !== null) state.q = q;
    if (sort && SORTS.some(function (s) { return s.value === sort; })) state.sort = sort;
    searchInput.value = state.q;
    storeSelect.value = state.store;
    sortSelect.value = state.sort;
  }

  /* Statistik hero dihitung dari data, bukan di-hardcode. */
  function renderHeroStats() {
    var total = DEALS.reduce(function (s, d) { return s + savings(d); }, 0);
    var maxPct = Math.max.apply(null, DEALS.map(discountPct));
    $("stat-count").textContent = DEALS.length + " deal terverifikasi";
    $("stat-savings").textContent = "Total hemat " + money(total);
    $("stat-max").textContent = "Diskon s.d. " + maxPct.toFixed(1) + "%";
  }

  searchInput.addEventListener("input", function () { state.q = searchInput.value; render(); });
  storeSelect.addEventListener("change", function () { state.store = storeSelect.value; render(); });
  sortSelect.addEventListener("change", function () { state.sort = sortSelect.value; render(); });
  verifiedToggle.addEventListener("change", function () { state.verifiedOnly = verifiedToggle.checked; render(); });
  $("reset-btn").addEventListener("click", resetFilters);
  grid.addEventListener("click", function (e) {
    var btn = e.target.closest(".btn-copy");
    if (btn) copyText(btn.getAttribute("data-url"), btn);
  });

  applyHash(); /* hash dulu, baru bangun kontrol supaya state awal tercermin di UI */
  buildChips();
  buildSelects();
  renderHeroStats();
  render();
})();
