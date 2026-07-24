/* =========================================================
   AP WEBS — INTERACTIONS
   Sections: Nav / Cursor Glow / Magnetic Buttons /
   Scroll Reveal / Counters / Typing Console /
   Timeline Progress / Score Ring / Footer Year
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- FOOTER YEAR ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- NAVBAR SCROLL STATE + MOBILE TOGGLE ---------- */
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  /* ---------- CURSOR GLOW ---------- */
  const glow = document.getElementById('cursorGlow');
  const supportsHover = window.matchMedia('(hover: hover)').matches;
  if (glow && supportsHover) {
    window.addEventListener('mousemove', (e) => {
      glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%,-50%)`;
    });
  } else if (glow) {
    glow.style.display = 'none';
  }

  /* ---------- MAGNETIC BUTTONS ---------- */
  if (supportsHover) {
    document.querySelectorAll('.magnetic').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.18}px, ${y * 0.4}px)`;
        btn.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        btn.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0,0)';
      });
    });
  }

  /* ---------- SCROLL REVEAL ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- COUNTER ANIMATION ---------- */
  const counters = document.querySelectorAll('.counter');
  const animateCounter = (el) => {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1400;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });
  counters.forEach(c => counterObserver.observe(c));

  /* ---------- TYPING EFFECT: BUILD CONSOLE ---------- */
  const typedCodeEl = document.getElementById('typedCode');
  const codeLines = [
    '<h1>Building Websites</h1>',
    'that build businesses.',
    '',
    'status: shipping fast ',
    'seo: optimized',
    'client: happy'
  ];
  if (typedCodeEl) {
    let lineIndex = 0, charIndex = 0, currentText = '';
    const typeSpeed = 38;

    const typeNext = () => {
      if (lineIndex >= codeLines.length) {
        setTimeout(() => {
          currentText = '';
          lineIndex = 0;
          charIndex = 0;
          typedCodeEl.textContent = '';
          typeNext();
        }, 2200);
        return;
      }
      const line = codeLines[lineIndex];
      if (charIndex <= line.length) {
        typedCodeEl.textContent = currentText + line.slice(0, charIndex);
        charIndex++;
        setTimeout(typeNext, typeSpeed);
      } else {
        currentText += line + '\n';
        lineIndex++;
        charIndex = 0;
        setTimeout(typeNext, 260);
      }
    };
    typeNext();
  }

  /* ---------- HERO TITLE FADE-IN (page load) ---------- */
  const heroContent = document.querySelector('.hero-content');
  const heroVisual = document.querySelector('.hero-visual');
  window.requestAnimationFrame(() => {
    if (heroContent) heroContent.classList.add('in-view');
    if (heroVisual) heroVisual.classList.add('in-view');
  });

  /* ---------- TIMELINE PROGRESS FILL ---------- */
  const timelineProgress = document.getElementById('timelineProgress');
  const timelineSection = document.getElementById('process');
  if (timelineProgress && timelineSection) {
    const timelineObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          timelineProgress.style.width = '100%';
          timelineObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    timelineObserver.observe(timelineSection);
  }

  /* ---------- SCORE RING ANIMATION ---------- */
  const ringFg = document.querySelector('.ring-fg');
  const rankSection = document.getElementById('rank');
  if (ringFg && rankSection) {
    const circumference = 2 * Math.PI * 52; // r=52
    const scorePercent = 0.98;
    const ringObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          ringFg.style.strokeDashoffset = String(circumference * (1 - scorePercent));
          ringObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    ringObserver.observe(rankSection);
  }

});
