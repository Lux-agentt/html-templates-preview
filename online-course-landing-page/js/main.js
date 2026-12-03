/* Skillpath — Online Course Landing Page Template
   Vanilla JS only. No libraries, no build step. */

(function () {
  'use strict';

  /* ---- Header shadow on scroll ---- */
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Mobile nav toggle ---- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('mainNav');
  if (toggle && nav) {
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
  }

  /* ---- FAQ accordion (one open at a time) ---- */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var btn = item.querySelector('.faq-question');
    var answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;
    btn.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      // Close all others in the same list
      var list = item.closest('.faq-list');
      if (list) {
        list.querySelectorAll('.faq-item.open').forEach(function (other) {
          other.classList.remove('open');
          other.querySelector('.faq-answer').style.maxHeight = null;
          other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        });
      }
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

  /* ---- Course search + category filter (live) ---- */
  var searchInput = document.getElementById('courseSearch');
  var grid = document.getElementById('coursesGrid');
  var countEl = document.getElementById('courseCount');
  var noResults = document.getElementById('noResults');
  var filterBtns = document.querySelectorAll('.filter-btn');
  var activeFilter = 'all';

  function applyCourseFilter() {
    if (!grid) return;
    var query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    var cards = grid.querySelectorAll('.course-card');
    var visible = 0;
    cards.forEach(function (card) {
      var inCategory = activeFilter === 'all' || card.getAttribute('data-category') === activeFilter;
      var haystack = ((card.getAttribute('data-title') || '') + ' ' +
        (card.getAttribute('data-keywords') || '') + ' ' +
        card.textContent).toLowerCase();
      var matchesQuery = !query || haystack.indexOf(query) !== -1;
      var show = inCategory && matchesQuery;
      card.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    if (countEl) {
      countEl.textContent = 'Showing ' + visible + ' of ' + cards.length + ' courses' +
        (query ? ' for "' + query + '"' : '');
    }
    if (noResults) noResults.hidden = visible !== 0;
  }

  if (searchInput) searchInput.addEventListener('input', applyCourseFilter);
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeFilter = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      applyCourseFilter();
    });
  });

  /* ---- Course detail page: load course by ?course= slug ---- */
  var COURSE_DATA = {
    'ui-design': {
      title: 'UI Design Foundations',
      category: 'Design',
      tagline: 'Learn layout, type, color, and components in Figma — then redesign a real app screen by screen, with weekly critiques.',
      rating: '4.8', reviews: '1,620', students: '2,740 students enrolled',
      mentor: 'Sara Mendez', mentorRole: ' — Product Designer, Brightline',
      mentorName: 'Sara Mendez', mentorTitle: 'Product Designer, Brightline · 8 years in product design',
      mentorBio: 'Sara led design at two agencies before going in-house at Brightline. She runs the weekly design critique and reviews every student portfolio before graduation.',
      initials: 'SM', price: '$59', oldPrice: '$99',
      hours: '18 hours', lessons: '64 lessons',
      syllabus: '4 modules · 64 lessons · 18 hours of video · 3 projects',
      learn: [
        'Design clean layouts with grids, spacing, and hierarchy',
        'Choose type pairings and color systems that work together',
        'Build reusable components and design systems in Figma',
        'Prototype flows and test them with real users',
        'Present design decisions to stakeholders with confidence',
        'Finish with a full app redesign for your portfolio'
      ]
    },
    'data-python': {
      title: 'Data Analysis with Python',
      category: 'Data',
      tagline: 'Clean messy datasets, find the story in the numbers, and present it clearly with pandas, SQL, and charts that persuade.',
      rating: '4.9', reviews: '1,305', students: '2,845 students enrolled',
      mentor: 'Daniel Kim', mentorRole: ' — Data Lead, Fieldset',
      mentorName: 'Daniel Kim', mentorTitle: 'Data Lead, Fieldset · 7 years in data',
      mentorBio: 'Daniel moved from a support role into data in two years and now leads the data team at Fieldset. He teaches the way he learned: on real, messy datasets, not textbook tables.',
      initials: 'DK', price: '$79', oldPrice: '$129',
      hours: '26 hours', lessons: '92 lessons',
      syllabus: '5 modules · 92 lessons · 26 hours of video · 5 projects',
      learn: [
        'Clean and reshape messy data with pandas',
        'Query databases with SQL, including joins and window functions',
        'Find patterns with descriptive statistics and grouping',
        'Build charts that make the insight obvious at a glance',
        'Write a short analysis report a manager will actually read',
        'Finish with a portfolio analysis of a public dataset'
      ]
    },
    'content-marketing': {
      title: 'Content Marketing That Converts',
      category: 'Marketing',
      tagline: 'A repeatable system for articles, email, and social that bring in customers — not just clicks. Includes 12 proven templates.',
      rating: '4.7', reviews: '980', students: '980 students enrolled',
      mentor: 'Amara Okafor', mentorRole: ' — Growth Lead, Corelink',
      mentorName: 'Amara Okafor', mentorTitle: 'Growth Lead, Corelink · 6 years in growth',
      mentorBio: 'Amara grew a newsletter from zero to 40,000 readers and now leads growth at Corelink. Every template in this course is one she still uses with her own team.',
      initials: 'AO', price: '$49', oldPrice: '$89',
      hours: '14 hours', lessons: '48 lessons',
      syllabus: '4 modules · 48 lessons · 14 hours of video · 12 templates',
      learn: [
        'Find topics your audience already searches for',
        'Write articles structured to rank and to convert',
        'Turn one article into a week of email and social posts',
        'Build an email sequence that sells without shouting',
        'Measure what works and double down on it',
        'Finish with a 30-day content plan for your own product'
      ]
    },
    'freelancing': {
      title: 'Freelancing: From First Client to Full Calendar',
      category: 'Business',
      tagline: 'Price your work, write proposals that get answered, and build a pipeline that keeps you booked three months ahead.',
      rating: '4.8', reviews: '1,120', students: '1,480 students enrolled',
      mentor: 'Sara Mendez', mentorRole: ' — Independent Designer',
      mentorName: 'Sara Mendez', mentorTitle: 'Independent Designer · 8 years freelancing',
      mentorBio: 'Sara has freelanced full-time for eight years after leaving agency life. She shares the exact proposals, contracts, and pricing sheets she uses with her own clients.',
      initials: 'SM', price: '$69', oldPrice: '$119',
      hours: '11 hours', lessons: '39 lessons',
      syllabus: '4 modules · 39 lessons · 11 hours of video · 6 templates',
      learn: [
        'Price your work so you earn well without scaring clients off',
        'Write proposals that get answered — with real examples',
        'Find clients without cold-pitching strangers all day',
        'Set up contracts, invoices, and boundaries that protect you',
        'Turn one-off jobs into retainers and repeat work',
        'Finish with a 90-day plan to a full calendar'
      ]
    },
    'react-practice': {
      title: 'React in Practice: Ship Real Apps',
      category: 'Development',
      tagline: 'Hooks, state, routing, and data fetching — taught by building and deploying three production-style apps, not toy examples.',
      rating: '4.8', reviews: '1,540', students: '2,845 students enrolled',
      mentor: 'Daniel Kim', mentorRole: ' — Frontend Lead, Fieldset',
      mentorName: 'Daniel Kim', mentorTitle: 'Frontend Lead, Fieldset · 8 years in frontend',
      mentorBio: 'Daniel leads the frontend team at Fieldset, where he reviews React code every day. He teaches the patterns his team actually uses — and the mistakes he sees juniors make most.',
      initials: 'DK', price: '$79', oldPrice: '$129',
      hours: '22 hours', lessons: '76 lessons',
      syllabus: '5 modules · 76 lessons · 22 hours of video · 3 apps',
      learn: [
        'Build React apps with components, props, and state',
        'Manage complex state with hooks and context',
        'Fetch data, handle loading and error states properly',
        'Add routing and protected pages to a real app',
        'Test the parts that matter and skip the parts that do not',
        'Deploy three production-style apps to your portfolio'
      ]
    }
  };

  function setText(id, value) {
    var el = document.getElementById(id);
    if (el && value) el.textContent = value;
  }

  var params = new URLSearchParams(window.location.search);
  var slug = params.get('course');
  if (slug && COURSE_DATA[slug] && document.getElementById('courseTitle')) {
    var c = COURSE_DATA[slug];
    document.title = c.title + ' — Skillpath';
    setText('courseTitle', c.title);
    setText('courseTagline', c.tagline);
    setText('courseCat', c.category);
    setText('crumbCat', c.category);
    setText('courseRating', c.rating);
    setText('courseReviews', c.reviews);
    setText('courseStudents', c.students);
    setText('courseMentor', c.mentor);
    setText('courseMentorRole', c.mentorRole);
    setText('mentorName', c.mentorName);
    setText('mentorRole', c.mentorTitle);
    setText('mentorBio', c.mentorBio);
    setText('mentorInitials', c.initials);
    setText('coursePrice', c.price);
    setText('courseOldPrice', c.oldPrice);
    setText('courseHours', c.hours);
    setText('courseLessons', c.lessons);
    setText('syllabusSummary', c.syllabus);
    var learnList = document.getElementById('learnList');
    if (learnList && c.learn) {
      learnList.innerHTML = '';
      c.learn.forEach(function (item) {
        var li = document.createElement('li');
        li.textContent = item;
        learnList.appendChild(li);
      });
    }
    // The syllabus modules stay as the generic 6-module outline on the
    // default page; for other courses the summary line above is updated
    // and the module list is hidden to avoid showing the wrong outline.
    var syllabusList = document.getElementById('syllabusList');
    if (syllabusList) {
      syllabusList.innerHTML = '<p class="section-sub">Full module breakdown for this course is included after enrollment. ' +
        'The course covers ' + c.syllabus.toLowerCase() + '.</p>';
    }
  }

  /* ---- Form validation (shared helper) ---- */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  /* Signup form (index.html) */
  var signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('signupName');
      var email = document.getElementById('signupEmail');
      var msg = document.getElementById('signupMessage');
      var ok = true;
      [name, email].forEach(function (f) { f.classList.remove('error'); });
      if (!name.value.trim()) { name.classList.add('error'); ok = false; }
      if (!isValidEmail(email.value.trim())) { email.classList.add('error'); ok = false; }
      if (!ok) {
        msg.textContent = 'Please enter your name and a valid email address.';
        msg.className = 'form-message error';
        return;
      }
      msg.textContent = 'Welcome aboard, ' + name.value.trim().split(' ')[0] +
        '! Check ' + email.value.trim() + ' for your free lessons.';
      msg.className = 'form-message success';
      signupForm.reset();
    });
  }

  /* Enroll form (course.html) */
  var enrollForm = document.getElementById('enrollForm');
  if (enrollForm) {
    enrollForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = document.getElementById('enrollEmail');
      var msg = document.getElementById('enrollMessage');
      email.classList.remove('error');
      if (!isValidEmail(email.value.trim())) {
        email.classList.add('error');
        msg.textContent = 'Please enter a valid email address to enroll.';
        msg.className = 'form-message error';
        return;
      }
      msg.textContent = 'You are on the list! Enrollment details were sent to ' + email.value.trim() + '.';
      msg.className = 'form-message success';
      enrollForm.reset();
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
