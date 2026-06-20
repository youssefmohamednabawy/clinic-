/* ============================================
   Dr. Nermen Safwat - Premium Clinic Scripts
   GSAP + Intersection Observer + 3D Tilt
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ===== PAGE LOADER ===== */
  const loader = document.getElementById('pageLoader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('loaded');
      document.body.style.overflow = '';
      initAnimations();
    }, 1800);
  });
  // Fallback: hide loader after 4s max
  setTimeout(() => {
    loader.classList.add('loaded');
    document.body.style.overflow = '';
  }, 4000);
  document.body.style.overflow = 'hidden';

  /* ===== CUSTOM CURSOR ===== */
  const cursorDot = document.getElementById('cursorDot');
  const cursorGlow = document.getElementById('cursorGlow');
  let mouseX = 0, mouseY = 0, glowX = 0, glowY = 0;

  if (window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = mouseX + 'px';
      cursorDot.style.top = mouseY + 'px';
    });

    function animateCursor() {
      glowX += (mouseX - glowX) * 0.15;
      glowY += (mouseY - glowY) * 0.15;
      cursorGlow.style.left = glowX + 'px';
      cursorGlow.style.top = glowY + 'px';
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effect on interactive elements
    const hoverTargets = 'a, button, .result-card, .tilt-card, .procedure-card, .filter-btn, .rfilter-btn, input, select, textarea';
    document.querySelectorAll(hoverTargets).forEach(el => {
      el.addEventListener('mouseenter', () => cursorGlow.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursorGlow.classList.remove('hover'));
    });
  } else {
    cursorDot.style.display = 'none';
    cursorGlow.style.display = 'none';
  }

  /* ===== HEADER SCROLL STATE ===== */
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });

  /* ===== MOBILE MENU (DRAWER) ===== */
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const navClose = document.getElementById('navClose');
  const navOverlay = document.getElementById('navOverlay');

  function openNav() {
    navLinks.classList.add('open');
    navOverlay.classList.add('active');
    document.body.classList.add('nav-open');
    document.body.style.overflow = 'hidden';
  }
  function closeNav() {
    navLinks.classList.remove('open');
    navOverlay.classList.remove('active');
    document.body.classList.remove('nav-open');
    document.body.style.overflow = '';
  }

  menuToggle.addEventListener('click', () => {
    navLinks.classList.contains('open') ? closeNav() : openNav();
  });
  if (navClose) navClose.addEventListener('click', closeNav);
  if (navOverlay) navOverlay.addEventListener('click', closeNav);
  navLinks.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', closeNav)
  );

  /* ===== HERO PARTICLES ===== */
  const particlesContainer = document.getElementById('heroParticles');
  if (particlesContainer) {
    for (let i = 0; i < 6; i++) {
      const p = document.createElement('div');
      p.classList.add('particle');
      p.style.left = (10 + Math.random() * 80) + '%';
      p.style.top = (20 + Math.random() * 60) + '%';
      p.style.width = (3 + Math.random() * 5) + 'px';
      p.style.height = p.style.width;
      p.style.animationDelay = (-Math.random() * 8) + 's';
      p.style.animationDuration = (7 + Math.random() * 6) + 's';
      particlesContainer.appendChild(p);
    }
  }

  /* ===== 3D TILT EFFECT ===== */
  const tiltCards = document.querySelectorAll('.tilt-card');
  const isTouchDevice = 'ontouchstart' in window;

  if (!isTouchDevice) {
    tiltCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -6;
        const rotateY = ((x - centerX) / centerX) * 6;
        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.01)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
      });
    });
  }

  /* ===== HERO PARALLAX ===== */
  const heroVisual = document.querySelector('.hero-visual');
  if (heroVisual && !isTouchDevice) {
    const heroFrame = heroVisual.querySelector('.hero-frame');
    const heroImg = heroVisual.querySelector('img');

    heroVisual.addEventListener('mousemove', (e) => {
      const rect = heroVisual.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      if (heroImg) heroImg.style.transform = `translate(${x * 10}px, ${y * 10}px) scale(1.03)`;
      if (heroFrame) heroFrame.style.transform = `translate(${x * -15}px, ${y * -15}px)`;
    });

    heroVisual.addEventListener('mouseleave', () => {
      if (heroImg) heroImg.style.transform = '';
      if (heroFrame) heroFrame.style.transform = '';
    });
  }

  /* ===== BEFORE / AFTER SLIDER ===== */
  const slider = document.getElementById('baSlider');
  const afterWrap = document.getElementById('baAfterWrap');
  const handle = document.getElementById('baHandle');
  let dragging = false;

  if (slider && afterWrap && handle) {
    function moveSlider(x) {
      const rect = slider.getBoundingClientRect();
      let pct = ((x - rect.left) / rect.width) * 100;
      pct = Math.max(2, Math.min(98, pct));
      afterWrap.style.width = pct + '%';
      handle.style.left = pct + '%';
    }

    slider.addEventListener('mousedown', e => { dragging = true; moveSlider(e.clientX); });
    window.addEventListener('mousemove', e => { if (dragging) moveSlider(e.clientX); });
    window.addEventListener('mouseup', () => dragging = false);

    // Touch events for mobile
    slider.addEventListener('touchstart', e => {
      dragging = true;
      moveSlider(e.touches[0].clientX);
    }, { passive: true });
    slider.addEventListener('touchmove', e => {
      if (dragging) {
        e.preventDefault();
        moveSlider(e.touches[0].clientX);
      }
    }, { passive: false });
    window.addEventListener('touchend', () => dragging = false);
  }

  /* ===== RESULTS GALLERY FILTERS ===== */
  const filterBtns = document.querySelectorAll('.rfilter-btn');
  const resultCards = document.querySelectorAll('.result-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      resultCards.forEach(card => {
        const cat = card.dataset.category;
        if (filter === 'all' || cat === filter) {
          card.style.display = '';
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.transition = 'opacity 0.5s, transform 0.5s';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => { card.style.display = 'none'; }, 400);
        }
      });
    });
  });

  /* ===== LIGHTBOX ===== */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxInfo = document.getElementById('lightboxInfo');
  const lightboxClose = document.getElementById('lightboxClose');

  resultCards.forEach(card => {
    card.addEventListener('click', () => {
      const img = card.querySelector('.result-img img');
      const title = card.querySelector('.result-title');
      const tag = card.querySelector('.result-tag');
      if (img) {
        lightboxImg.src = img.src;
        lightboxInfo.innerHTML = `<span style="color:var(--gold);font-size:0.7rem;letter-spacing:2px;text-transform:uppercase;">${tag ? tag.textContent : ''}</span><br>${title ? title.textContent : ''}`;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) closeLightbox();
  });

  /* ===== FAQ ACCORDION ===== */
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  /* ===== FORM VALIDATION ===== */
  const bookingForm = document.getElementById('bookingForm');
  const formMsg = document.getElementById('formMsg');

  function showError(fieldId, errorId) {
    const field = document.getElementById(fieldId);
    const group = field.closest('.form-group');
    if (group) group.classList.add('error');
  }

  function clearErrors() {
    document.querySelectorAll('.form-group').forEach(g => g.classList.remove('error'));
  }

  // Clear error on input
  document.querySelectorAll('#bookingForm input, #bookingForm select, #bookingForm textarea').forEach(el => {
    el.addEventListener('input', () => {
      const group = el.closest('.form-group');
      if (group) group.classList.remove('error');
    });
  });

  bookingForm.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors();
    let valid = true;

    const name = document.getElementById('fullName').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const treatment = document.getElementById('treatment').value;
    const date = document.getElementById('apptDate').value;
    const time = document.getElementById('apptTime').value;

    if (!name || name.length < 2) { showError('fullName', 'nameError'); valid = false; }
    if (!phone || phone.length < 8) { showError('phone', 'phoneError'); valid = false; }
    if (!treatment) { showError('treatment', 'treatmentError'); valid = false; }
    if (!date) { showError('apptDate', 'dateError'); valid = false; }
    if (!time) { showError('apptTime', 'timeError'); valid = false; }

    if (!valid) return;

    formMsg.style.display = 'block';
    bookingForm.reset();

    setTimeout(() => { formMsg.style.display = 'none'; }, 6000);
  });

  /* ===== SKIN QUIZ ===== */
  const quizContainer = document.getElementById('quizContainer');
  if (quizContainer) {
    const quizSteps = quizContainer.querySelectorAll('.quiz-step');
    const progressFill = document.getElementById('quizProgressFill');
    const resultName = document.getElementById('quizResultName');
    const resultDesc = document.getElementById('quizResultDesc');
    const quizBookBtn = document.getElementById('quizBookBtn');
    const quizRetake = document.getElementById('quizRetake');
    let currentStep = 1;
    const answers = {};

    const treatmentMap = {
      acne: { name: 'Acne Treatment', desc: 'A comprehensive protocol targeting active breakouts, inflammation, and post-acne marks using medical-grade products and LED therapy.', link: './procedures/acne-treatment.html' },
      pigmentation: { name: 'Pigmentation Treatment', desc: 'Targeted combination of chemical peels and laser therapy to correct melasma, sun damage, and uneven skin tone.', link: './procedures/pigmentation.html' },
      wrinkles: { name: 'Botox & Fillers', desc: 'Precision injectables to soften dynamic wrinkles and restore volume loss — subtle, natural-looking results.', link: './procedures/botox-fillers.html' },
      sagging: { name: 'Thread Lifting', desc: 'Non-surgical PDO thread lifting to tighten and lift sagging skin on the face and neck with immediate results.', link: './procedures/thread-lifting.html' },
      dull: { name: 'Skin Boosters', desc: 'Deep hydration micro-injections using hyaluronic acid and vitamin cocktails for plump, luminous skin.', link: './procedures/skin-booster.html' }
    };

    function showStep(step) {
      quizSteps.forEach(s => s.classList.remove('active'));
      quizContainer.querySelector(`[data-step="${step}"]`).classList.add('active');
      progressFill.style.width = ((step - 1) / 4 * 100) + '%';
    }

    quizContainer.querySelectorAll('.quiz-option').forEach(btn => {
      btn.addEventListener('click', () => {
        const step = btn.closest('.quiz-step');
        const stepNum = parseInt(step.dataset.step);
        answers[stepNum] = btn.dataset.value;

        if (stepNum < 4) {
          showStep(stepNum + 1);
        } else {
          // Show result
          const concern = answers[1];
          const result = treatmentMap[concern] || treatmentMap.dull;
          resultName.textContent = result.name;
          resultDesc.textContent = result.desc;
          quizBookBtn.href = result.link;
          showStep(5);
          progressFill.style.width = '100%';
        }
      });
    });

    if (quizRetake) {
      quizRetake.addEventListener('click', () => {
        currentStep = 1;
        Object.keys(answers).forEach(k => delete answers[k]);
        showStep(1);
      });
    }
  }

  /* ===== BACK TO TOP ===== */
  const backTop = document.getElementById('backTop');
  window.addEventListener('scroll', () => {
    backTop.classList.toggle('show', window.scrollY > 600);
  }, { passive: true });
  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ===== SMOOTH ANCHOR NAVIGATION ===== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ===== GSAP + SCROLL ANIMATIONS ===== */
  function initAnimations() {
    gsap.registerPlugin(ScrollTrigger);

    // Hero text entrance
    gsap.from('.hero .eyebrow', { opacity: 0, y: 30, duration: 0.8, delay: 0.3 });
    gsap.from('.hero h1 .title-line', {
      opacity: 0, y: 60, duration: 0.9, stagger: 0.15, delay: 0.5,
      ease: 'power3.out'
    });
    gsap.from('.hero-desc', { opacity: 0, y: 30, duration: 0.8, delay: 1.0 });
    gsap.from('.hero-actions', { opacity: 0, y: 30, duration: 0.8, delay: 1.2 });
    gsap.from('.hero-numbers', { opacity: 0, y: 20, duration: 0.8, delay: 1.4 });

    // Hero visual - animate in with forced completion
    const heroVisual = document.querySelector('.hero-visual');
    if (heroVisual) {
      gsap.fromTo(heroVisual,
        { opacity: 0, x: 60 },
        {
          opacity: 1, x: 0, duration: 1.0, delay: 0.6, ease: 'power2.out',
          onComplete: function() {
            heroVisual.style.opacity = '';
            heroVisual.style.transform = '';
          }
        }
      );
    }

    // Hero parallax on scroll
    gsap.to('.hero-visual img', {
      y: -30,
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.5
      }
    });

    // Marquee section trigger
    gsap.from('.marquee-band', {
      opacity: 0,
      scrollTrigger: { trigger: '.marquee-band', start: 'top 95%', toggleActions: 'play none none none' }
    });

    // General scroll-triggered animations using Intersection Observer
    const animatedElements = document.querySelectorAll('[data-animate]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const type = el.dataset.animate;
          let delay = 0;

          if (type === 'stagger-up') {
            const siblings = Array.from(el.parentElement.children).filter(c => c.dataset.animate === 'stagger-up');
            delay = siblings.indexOf(el) * 0.12;
          }

          setTimeout(() => {
            el.classList.add('in-view');
          }, delay * 1000);

          observer.unobserve(el);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    animatedElements.forEach(el => observer.observe(el));

    // Reveal text animation
    const revealTexts = document.querySelectorAll('.reveal-text');
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    revealTexts.forEach(el => revealObserver.observe(el));

    // Stats counter animation
    const counters = document.querySelectorAll('.counter');
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.target);
          const duration = 2000;
          const startTime = performance.now();

          function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            const current = Math.round(eased * target);

            if (target > 100) {
              el.textContent = current.toLocaleString() + '+';
            } else {
              el.textContent = current + '+';
            }

            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            }
          }
          requestAnimationFrame(updateCounter);
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(el => counterObserver.observe(el));

    // Section headings GSAP animation
    gsap.utils.toArray('.section-head').forEach(head => {
      gsap.from(head.querySelector('h2'), {
        scrollTrigger: {
          trigger: head,
          start: 'top 85%',
          toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: 'power2.out'
      });
    });

    // Procedure cards staggered animation
    gsap.from('.procedure-card', {
      scrollTrigger: {
        trigger: '.procedures-grid',
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      y: 40,
      stagger: 0.1,
      duration: 0.7,
      ease: 'power2.out'
    });

    // Booking section entrance
    gsap.from('.booking', {
      scrollTrigger: {
        trigger: '.booking',
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      y: 50,
      duration: 1,
      ease: 'power2.out'
    });

    // FAQ items stagger
    gsap.from('.faq-item', {
      scrollTrigger: {
        trigger: '.faq-list',
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      x: -30,
      stagger: 0.1,
      duration: 0.6,
      ease: 'power2.out'
    });

    // Before/After slider perspective reveal
    gsap.from('.ba-slider', {
      scrollTrigger: {
        trigger: '.ba-slider',
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      rotateY: 8,
      scale: 0.95,
      duration: 1.2,
      ease: 'power3.out'
    });
  }

  // If GSAP didn't load (offline), still init basic animations
  if (typeof gsap === 'undefined') {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
    document.querySelectorAll('.reveal-text').forEach(el => el.classList.add('revealed'));
  }

  // Safety fallback: ensure hero visual is visible after 4s regardless
  setTimeout(() => {
    const hv = document.querySelector('.hero-visual');
    if (hv) {
      hv.style.opacity = '1';
      hv.style.transform = 'none';
    }
  }, 4000);

});