/* Carewell Clinic — Landing Page Template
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

  /* ---- Generic filter helper (services + doctors) ---- */
  function setupFilter(buttons, cards, emptyMsg) {
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-filter');
        buttons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        var visible = 0;
        cards.forEach(function (card) {
          var attr = card.getAttribute('data-category') || card.getAttribute('data-specialty');
          var show = filter === 'all' || attr === filter;
          card.style.display = show ? '' : 'none';
          if (show) visible++;
        });
        if (emptyMsg) emptyMsg.hidden = visible !== 0;
      });
    });
  }

  setupFilter(
    document.querySelectorAll('#services .filter-btn'),
    document.querySelectorAll('.service-card'),
    document.getElementById('servicesEmpty')
  );
  setupFilter(
    document.querySelectorAll('.doc-filter'),
    document.querySelectorAll('.doctor-card'),
    document.getElementById('doctorsEmpty')
  );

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

  /* ---- Booking form ---- */
  var form = document.getElementById('bookingForm');
  var success = document.getElementById('bookingSuccess');
  var serviceSelect = document.getElementById('serviceSelect');
  var doctorSelect = document.getElementById('doctorSelect');
  var dateInput = document.getElementById('visitDate');

  // Date picker: today is the earliest bookable day
  var today = new Date();
  var yyyy = today.getFullYear();
  var mm = String(today.getMonth() + 1).padStart(2, '0');
  var dd = String(today.getDate()).padStart(2, '0');
  dateInput.min = yyyy + '-' + mm + '-' + dd;

  // Keep the doctor list in sync with the chosen service.
  // Each doctor option carries a data-services list; options that do
  // not cover the service are hidden. "First available" always stays.
  function syncDoctors() {
    var service = serviceSelect.value;
    var current = doctorSelect.value;
    var currentStillValid = false;
    doctorSelect.querySelectorAll('option[data-services]').forEach(function (opt) {
      var covers = opt.getAttribute('data-services').split(',');
      var show = !service || covers.indexOf(service) !== -1;
      opt.hidden = !show;
      if (show && opt.value === current) currentStillValid = true;
    });
    if (current && !currentStillValid) doctorSelect.value = '';
  }
  serviceSelect.addEventListener('change', syncDoctors);

  // Preselect service/doctor from service links, doctor cards, pricing
  function preselect(service, doctor) {
    if (service) {
      serviceSelect.value = service;
      syncDoctors();
    }
    if (doctor) doctorSelect.value = doctor;
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
  }
  document.querySelectorAll('.service-link').forEach(function (link) {
    link.addEventListener('click', function () {
      preselect(link.getAttribute('data-service'), '');
    });
  });
  document.querySelectorAll('.book-doctor').forEach(function (btn) {
    btn.addEventListener('click', function () {
      preselect(btn.getAttribute('data-service'), btn.getAttribute('data-doctor'));
    });
  });
  document.querySelectorAll('[data-plan-service]').forEach(function (link) {
    link.addEventListener('click', function () {
      preselect(link.getAttribute('data-plan-service'), 'First available');
    });
  });

  // Inline validation helpers
  function setError(id, message) {
    var err = document.getElementById('err-' + id);
    var field = document.getElementById(id).closest('.field');
    if (message) {
      err.textContent = message;
      err.hidden = false;
      field.classList.add('invalid');
    } else {
      err.textContent = '';
      err.hidden = true;
      field.classList.remove('invalid');
    }
  }

  function validate() {
    var ok = true;
    var name = document.getElementById('patientName').value.trim();
    var phone = document.getElementById('patientPhone').value.trim();
    var email = document.getElementById('patientEmail').value.trim();
    var service = serviceSelect.value;
    var doctor = doctorSelect.value;
    var date = dateInput.value;
    var time = document.getElementById('visitTime').value;

    if (name.length < 2) { setError('patientName', 'Please enter your full name.'); ok = false; }
    else setError('patientName', '');

    if (!/^[+()\-.\s\d]{7,20}$/.test(phone)) { setError('patientPhone', 'Please enter a valid phone number.'); ok = false; }
    else setError('patientPhone', '');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { setError('patientEmail', 'Please enter a valid email address.'); ok = false; }
    else setError('patientEmail', '');

    if (!service) { setError('serviceSelect', 'Please choose a service.'); ok = false; }
    else setError('serviceSelect', '');

    if (!doctor) { setError('doctorSelect', 'Please choose a doctor.'); ok = false; }
    else setError('doctorSelect', '');

    if (!date) { setError('visitDate', 'Please choose a date.'); ok = false; }
    else if (date < dateInput.min) { setError('visitDate', 'Please choose today or a future date.'); ok = false; }
    else setError('visitDate', '');

    if (!time) { setError('visitTime', 'Please choose a time.'); ok = false; }
    else setError('visitTime', '');

    return ok;
  }

  // Live-clear errors as the user fixes each field
  ['patientName', 'patientPhone', 'patientEmail', 'serviceSelect', 'doctorSelect', 'visitDate', 'visitTime'].forEach(function (id) {
    document.getElementById(id).addEventListener('input', function () {
      setError(id, '');
    });
    document.getElementById(id).addEventListener('change', function () {
      setError(id, '');
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var formError = document.getElementById('formError');
    if (!validate()) {
      formError.textContent = 'Please fix the highlighted fields above, then try again.';
      formError.hidden = false;
      var firstInvalid = form.querySelector('.field.invalid input, .field.invalid select');
      if (firstInvalid) firstInvalid.focus();
      return;
    }
    formError.hidden = true;

    // Demo confirmation: build the summary, no data leaves the page.
    var ref = 'CW-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    var dateObj = new Date(dateInput.value + 'T12:00:00');
    var prettyDate = dateObj.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    var rows = [
      ['Patient', document.getElementById('patientName').value.trim()],
      ['Service', serviceSelect.value],
      ['Doctor', doctorSelect.value],
      ['Date', prettyDate],
      ['Time', document.getElementById('visitTime').value]
    ];
    document.getElementById('successSummary').innerHTML = rows.map(function (r) {
      return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>';
    }).join('');
    document.getElementById('bookingRef').textContent = ref;

    form.hidden = true;
    success.hidden = false;
    success.classList.add('visible');
    success.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  document.getElementById('bookAnother').addEventListener('click', function () {
    form.reset();
    syncDoctors();
    success.hidden = true;
    form.hidden = false;
    form.scrollIntoView({ behavior: 'smooth' });
  });

  /* ---- Smooth scroll for anchor links (with sticky-header offset) ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      // Links that preselect booking options handle their own scrolling
      if (link.classList.contains('service-link') || link.classList.contains('book-doctor') || link.hasAttribute('data-plan-service')) return;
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
