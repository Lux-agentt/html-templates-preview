/* ============================================================
   Haven Estates — Property Landing Page Template
   Vanilla JavaScript only. No libraries, no build step.
   Features:
     1. Mobile navigation toggle
     2. Listing filters (type chips) + live text search + max price
     3. FAQ accordion
     4. Contact & agent forms: simple validation + success message
        (demo only — nothing is sent to a server)
     5. Smooth scrolling for in-page anchors
   ============================================================ */
(function () {
  'use strict';

  /* ---------- 1. Mobile navigation ---------- */
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('nav-links--open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.innerHTML = open ? '&times;' : '&#9776;';
    });
    // Close the menu after tapping a link (mobile)
    navLinks.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        navLinks.classList.remove('nav-links--open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.innerHTML = '&#9776;';
      }
    });
  }

  /* ---------- 2. Listing filter + search (index.html) ---------- */
  var grid = document.getElementById('listingGrid');
  if (grid) {
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.card'));
    var chips = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
    var searchInput = document.getElementById('qLocation');
    var typeSelect = document.getElementById('qType');
    var priceSelect = document.getElementById('qPrice');
    var searchPanel = document.getElementById('searchPanel');
    var emptyState = document.getElementById('emptyState');
    var activeType = 'all';

    // Price lookup: read the price from the card's price tag text.
    function cardPrice(card) {
      var tag = card.querySelector('.card__price-tag');
      if (!tag) return Infinity;
      var n = parseInt(tag.textContent.replace(/[^0-9]/g, ''), 10);
      return isNaN(n) ? Infinity : n;
    }

    function applyFilters() {
      var query = searchInput ? searchInput.value.trim().toLowerCase() : '';
      var maxPrice = priceSelect && priceSelect.value !== 'any'
        ? parseInt(priceSelect.value, 10) : Infinity;
      var visible = 0;

      cards.forEach(function (card) {
        var typeOk = activeType === 'all' || card.getAttribute('data-type') === activeType;
        var haystack = (card.getAttribute('data-search') || '') + ' ' +
          card.textContent.toLowerCase();
        var queryOk = !query || haystack.indexOf(query) !== -1;
        var priceOk = cardPrice(card) <= maxPrice;
        var show = typeOk && queryOk && priceOk;
        card.style.display = show ? '' : 'none';
        if (show) visible++;
      });

      if (emptyState) emptyState.classList.toggle('empty-state--show', visible === 0);
    }

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chips.forEach(function (c) { c.classList.remove('chip--active'); });
        chip.classList.add('chip--active');
        activeType = chip.getAttribute('data-filter');
        // Keep the hero search select in sync with the chip.
        if (typeSelect) typeSelect.value = activeType;
        applyFilters();
      });
    });

    if (searchInput) searchInput.addEventListener('input', applyFilters);
    if (priceSelect) priceSelect.addEventListener('change', applyFilters);
    if (typeSelect) {
      typeSelect.addEventListener('change', function () {
        activeType = typeSelect.value;
        chips.forEach(function (c) {
          c.classList.toggle('chip--active', c.getAttribute('data-filter') === activeType);
        });
        applyFilters();
      });
    }

    // The hero search form filters the grid in place (no page reload).
    if (searchPanel) {
      searchPanel.addEventListener('submit', function (e) {
        e.preventDefault();
        activeType = typeSelect ? typeSelect.value : 'all';
        chips.forEach(function (c) {
          c.classList.toggle('chip--active', c.getAttribute('data-filter') === activeType);
        });
        applyFilters();
        document.getElementById('listings').scrollIntoView({ behavior: 'smooth' });
      });
    }
  }

  /* ---------- 3. FAQ accordion ---------- */
  var faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    var btn = item.querySelector('.faq-item__q');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var isOpen = item.classList.contains('faq-item--open');
      // Close the others — one open at a time.
      faqItems.forEach(function (other) {
        other.classList.remove('faq-item--open');
        var b = other.querySelector('.faq-item__q');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('faq-item--open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- 4. Form validation helpers ---------- */
  function showError(id, show) {
    var el = document.getElementById(id);
    if (el) el.classList.toggle('form-error--show', !!show);
  }
  function isEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  }
  function isPhone(v) {
    return v.replace(/[^0-9]/g, '').length >= 7;
  }

  // Contact form (index.html)
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('cfName');
      var phone = document.getElementById('cfPhone');
      var email = document.getElementById('cfEmail');
      var ok = true;

      var nameBad = !name.value.trim();
      showError('errName', nameBad);
      if (nameBad) ok = false;

      var phoneBad = !isPhone(phone.value);
      showError('errPhone', phoneBad);
      if (phoneBad) ok = false;

      var emailBad = !isEmail(email.value.trim());
      showError('errEmail', emailBad);
      if (emailBad) ok = false;

      if (!ok) return;
      var success = document.getElementById('formSuccess');
      if (success) success.classList.add('form-success--show');
      contactForm.reset();
    });
  }

  // Agent form (listing.html)
  var agentForm = document.getElementById('agentForm');
  if (agentForm) {
    agentForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('afName');
      var email = document.getElementById('afEmail');
      var ok = true;

      var nameBad = !name.value.trim();
      showError('errAfName', nameBad);
      if (nameBad) ok = false;

      var emailBad = !isEmail(email.value.trim());
      showError('errAfEmail', emailBad);
      if (emailBad) ok = false;

      if (!ok) return;
      var success = document.getElementById('agentSuccess');
      if (success) success.classList.add('form-success--show');
      agentForm.reset();
    });
  }

  /* ---------- 5. Smooth scrolling (fallback for older browsers) ---------- */
  // Modern browsers already smooth-scroll via CSS `scroll-behavior: smooth`.
  // This only patches anchor clicks when that CSS is unsupported.
  if (!('scrollBehavior' in document.documentElement.style)) {
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        if (id.length < 2) return;
        var target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView();
        }
      });
    });
  }
})();
