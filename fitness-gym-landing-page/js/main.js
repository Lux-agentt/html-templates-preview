/* Forge Fitness — Gym Landing Page Template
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

  /* ---- Pricing toggle: monthly / yearly ---- */
  var toggleBtns = document.querySelectorAll('.toggle-btn');
  toggleBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var billing = btn.getAttribute('data-billing');
      toggleBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      document.querySelectorAll('.price .amount').forEach(function (amount) {
        amount.textContent = amount.getAttribute('data-' + billing);
      });
      document.querySelectorAll('.price-note[data-note-monthly]').forEach(function (note) {
        note.textContent = note.getAttribute('data-note-' + billing);
      });
    });
  });

  /* ---- Schedule day filter ---- */
  var dayBtns = document.querySelectorAll('.day-btn');
  var rows = document.querySelectorAll('#scheduleBody tr');
  var emptyMsg = document.getElementById('scheduleEmpty');
  dayBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var day = btn.getAttribute('data-day');
      dayBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      var visible = 0;
      rows.forEach(function (row) {
        var show = day === 'all' || row.getAttribute('data-day') === day;
        row.classList.toggle('hidden', !show);
        if (show) visible++;
      });
      emptyMsg.hidden = visible > 0;
    });
  });

  /* ---- BMI calculator ----
     BMI = weight (kg) / height (m)^2. Metric only; inputs are
     validated before any calculation runs. */
  var bmiForm = document.getElementById('bmiForm');
  var bmiError = document.getElementById('bmiError');
  var bmiResult = document.getElementById('bmiResult');
  var bmiValue = document.getElementById('bmiValue');
  var bmiCategory = document.getElementById('bmiCategory');
  var bmiAdvice = document.getElementById('bmiAdvice');

  function bmiBand(bmi) {
    if (bmi < 18.5) return {
      label: 'Underweight',
      advice: 'You are below the healthy range. A coach can build a strength + nutrition plan focused on gaining lean muscle — book a free intro session to start.'
    };
    if (bmi < 25) return {
      label: 'Healthy weight',
      advice: 'You are in the healthy range. Strength training 2–3 times a week is the best way to stay there and keep improving — try the Pro plan free for a week.'
    };
    if (bmi < 30) return {
      label: 'Overweight',
      advice: 'You are above the healthy range. A mix of HIIT and strength, plus a simple nutrition plan, is the most reliable route — our coaches start with small, sustainable changes.'
    };
    return {
      label: 'Obese',
      advice: 'You are well above the healthy range. Start gently: low-impact classes like Yoga & Mobility and coached strength, with a coach tracking progress with you. No crash diets, no judgement.'
    };
  }

  bmiForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var heightCm = parseFloat(document.getElementById('bmiHeight').value);
    var weightKg = parseFloat(document.getElementById('bmiWeight').value);

    bmiError.hidden = true;
    bmiResult.hidden = true;

    if (!heightCm || heightCm < 120 || heightCm > 230 ||
        !weightKg || weightKg < 30 || weightKg > 300) {
      bmiError.textContent = 'Enter a height between 120 and 230 cm and a weight between 30 and 300 kg.';
      bmiError.hidden = false;
      return;
    }

    var heightM = heightCm / 100;
    var bmi = weightKg / (heightM * heightM);
    var band = bmiBand(bmi);
    bmiValue.textContent = bmi.toFixed(1);
    bmiCategory.textContent = band.label;
    bmiAdvice.textContent = band.advice;
    bmiResult.hidden = false;
  });

  /* ---- Contact form validation ----
     Front-end only: validates, then shows a success message.
     Wire the submit handler to your own backend / form service
     (Formspree, Netlify Forms, or your own endpoint) to receive
     the messages — see README.md. */
  var contactForm = document.getElementById('contactForm');
  var contactError = document.getElementById('contactError');
  var contactSuccess = document.getElementById('contactSuccess');
  var nameInput = document.getElementById('contactName');
  var emailInput = document.getElementById('contactEmail');
  var messageInput = document.getElementById('contactMessage');

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    contactError.hidden = true;
    contactSuccess.hidden = true;
    [nameInput, emailInput, messageInput].forEach(function (input) {
      input.classList.remove('invalid');
    });

    var problems = [];
    if (!nameInput.value.trim()) {
      problems.push('your name');
      nameInput.classList.add('invalid');
    }
    var email = emailInput.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      problems.push('a valid email address');
      emailInput.classList.add('invalid');
    }
    if (messageInput.value.trim().length < 10) {
      problems.push('a message of at least 10 characters');
      messageInput.classList.add('invalid');
    }

    if (problems.length) {
      contactError.textContent = 'Please add ' + problems.join(', ') + '.';
      contactError.hidden = false;
      return;
    }

    // Demo behaviour: show success, clear the form.
    // Replace this block with a fetch() to your form endpoint.
    contactSuccess.hidden = false;
    contactForm.reset();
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
