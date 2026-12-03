/* Northlight — Digital Agency Landing Page Template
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

  /* ---- Portfolio filter ---- */
  var filterBtns = document.querySelectorAll('.filter-btn');
  var workCards = document.querySelectorAll('.work-card');
  var workEmpty = document.getElementById('workEmpty');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      var visibleCount = 0;
      workCards.forEach(function (card) {
        var show = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('hidden', !show);
        if (show) visibleCount++;
      });
      if (workEmpty) workEmpty.hidden = visibleCount !== 0;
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

  /* ---- Contact form validation ---- */
  var form = document.getElementById('contactForm');
  if (form) {
    var fields = {
      name: { el: document.getElementById('name'), error: document.getElementById('nameError'),
        valid: function (v) { return v.trim().length >= 2; } },
      email: { el: document.getElementById('email'), error: document.getElementById('emailError'),
        valid: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); } },
      service: { el: document.getElementById('service'), error: document.getElementById('serviceError'),
        valid: function (v) { return v !== ''; } },
      budget: { el: document.getElementById('budget'), error: document.getElementById('budgetError'),
        valid: function (v) { return v !== ''; } },
      message: { el: document.getElementById('message'), error: document.getElementById('messageError'),
        valid: function (v) { return v.trim().length >= 20; } }
    };

    function validateField(key) {
      var f = fields[key];
      var ok = f.valid(f.el.value);
      var wrapper = f.el.closest('.form-field');
      if (wrapper) wrapper.classList.toggle('invalid', !ok);
      if (f.error) f.error.hidden = ok;
      return ok;
    }

    Object.keys(fields).forEach(function (key) {
      fields[key].el.addEventListener('blur', function () { validateField(key); });
      fields[key].el.addEventListener('input', function () {
        // Clear the error as soon as the field becomes valid
        if (fields[key].valid(fields[key].el.value)) validateField(key);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var allValid = true;
      Object.keys(fields).forEach(function (key) {
        if (!validateField(key)) allValid = false;
      });
      if (!allValid) {
        var firstInvalid = form.querySelector('.form-field.invalid input, .form-field.invalid select, .form-field.invalid textarea');
        if (firstInvalid) firstInvalid.focus();
        return;
      }
      // Demo form: no backend. Show confirmation and reset.
      // To go live, POST the FormData to your own endpoint here.
      var success = document.getElementById('formSuccess');
      if (success) success.hidden = false;
      form.reset();
      if (success) success.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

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
