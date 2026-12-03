/* ============================================================
   Ember & Oak — Restaurant Admin Dashboard
   Vanilla JS only. No libraries, no network calls.
   - Dark / light mode toggle (persisted in localStorage)
   - Mobile sidebar toggle
   - Live clock in the header
   - 7-day sales chart drawn on <canvas>
   - Order status filter + live New -> Preparing -> Ready -> Served flow
   - Menu category tabs (menu.html)
   ============================================================ */
(function () {
  "use strict";

  function cssVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }
  var drawChartFn = null; // set by the chart section below, if a chart exists

  /* ---------- Dark / light mode ----------
     The <html data-theme> attribute is set before paint by the small
     inline script in each page's <head> (reads localStorage). Here we
     only wire the toggle button and persist the choice. */
  var themeBtn = document.getElementById("themeBtn");
  function themeIcon() {
    if (!themeBtn) return;
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    themeBtn.textContent = dark ? "\u2600" : "\u263E"; // sun in dark mode, moon in light
    themeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    themeBtn.title = dark ? "Light mode" : "Dark mode";
  }
  if (themeBtn) {
    themeIcon();
    themeBtn.addEventListener("click", function () {
      var dark = document.documentElement.getAttribute("data-theme") === "dark";
      var next = dark ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("eo-theme", next); } catch (e) {}
      themeIcon();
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
    var hh = String(now.getHours()).padStart(2, "0");
    var mm = String(now.getMinutes()).padStart(2, "0");
    clockTime.textContent = hh + ":" + mm;
    if (clockDate) {
      clockDate.textContent = now.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric"
      });
    }
  }
  tickClock();
  setInterval(tickClock, 20000);

  /* ---------- 7-day sales chart (canvas) ---------- */
  var canvas = document.getElementById("salesChart");
  if (canvas) {
    // Dummy data — edit these numbers to match your restaurant.
    var labels = ["Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed"];
    var sales = [1240, 1890, 2410, 1980, 1320, 1560, 1735]; // USD per day
    var orders = [86, 132, 171, 141, 94, 108, 121];          // orders per day

    function drawChart() {
      var dpr = window.devicePixelRatio || 1;
      var w = canvas.clientWidth;
      var h = canvas.clientHeight;
      if (!w || !h) return;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      var ctx = canvas.getContext("2d");
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      var padL = 44, padR = 12, padT = 14, padB = 28;
      var plotW = w - padL - padR;
      var plotH = h - padT - padB;
      var max = Math.max.apply(null, sales) * 1.15;

      // Gridlines + y labels (colours follow the active light/dark theme)
      var colMuted = cssVar("--muted") || "#8a7360";
      var colInk = cssVar("--ink") || "#2b1d12";
      var colInkSoft = cssVar("--ink-soft") || "#5c4632";
      var colGrid = cssVar("--line") || "#e4d5bd";
      var colLine = cssVar("--chart-line") || "#4a3223";
      var colCard = cssVar("--card") || "#fffdf8";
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

      // Bars
      var gap = plotW / sales.length;
      var barW = Math.min(38, gap * 0.52);
      var points = [];
      for (var j = 0; j < sales.length; j++) {
        var bh = (sales[j] / max) * plotH;
        var bx = padL + gap * j + (gap - barW) / 2;
        var by = padT + plotH - bh;
        var isToday = j === sales.length - 1;
        var grad = ctx.createLinearGradient(0, by, 0, by + bh);
        if (isToday) {
          grad.addColorStop(0, "#d96a3a");
          grad.addColorStop(1, "#c75b2b");
        } else {
          grad.addColorStop(0, "#e8c9a8");
          grad.addColorStop(1, "#d9a441");
        }
        ctx.fillStyle = grad;
        roundRect(ctx, bx, by, barW, bh, 6);
        ctx.fill();
        points.push({ x: bx + barW / 2, y: by });

        // Day labels
        ctx.fillStyle = isToday ? colInk : colMuted;
        ctx.font = (isToday ? "bold " : "") + "12px -apple-system, 'Segoe UI', Roboto, Arial, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(labels[j], bx + barW / 2, h - 8);

        // Value on top of each bar
        ctx.fillStyle = colInkSoft;
        ctx.font = "bold 11px -apple-system, 'Segoe UI', Roboto, Arial, sans-serif";
        ctx.fillText("$" + sales[j].toLocaleString("en-US"), bx + barW / 2, by - 7);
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

    drawChart();
    var resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(drawChart, 120);
    });
  }

  /* ---------- Orders: status filter + live status flow (orders.html) ----------
     The kitchen flow is New -> Preparing -> Ready -> Served. Action buttons
     move an order one step forward; the badge, the filter counts and the
     sidebar counter all update immediately. No backend — state lives in
     the page while it is open. */
  var FLOW = {
    "new":       { next: "preparing", label: "Start",      badge: "badge-preparing", text: "Preparing" },
    "preparing": { next: "ready",     label: "Mark Ready", badge: "badge-ready",     text: "Ready" },
    "ready":     { next: "served",    label: "Serve",      badge: "badge-served",    text: "Served" },
    "served":    null
  };
  var filterChips = document.querySelectorAll("[data-filter]");
  var orderRows = document.querySelectorAll("#ordersTable tbody tr");
  var resultCount = document.getElementById("resultCount");
  var ordersBadge = document.getElementById("ordersCount");
  var activeFilter = "all";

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
      var active = countByStatus("new") + countByStatus("preparing") + countByStatus("ready");
      ordersBadge.textContent = active;
      ordersBadge.style.display = active ? "" : "none";
    }
  }
  function applyFilter() {
    var shown = 0;
    orderRows.forEach(function (row) {
      var match = activeFilter === "all" || row.getAttribute("data-status") === activeFilter;
      row.style.display = match ? "" : "none";
      if (match) shown++;
    });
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
    updateCounts();
    applyFilter();
  }

  // Advance buttons: move the row one step along the kitchen flow.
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
        // Served: the button becomes a receipt action (demo toast).
        btn.textContent = "Receipt";
        btn.classList.add("btn-ghost");
        btn.classList.remove("js-advance");
        btn.setAttribute("data-demo", "");
        btn.setAttribute("data-demo-text", "Receipt sent");
        wireDemoButton(btn);
      }
      updateCounts();
      applyFilter();
    });
  });

  /* ---------- Menu category tabs (menu.html) ---------- */
  var tabs = document.querySelectorAll("[data-category]");
  var menuCards = document.querySelectorAll("#menuGrid .menu-card");
  var menuCount = document.getElementById("menuCount");
  if (tabs.length && menuCards.length) {
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        tabs.forEach(function (t) { t.classList.remove("active"); });
        tab.classList.add("active");
        var want = tab.getAttribute("data-category");
        var shown = 0;
        menuCards.forEach(function (card) {
          var cat = card.getAttribute("data-category");
          var match = want === "all" || cat === want;
          card.style.display = match ? "" : "none";
          if (match) shown++;
        });
        if (menuCount) {
          menuCount.textContent = shown + (shown === 1 ? " item" : " items");
        }
      });
    });
  }

  /* ---------- Demo buttons (UI only) ----------
     Buttons that need a backend (Add Item, New Order, Receipt) show a short
     confirmation instead of doing nothing. Set data-demo-text to customise. */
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
