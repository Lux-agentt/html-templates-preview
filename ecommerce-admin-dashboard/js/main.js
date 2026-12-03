/* ============================================================
   ShopNest — E-commerce Admin Dashboard
   Vanilla JS only. No libraries, no network calls.
   - Dark / light mode toggle (persisted in localStorage)
   - Mobile sidebar toggle
   - Live clock in the header
   - Sales chart drawn on <canvas>, with 7 / 30 day range toggle
   - Orders: status filter + search + live fulfilment flow
   - Products: category tabs + search
   - Customers: live search
   ============================================================ */
(function () {
  "use strict";

  function cssVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }
  var drawChartFn = null; // set by the chart section below, if a chart exists

  /* ---------- Toast (demo actions) ---------- */
  var toast = document.getElementById("toast");
  var toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2200);
  }

  /* ---------- Dark / light mode ----------
     The <html data-theme> attribute is set before paint by the small
     inline script in each page's <head> (reads localStorage). Here we
     only wire the toggle button and persist the choice. */
  var themeBtn = document.getElementById("themeBtn");
  function syncThemeBtn() {
    if (!themeBtn) return;
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    themeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    themeBtn.title = dark ? "Light mode" : "Dark mode";
  }
  if (themeBtn) {
    syncThemeBtn();
    themeBtn.addEventListener("click", function () {
      var dark = document.documentElement.getAttribute("data-theme") === "dark";
      var next = dark ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("sn-theme", next); } catch (e) {}
      syncThemeBtn();
      if (drawChartFn) drawChartFn();
    });
  }

  /* ---------- Mobile sidebar ---------- */
  var sidebar = document.getElementById("sidebar");
  var overlay = document.getElementById("overlay");
  var menuBtn = document.getElementById("menuBtn");
  function closeSidebar() {
    if (!sidebar) return;
    sidebar.classList.remove("open");
    if (overlay) overlay.classList.remove("show");
  }
  if (menuBtn && sidebar) {
    menuBtn.addEventListener("click", function () {
      sidebar.classList.toggle("open");
      if (overlay) overlay.classList.toggle("show", sidebar.classList.contains("open"));
    });
  }
  if (overlay) overlay.addEventListener("click", closeSidebar);

  /* ---------- Live clock ---------- */
  var clockTime = document.getElementById("clockTime");
  var clockDate = document.getElementById("clockDate");
  function tickClock() {
    if (!clockTime) return;
    var now = new Date();
    clockTime.textContent = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
    if (clockDate) {
      clockDate.textContent = now.toLocaleDateString("en-US", {
        weekday: "long", month: "short", day: "numeric", year: "numeric"
      });
    }
  }
  tickClock();
  setInterval(tickClock, 30000);

  /* ---------- Sales chart (canvas, index.html) ----------
     Dummy data — edit these numbers to match your store.
     30-day revenue sums to $109,000 and 30-day orders to 1,262,
     matching the stat cards. The 7-day view is the last 7 entries. */
  var canvas = document.getElementById("salesChart");
  if (canvas) {
    var labels30 = ["Nov 4", "Nov 5", "Nov 6", "Nov 7", "Nov 8", "Nov 9", "Nov 10",
      "Nov 11", "Nov 12", "Nov 13", "Nov 14", "Nov 15", "Nov 16", "Nov 17",
      "Nov 18", "Nov 19", "Nov 20", "Nov 21", "Nov 22", "Nov 23", "Nov 24",
      "Nov 25", "Nov 26", "Nov 27", "Nov 28", "Nov 29", "Nov 30", "Dec 1",
      "Dec 2", "Dec 3"];
    var sales30 = [3120, 2840, 3560, 2980, 3410, 3890, 4210, 3650, 3320, 3780,
      3980, 3720, 3480, 3710, 3990, 3570, 3360, 3820, 4080, 3490,
      3740, 3950, 3520, 3380, 3910, 3790, 3620, 3910, 3780, 3440];
    var orders30 = [36, 33, 41, 35, 39, 45, 49, 42, 38, 44,
      46, 43, 40, 43, 46, 41, 39, 44, 47, 40,
      43, 46, 41, 39, 45, 44, 42, 45, 45, 41];
    var labels7 = ["Fri 27", "Sat 28", "Sun 29", "Mon 30", "Tue 1", "Wed 2", "Thu 3"];
    var range = "30";
    var chartRevenue = document.getElementById("chartRevenue");
    var chartOrders = document.getElementById("chartOrders");
    var chartBest = document.getElementById("chartBest");

    function currentData() {
      if (range === "7") {
        return {
          labels: labels7,
          sales: sales30.slice(-7),
          orders: orders30.slice(-7)
        };
      }
      return { labels: labels30, sales: sales30, orders: orders30 };
    }

    function money(n) { return "$" + n.toLocaleString("en-US"); }

    function updateTotals(data) {
      var rev = data.sales.reduce(function (a, b) { return a + b; }, 0);
      var ord = data.orders.reduce(function (a, b) { return a + b; }, 0);
      if (chartRevenue) chartRevenue.textContent = money(rev);
      if (chartOrders) chartOrders.textContent = ord.toLocaleString("en-US") + " orders";
      if (chartBest) {
        var best = 0;
        for (var i = 1; i < data.sales.length; i++) {
          if (data.sales[i] > data.sales[best]) best = i;
        }
        chartBest.textContent = data.labels[best] + " · " + money(data.sales[best]);
      }
    }

    function drawChart() {
      var data = currentData();
      var labels = data.labels, sales = data.sales, orders = data.orders;
      var dpr = window.devicePixelRatio || 1;
      var w = canvas.clientWidth;
      var h = canvas.clientHeight;
      if (!w || !h) return;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      var ctx = canvas.getContext("2d");
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      var padL = 46, padR = 12, padT = 14, padB = 28;
      var plotW = w - padL - padR;
      var plotH = h - padT - padB;
      var max = Math.max.apply(null, sales) * 1.15;

      var colMuted = cssVar("--muted") || "#64748b";
      var colInk = cssVar("--ink") || "#0f172a";
      var colInkSoft = cssVar("--ink-soft") || "#334155";
      var colGrid = cssVar("--line") || "#e2e8f0";
      var colLine = cssVar("--chart-line") || "#0f766e";
      var colCard = cssVar("--card") || "#ffffff";
      ctx.font = "11px -apple-system, 'Segoe UI', Roboto, Arial, sans-serif";
      ctx.fillStyle = colMuted;
      ctx.strokeStyle = colGrid;
      ctx.lineWidth = 1;
      for (var i = 0; i <= 4; i++) {
        var y = padT + plotH - (plotH * i) / 4;
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(w - padR, y);
        ctx.stroke();
        var val = Math.round((max * i) / 4);
        ctx.textAlign = "right";
        ctx.fillText("$" + val.toLocaleString("en-US"), padL - 8, y + 4);
      }

      var gap = plotW / sales.length;
      var barW = Math.min(34, gap * 0.55);
      var points = [];
      for (var j = 0; j < sales.length; j++) {
        var bh = (sales[j] / max) * plotH;
        var bx = padL + gap * j + (gap - barW) / 2;
        var by = padT + plotH - bh;
        var isToday = j === sales.length - 1;
        var grad = ctx.createLinearGradient(0, by, 0, by + bh);
        if (isToday) { grad.addColorStop(0, "#14b8a6"); grad.addColorStop(1, "#0f766e"); }
        else { grad.addColorStop(0, "#99f6e4"); grad.addColorStop(1, "#5eead4"); }
        ctx.fillStyle = grad;
        roundRect(ctx, bx, by, barW, bh, 5);
        ctx.fill();
        points.push({ x: bx + barW / 2, y: by });

        // Day labels: every bar in 7-day view, every 5th in 30-day view
        var showLabel = range === "7" || j % 5 === 0 || j === sales.length - 1;
        if (showLabel) {
          ctx.fillStyle = isToday ? colInk : colMuted;
          ctx.font = (isToday ? "bold " : "") + "11px -apple-system, 'Segoe UI', Roboto, Arial, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(labels[j], bx + barW / 2, h - 8);
        }
        // Value on top of each bar (7-day view only, to avoid clutter)
        if (range === "7") {
          ctx.fillStyle = colInkSoft;
          ctx.font = "bold 11px -apple-system, 'Segoe UI', Roboto, Arial, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("$" + sales[j].toLocaleString("en-US"), bx + barW / 2, by - 7);
        }
      }

      // Orders line overlay
      var oMax = Math.max.apply(null, orders) * 1.2;
      ctx.beginPath();
      for (var k = 0; k < orders.length; k++) {
        var px = points[k].x;
        var py = padT + plotH - (orders[k] / oMax) * plotH;
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = colLine;
      ctx.lineWidth = 2;
      ctx.stroke();
      for (var m = 0; m < orders.length; m++) {
        var qx = points[m].x;
        var qy = padT + plotH - (orders[m] / oMax) * plotH;
        ctx.beginPath();
        ctx.arc(qx, qy, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = colCard;
        ctx.fill();
        ctx.strokeStyle = colLine;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      updateTotals(data);
    }
    drawChartFn = drawChart;

    function roundRect(ctx, x, y, w, h, r) {
      var rr = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + rr, y);
      ctx.arcTo(x + w, y, x + w, y + h, rr);
      ctx.arcTo(x + w, y + h, x, y + h, 0);
      ctx.arcTo(x, y + h, x, y, 0);
      ctx.arcTo(x, y, x + w, y, rr);
      ctx.closePath();
    }

    // Range toggle: 7 / 30 days
    document.querySelectorAll("[data-range]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll("[data-range]").forEach(function (b) {
          b.classList.remove("active");
        });
        btn.classList.add("active");
        range = btn.getAttribute("data-range");
        drawChart();
      });
    });

    drawChart();
    var resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(drawChart, 120);
    });
  }

  /* ---------- Orders: status filter + search + fulfilment flow ----------
     The fulfilment flow is Pending -> Processing -> Shipped -> Delivered.
     Cancelled and Refunded are terminal. Action buttons move an order
     one step forward; the badge, the filter counts and the sidebar
     counter all update immediately. No backend — state lives in the
     page while it is open. */
  var FLOW = {
    "pending":    { next: "processing", label: "Start packing", badge: "badge-processing", text: "Processing" },
    "processing": { next: "shipped",    label: "Mark shipped",  badge: "badge-shipped",    text: "Shipped" },
    "shipped":    { next: "delivered",  label: "Mark delivered", badge: "badge-delivered", text: "Delivered" },
    "delivered":  null
  };
  var filterChips = document.querySelectorAll("[data-filter]");
  var orderRows = document.querySelectorAll("#ordersTable tbody tr[data-status]");
  var resultCount = document.getElementById("resultCount");
  var ordersBadge = document.getElementById("ordersCount");
  var orderSearch = document.getElementById("orderSearch");
  var activeFilter = "all";
  var searchTerm = "";

  function countByStatus(status) {
    var n = 0;
    orderRows.forEach(function (row) {
      if (row.getAttribute("data-status") === status) n++;
    });
    return n;
  }
  function updateCounts() {
    filterChips.forEach(function (chip) {
      var f = chip.getAttribute("data-filter");
      var n = chip.querySelector(".n");
      if (!n) return;
      n.textContent = f === "all" ? orderRows.length : countByStatus(f);
    });
    if (ordersBadge) {
      var active = countByStatus("pending") + countByStatus("processing") + countByStatus("shipped");
      ordersBadge.textContent = active;
      ordersBadge.style.display = active ? "" : "none";
    }
  }
  function rowMatchesSearch(row) {
    if (!searchTerm) return true;
    return row.textContent.toLowerCase().indexOf(searchTerm) !== -1;
  }
  function applyFilter() {
    var shown = 0;
    orderRows.forEach(function (row) {
      var matchStatus = activeFilter === "all" || row.getAttribute("data-status") === activeFilter;
      var match = matchStatus && rowMatchesSearch(row);
      row.style.display = match ? "" : "none";
      if (match) shown++;
    });
    var emptyRow = document.getElementById("ordersEmpty");
    if (emptyRow) emptyRow.style.display = shown ? "none" : "";
    if (resultCount) {
      resultCount.textContent = shown + (shown === 1 ? " order" : " orders");
    }
  }
  if (filterChips.length && orderRows.length) {
    filterChips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        filterChips.forEach(function (c) { c.classList.remove("active"); });
        chip.classList.add("active");
        activeFilter = chip.getAttribute("data-filter");
        applyFilter();
      });
    });
    if (orderSearch) {
      orderSearch.addEventListener("input", function () {
        searchTerm = orderSearch.value.trim().toLowerCase();
        applyFilter();
      });
    }
    updateCounts();
    applyFilter();
  } else if (ordersBadge && orderRows.length === 0) {
    // Pages without the orders table keep the static badge from the HTML.
  }

  // Advance buttons: move the row one step along the fulfilment flow.
  document.querySelectorAll(".js-advance").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var row = btn.closest("tr");
      if (!row) return;
      var current = row.getAttribute("data-status");
      var step = FLOW[current];
      if (!step) return;
      row.setAttribute("data-status", step.next);
      var badge = row.querySelector(".badge");
      if (badge) {
        badge.className = "badge " + step.badge;
        badge.textContent = step.text;
      }
      var following = FLOW[step.next];
      if (following) {
        btn.textContent = following.label;
      } else {
        btn.textContent = "Receipt";
        btn.classList.add("btn-outline");
        btn.classList.remove("btn-primary", "js-advance");
        btn.setAttribute("data-demo", "");
        btn.setAttribute("data-demo-text", "Receipt sent to the customer");
        wireDemoButton(btn);
      }
      var cancelBtn = row.querySelector(".js-cancel");
      if (cancelBtn) cancelBtn.remove();
      updateCounts();
      applyFilter();
    });
  });

  // Cancel buttons: only for pending / processing orders.
  document.querySelectorAll(".js-cancel").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var row = btn.closest("tr");
      if (!row) return;
      row.setAttribute("data-status", "cancelled");
      var badge = row.querySelector(".badge");
      if (badge) {
        badge.className = "badge badge-cancelled";
        badge.textContent = "Cancelled";
      }
      var advanceBtn = row.querySelector(".js-advance");
      if (advanceBtn) advanceBtn.remove();
      btn.remove();
      showToast("Order cancelled. The customer has been notified.");
      updateCounts();
      applyFilter();
    });
  });

  /* ---------- Products: category tabs + search (products.html) ---------- */
  var tabs = document.querySelectorAll("[data-category]");
  var productCards = document.querySelectorAll("#productGrid .product-card");
  var productCount = document.getElementById("productCount");
  var productSearch = document.getElementById("productSearch");
  var activeCategory = "all";
  var productTerm = "";
  function applyProductFilter() {
    var shown = 0;
    productCards.forEach(function (card) {
      var cat = card.getAttribute("data-category");
      var matchCat = activeCategory === "all" || cat === activeCategory;
      var matchTerm = !productTerm || card.textContent.toLowerCase().indexOf(productTerm) !== -1;
      var match = matchCat && matchTerm;
      card.style.display = match ? "" : "none";
      if (match) shown++;
    });
    if (productCount) {
      productCount.textContent = shown + (shown === 1 ? " product" : " products");
    }
  }
  if (tabs.length && productCards.length) {
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        tabs.forEach(function (t) { t.classList.remove("active"); });
        tab.classList.add("active");
        activeCategory = tab.getAttribute("data-category");
        applyProductFilter();
      });
    });
    if (productSearch) {
      productSearch.addEventListener("input", function () {
        productTerm = productSearch.value.trim().toLowerCase();
        applyProductFilter();
      });
    }
    applyProductFilter();
  }

  /* ---------- Customers: live search (customers.html) ---------- */
  var customerRows = document.querySelectorAll("#customersTable tbody tr");
  var customerSearch = document.getElementById("customerSearch");
  var customerCount = document.getElementById("customerCount");
  function applyCustomerFilter() {
    if (!customerSearch) return;
    var term = customerSearch.value.trim().toLowerCase();
    var shown = 0;
    customerRows.forEach(function (row) {
      var match = !term || row.textContent.toLowerCase().indexOf(term) !== -1;
      row.style.display = match ? "" : "none";
      if (match) shown++;
    });
    var emptyRow = document.getElementById("customersEmpty");
    if (emptyRow) emptyRow.style.display = shown ? "none" : "";
    if (customerCount) {
      customerCount.textContent = shown + (shown === 1 ? " customer" : " customers");
    }
  }
  if (customerSearch && customerRows.length) {
    customerSearch.addEventListener("input", applyCustomerFilter);
  }

  /* ---------- Demo buttons (UI only) ----------
     Buttons that need a backend (Add Product, New Order, Export, View)
     show a short confirmation instead of doing nothing.
     Set data-demo-text to customise the message. */
  function wireDemoButton(btn) {
    if (btn.dataset.demoWired) return;
    btn.dataset.demoWired = "1";
    btn.addEventListener("click", function () {
      var original = btn.textContent;
      btn.textContent = btn.getAttribute("data-demo-text") || "Coming soon in your build";
      btn.disabled = true;
      setTimeout(function () {
        btn.textContent = original;
        btn.disabled = false;
      }, 1800);
    });
  }
  document.querySelectorAll("[data-demo]").forEach(wireDemoButton);
})();
