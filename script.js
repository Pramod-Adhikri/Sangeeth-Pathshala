/* =====================================================
   SANGEETH PATHSHALA — script.js (with 3D effects)
   ===================================================== */

/* ── Mobile menu toggle ── */
function toggleMenu() {
  document.getElementById('mobileNav').classList.toggle('open');
}
document.addEventListener('click', function(e) {
  const nav = document.getElementById('mobileNav');
  const hamburger = document.querySelector('.hamburger');
  if (nav && hamburger && !nav.contains(e.target) && !hamburger.contains(e.target)) {
    nav.classList.remove('open');
  }
});

/* ── Form submit ── */
function submitForm() {
  const msg = document.getElementById('formMsg');
  if (msg) {
    msg.textContent = '✅ Thank you! We will contact you soon.';
    setTimeout(() => { msg.textContent = ''; }, 5000);
  }
}

/* ── Scroll reveal ── */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), 100 * i);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}

/* ── Custom cursor ── */
function initCursor() {
  if ('ontouchstart' in window) return; // skip on touch devices
  const dot  = document.createElement('div');
  const ring = document.createElement('div');
  dot.className  = 'cursor-dot';
  ring.className = 'cursor-ring';
  document.body.appendChild(dot);
  document.body.appendChild(ring);

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(calc(${mx}px - 50%), calc(${my}px - 50%))`;
  });

  (function animateRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.transform = `translate(calc(${rx}px - 50%), calc(${ry}px - 50%))`;
    requestAnimationFrame(animateRing);
  })();

  document.addEventListener('mouseleave', () => { dot.style.opacity = '0'; ring.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { dot.style.opacity = '1'; ring.style.opacity = '1'; });

  document.querySelectorAll('a, button, .course-card, .team-card, .g-item, .ql-card, .prod-card').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
  });
}

/* ── Floating 3D notes on hero ── */
function initFloatingNotes() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const notes = ['♩','♪','♫','♬','🎵','🎶','🎸','🎤','🥁','🎹'];
  const count = 10;

  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'note-3d';
    el.textContent = notes[i % notes.length];
    const left  = Math.random() * 88 + 5;
    const top   = Math.random() * 78 + 8;
    const dur   = (Math.random() * 4 + 5).toFixed(1);
    const delay = (Math.random() * 5).toFixed(1);
    const size  = (Math.random() * 1.0 + 1.2).toFixed(2);
    el.style.cssText = `
      left:${left}%; top:${top}%;
      font-size:${size}rem;
      animation-duration:${dur}s;
      animation-delay:-${delay}s;
    `;
    hero.appendChild(el);
  }
}

/* ── Grid overlay on hero ── */
function initHeroGrid() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  if (!hero.querySelector('.hero-grid-overlay')) {
    const grid = document.createElement('div');
    grid.className = 'hero-grid-overlay';
    hero.insertBefore(grid, hero.firstChild);
  }
}

/* ── Mouse parallax on hero ── */
function initParallax() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const layers = hero.querySelectorAll('.hero-grid-overlay, .hero-overlay');
  document.addEventListener('mousemove', e => {
    const cx = window.innerWidth  / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;
    layers.forEach((layer, i) => {
      const d = (i + 1) * 7;
      layer.style.transform = `translate(${dx * d}px, ${dy * d}px)`;
    });
  }, { passive: true });
}

/* ── Sticky nav shrink on scroll ── */
function initNavScroll() {
  const header = document.querySelector('header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

/* ── 3D tilt on course & team cards (pure JS, no extra lib needed) ── */
function initCardTilt() {
  const cards = document.querySelectorAll('.course-card, .team-card, .g-item');
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width  / 2;
      const cy = rect.height / 2;
      const rotX = ((y - cy) / cy) * -6;
      const rotY = ((x - cx) / cx) *  8;
      card.style.transform = `perspective(700px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-8px) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.4s, border-color 0.3s';
    });
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'box-shadow 0.2s, border-color 0.2s';
    });
  });
}

/* ── Animated number counters ── */
function initCounters() {
  const counters = document.querySelectorAll('.stat span');
  if (!counters.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const raw = el.textContent.trim();
      const suffix = raw.replace(/[0-9]/g, '');
      const target = parseInt(raw, 10);
      if (isNaN(target)) return;
      let cur = 0;
      const step = Math.ceil(target / 50);
      const timer = setInterval(() => {
        cur = Math.min(cur + step, target);
        el.textContent = cur + suffix;
        if (cur >= target) clearInterval(timer);
      }, 24);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(el => obs.observe(el));
}

/* ── Init all ── */
document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initReveal();
  initFloatingNotes();
  initHeroGrid();
  initParallax();
  initNavScroll();
  initCardTilt();
  initCounters();
});