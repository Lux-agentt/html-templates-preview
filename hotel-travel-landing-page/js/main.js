/* Azure Stay — Hotel & Travel Landing Page Template
   Vanilla JS only. No libraries, no build step. */

(function () {
  'use strict';

  /* ---- Header shadow on scroll ---- */
  var header = document.querySelector('.site-header');
  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Mobile nav toggle ---- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('mainNav');
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  // Close the menu when a nav link is tapped
  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---- FAQ accordion (one open at a time) ---- */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var btn = item.querySelector('.faq-question');
    var answer = item.querySelector('.faq-answer');
    btn.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      // Close all others
      document.querySelectorAll('.faq-item.open').forEach(function (other) {
        other.classList.remove('open');
        other.querySelector('.faq-answer').style.maxHeight = null;
        other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });
      // Toggle this one
      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---- Smooth scroll for anchor links (with sticky-header offset) ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      var offset = target.id === 'top' ? 0 : 84;
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - offset,
        behavior: 'smooth'
      });
    });
  });

  /* ---- Room filtering (type + max price, live) ---- */
  var roomCards = Array.prototype.slice.call(document.querySelectorAll('.room-card'));
  var typeBtns = document.querySelectorAll('.filter-btn');
  var maxPriceSelect = document.getElementById('maxPrice');
  var filterCount = document.getElementById('filterCount');
  var noResults = document.getElementById('noResults');
  var activeType = 'all';

  function applyFilters() {
    var maxPrice = parseInt(maxPriceSelect.value, 10);
    var visible = 0;
    roomCards.forEach(function (card) {
      var typeOk = activeType === 'all' || card.getAttribute('data-type') === activeType;
      var priceOk = parseInt(card.getAttribute('data-price'), 10) <= maxPrice;
      var show = typeOk && priceOk;
      card.classList.toggle('hidden', !show);
      if (show) visible++;
    });
    noResults.hidden = visible !== 0;
    filterCount.textContent = visible + ' of ' + roomCards.length + ' rooms shown';
  }

  typeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeType = btn.getAttribute('data-type');
      typeBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      applyFilters();
    });
  });
  maxPriceSelect.addEventListener('change', applyFilters);
  applyFilters();

  /* ---- Hero search: validate, then filter rooms & prefill booking ---- */
  var searchForm = document.getElementById('searchForm');
  var searchNote = document.getElementById('searchNote');
  var searchCheckin = document.getElementById('searchCheckin');
  var searchCheckout = document.getElementById('searchCheckout');
  var searchGuests = document.getElementById('searchGuests');

  function dateFromInput(value) {
    if (!value) return null;
    var parts = value.split('-');
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }
  function nightsBetween(a, b) {
    return Math.round((b - a) / 86400000);
  }
  function fmtDate(d) {
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  searchForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var ci = dateFromInput(searchCheckin.value);
    var co = dateFromInput(searchCheckout.value);
    var guests = parseInt(searchGuests.value, 10);

    if (!ci || !co) {
      searchNote.textContent = 'Pick a check-in and a check-out date to search rooms.';
      return;
    }
    if (ci < today) {
      searchNote.textContent = 'Check-in cannot be in the past. Pick a future date.';
      return;
    }
    if (co <= ci) {
      searchNote.textContent = 'Check-out must be after check-in.';
      return;
    }
    var nights = nightsBetween(ci, co);
    // Prefill the booking form with the searched dates and guests
    document.getElementById('bookCheckin').value = searchCheckin.value;
    document.getElementById('bookCheckout').value = searchCheckout.value;
    document.getElementById('bookGuests').value = String(guests);
    updateSummary();
    searchNote.textContent = nights + (nights === 1 ? ' night' : ' nights') + ' in Costa Azul, ' +
      guests + (guests === 1 ? ' guest' : ' guests') +
      ' — rooms below, dates copied into the booking form.';
    document.getElementById('rooms').scrollIntoView({ behavior: 'smooth' });
  });

  /* ---- "Book this room" buttons preselect the room in the form ---- */
  document.querySelectorAll('.book-room').forEach(function (link) {
    link.addEventListener('click', function () {
      var roomName = link.getAttribute('data-room');
      var select = document.getElementById('bookRoom');
      for (var i = 0; i < select.options.length; i++) {
        if (select.options[i].value === roomName) {
          select.selectedIndex = i;
          break;
        }
      }
      updateSummary();
    });
  });

  /* ---- Booking price summary (live) ---- */
  var TAX_RATE = 0.12;
  var SERVICE_FEE = 25;
  var bookRoom = document.getElementById('bookRoom');
  var bookCheckin = document.getElementById('bookCheckin');
  var bookCheckout = document.getElementById('bookCheckout');
  var bookGuests = document.getElementById('bookGuests');

  function money(n) {
    return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
  }

  function updateSummary() {
    var opt = bookRoom.options[bookRoom.selectedIndex];
    var price = parseInt(opt.getAttribute('data-price'), 10);
    var capacity = parseInt(opt.getAttribute('data-capacity'), 10);
    var guests = parseInt(bookGuests.value, 10);
    var ci = dateFromInput(bookCheckin.value);
    var co = dateFromInput(bookCheckout.value);

    document.getElementById('sumRoom').textContent = opt.value;
    document.getElementById('sumGuests').textContent = guests + (guests === 1 ? ' guest' : ' guests') +
      (guests > capacity ? ' — exceeds room capacity (' + capacity + ')' : '');

    var breakdown = document.getElementById('summaryBreakdown');
    if (ci && co && co > ci) {
      var nights = nightsBetween(ci, co);
      var subtotal = price * nights;
      var tax = Math.round(subtotal * TAX_RATE);
      var total = subtotal + tax + SERVICE_FEE;
      document.getElementById('sumDates').textContent = fmtDate(ci) + ' → ' + fmtDate(co);
      document.getElementById('sumNights').textContent = nights + (nights === 1 ? ' night' : ' nights');
      document.getElementById('sumRateLabel').textContent = money(price) + ' × ' + nights + (nights === 1 ? ' night' : ' nights');
      document.getElementById('sumSubtotal').textContent = money(subtotal);
      document.getElementById('sumTax').textContent = money(tax);
      document.getElementById('sumFee').textContent = money(SERVICE_FEE);
      document.getElementById('sumTotal').textContent = money(total);
      breakdown.hidden = false;
    } else {
      document.getElementById('sumDates').textContent = 'Pick your dates';
      document.getElementById('sumNights').textContent = '—';
      document.getElementById('sumTotal').textContent = '—';
      breakdown.hidden = true;
    }
  }

  [bookRoom, bookCheckin, bookCheckout, bookGuests].forEach(function (el) {
    el.addEventListener('change', updateSummary);
  });
  updateSummary();

  /* ---- Booking form validation + success ---- */
  var bookingForm = document.getElementById('bookingForm');
  var formError = document.getElementById('formError');
  var successBox = document.getElementById('bookingSuccess');

  function setFieldError(input, errEl, message) {
    if (message) {
      input.classList.add('invalid');
      errEl.textContent = message;
      errEl.hidden = false;
    } else {
      input.classList.remove('invalid');
      errEl.textContent = '';
      errEl.hidden = true;
    }
  }

  bookingForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = document.getElementById('guestName').value.trim();
    var email = document.getElementById('guestEmail').value.trim();
    var opt = bookRoom.options[bookRoom.selectedIndex];
    var capacity = parseInt(opt.getAttribute('data-capacity'), 10);
    var guests = parseInt(bookGuests.value, 10);
    var ci = dateFromInput(bookCheckin.value);
    var co = dateFromInput(bookCheckout.value);
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var errors = [];

    if (name.length < 2) errors.push('name');
    setFieldError(document.getElementById('guestName'), document.getElementById('errName'),
      name.length < 2 ? 'Please enter your full name.' : '');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('email');
    setFieldError(document.getElementById('guestEmail'), document.getElementById('errEmail'),
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Please enter a valid email address.');
    if (!ci) errors.push('checkin');
    setFieldError(bookCheckin, document.getElementById('errCheckin'),
      !ci ? 'Pick a check-in date.' : (ci < today ? 'Check-in cannot be in the past.' : ''));
    if (ci && ci < today) errors.push('checkin');
    if (!co) errors.push('checkout');
    setFieldError(bookCheckout, document.getElementById('errCheckout'),
      !co ? 'Pick a check-out date.' : (ci && co <= ci ? 'Check-out must be after check-in.' : ''));
    if (ci && co && co <= ci) errors.push('checkout');
    if (guests > capacity) errors.push('guests');
    setFieldError(bookGuests, document.getElementById('errGuests'),
      guests > capacity
        ? 'This room sleeps ' + capacity + ' — pick a larger room or fewer guests.'
        : '');

    if (errors.length) {
      formError.textContent = 'Please fix the highlighted fields before submitting.';
      formError.hidden = false;
      return;
    }
    formError.hidden = true;

    // Success: generate a reference and show it in the summary panel
    var ref = 'AZ-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    document.getElementById('successName').textContent = name.split(' ')[0];
    document.getElementById('successRef').textContent = ref;
    document.getElementById('successEmail').textContent = email;
    successBox.hidden = false;
    successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  /* ---- Reveal-on-scroll animation ---- */
  var revealEls = document.querySelectorAll('.reveal');
  function revealInView() {
    revealEls.forEach(function (el) {
      if (el.classList.contains('visible')) return;
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) el.classList.add('visible');
    });
  }
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { observer.observe(el); });
  }
  // Safety net: if IntersectionObserver never fires (odd environments,
  // headless screenshots), reveal anything already in view after 1s.
  // Content must never stay invisible because an API misbehaved.
  window.addEventListener('load', function () {
    setTimeout(revealInView, 1000);
  });
})();
