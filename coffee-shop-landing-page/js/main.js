/* Ember Roast — Coffee Shop Landing Page Template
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

  /* ---- Menu filter tabs ---- */
  var tabBtns = document.querySelectorAll('.tab-btn');
  var menuItems = document.querySelectorAll('.menu-item');
  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');
      tabBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      menuItems.forEach(function (item) {
        var show = item.getAttribute('data-category') === filter;
        item.classList.toggle('hidden', !show);
      });
    });
  });

  /* ---- Gallery lightbox ---- */
  var lightbox = document.getElementById('lightbox');
  var lightboxArt = document.getElementById('lightboxArt');
  var lightboxCaption = document.getElementById('lightboxCaption');
  var lightboxClose = document.getElementById('lightboxClose');

  function openLightbox(tile) {
    var art = tile.querySelector('.gallery-art');
    var caption = tile.getAttribute('data-caption') || tile.querySelector('figcaption').textContent;
    lightboxArt.innerHTML = art.innerHTML;
    lightboxArt.className = 'lightbox-art ' + art.className.replace('gallery-art', '').trim();
    lightboxArt.style.background = getComputedStyle(art).background;
    lightboxCaption.textContent = caption;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }
  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }
  document.querySelectorAll('.gallery-tile').forEach(function (tile) {
    tile.addEventListener('click', function () { openLightbox(tile); });
    tile.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(tile);
      }
    });
  });
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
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

  /* ---- Reservation form validation ---- */
  var form = document.getElementById('bookingForm');
  var dateInput = document.getElementById('resDate');
  var successBox = document.getElementById('formSuccess');
  var successName = document.getElementById('successName');
  var successDetail = document.getElementById('successDetail');

  // No past dates: earliest selectable date is today
  var today = new Date();
  var yyyy = today.getFullYear();
  var mm = String(today.getMonth() + 1).padStart(2, '0');
  var dd = String(today.getDate()).padStart(2, '0');
  dateInput.min = yyyy + '-' + mm + '-' + dd;

  function setError(input, errId, hasError) {
    var err = document.getElementById(errId);
    input.classList.toggle('invalid', hasError);
    err.hidden = !hasError;
    return !hasError;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = document.getElementById('resName');
    var email = document.getElementById('resEmail');
    var time = document.getElementById('resTime');
    var guests = document.getElementById('resGuests');

    var okName = setError(name, 'errName', name.value.trim().length < 2);
    var okEmail = setError(email, 'errEmail', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()));
    var okDate = setError(dateInput, 'errDate', !dateInput.value || dateInput.value < dateInput.min);
    var okTime = setError(time, 'errTime', !time.value);
    var okGuests = setError(guests, 'errGuests', !guests.value);

    if (!(okName && okEmail && okDate && okTime && okGuests)) {
      // Focus the first field with an error
      var firstInvalid = form.querySelector('.invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Front-end demo: confirm on the page, nothing is sent anywhere.
    var firstName = name.value.trim().split(/\s+/)[0];
    successName.textContent = firstName;
    var dateLabel = new Date(dateInput.value + 'T12:00:00').toLocaleDateString('en-US', {
      weekday: 'long', month: 'long', day: 'numeric'
    });
    successDetail.textContent = 'Table for ' + guests.value.toLowerCase() + ' on ' + dateLabel +
      ' at ' + time.value + '. We will confirm by email at ' + email.value.trim() + ' shortly.';
    successBox.hidden = false;
    successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    form.reset();
  });

  // Clear an error as soon as the field is fixed
  form.querySelectorAll('input, select').forEach(function (field) {
    field.addEventListener('input', function () {
      field.classList.remove('invalid');
      var err = field.parentElement.querySelector('.field-error');
      if (err) err.hidden = true;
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
