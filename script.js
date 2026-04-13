// ================================
// HARSHA VARDHAN — Portfolio JS
// ================================

// ---- CURSOR ----
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');
let mx = -100, my = -100;
let cx = -100, cy = -100;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursorDot.style.left = mx + 'px';
  cursorDot.style.top = my + 'px';
});

function animateCursor() {
  cx += (mx - cx) * 0.12;
  cy += (my - cy) * 0.12;
  cursor.style.left = cx + 'px';
  cursor.style.top = cy + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('a, button, .proj-card, .cert-card, .clink').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
});

// ---- NAV SCROLL ----
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
  highlightNavLink();
}, { passive: true });

// ---- MOBILE MENU ----
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
navToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ---- ACTIVE NAV HIGHLIGHT ----
const sections = ['about', 'experience', 'projects', 'certifications', 'contact'];
function highlightNavLink() {
  const scrollY = window.scrollY + 80;
  let active = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.offsetTop <= scrollY) active = id;
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + active);
  });
}

// ---- REVEAL ON SCROLL ----
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

reveals.forEach(el => revealObserver.observe(el));

// ---- COUNTER ANIMATION ----
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  if (!target) return;
  let current = 0;
  const step = target / 30;
  const interval = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current);
    if (current >= target) clearInterval(interval);
  }, 40);
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('[data-target]').forEach(animateCounter);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) counterObserver.observe(heroStats);

// ---- TERMINAL ANIMATION ----
const termBody = document.getElementById('termBody');
const termLines = [
  { type: 'prompt', text: 'whoami' },
  { type: 'out', text: 'harsha-vardhan-moguloju' },
  { type: 'prompt', text: 'cat skills.txt' },
  { type: 'out highlight', text: '→ Python · React · FastAPI · Flask' },
  { type: 'out highlight', text: '→ scikit-learn · PostgreSQL · GitHub Actions' },
  { type: 'prompt', text: 'ls ./projects' },
  { type: 'out success', text: 'EcoPackAI/  AI-Career-Coach/' },
  { type: 'out success', text: 'Shodshi-Portfolio/  Heart-Failure-Model/' },
  { type: 'prompt', text: 'cat status.txt' },
  { type: 'out success', text: '✓ Available · GPA 9.25 · May 2026 grad' },
  { type: 'prompt', text: '_' },
];

let lineIdx = 0;
let charIdx = 0;
let cursorEl = null;

function renderTermLine(line, text, isFinal) {
  const div = document.createElement('div');
  div.className = 'term-line';

  if (line.type === 'prompt') {
    div.innerHTML = `<span class="prompt">❯ </span><span class="cmd">${text}</span>`;
  } else {
    const cls = line.type.includes('highlight') ? 'out highlight'
      : line.type.includes('success') ? 'out success' : 'out';
    div.innerHTML = `<span class="${cls}">${text}</span>`;
  }

  if (isFinal && cursorEl) {
    div.appendChild(cursorEl);
  }
  return div;
}

function typeNextLine() {
  if (lineIdx >= termLines.length) return;
  const line = termLines[lineIdx];

  if (line.type === 'out' || line.type.startsWith('out')) {
    // output lines appear instantly
    if (cursorEl) cursorEl.remove();
    termBody.appendChild(renderTermLine(line, line.text, false));
    lineIdx++;
    setTimeout(typeNextLine, 80);
    return;
  }

  // prompt lines type character by character
  if (charIdx === 0) {
    if (!cursorEl) {
      cursorEl = document.createElement('span');
      cursorEl.className = 'term-cursor';
    }
  }

  const full = line.text;
  const partial = full.slice(0, charIdx);

  // remove old line if exists
  const existing = termBody.querySelector('.typing-line');
  if (existing) existing.remove();

  const div = document.createElement('div');
  div.className = 'term-line typing-line';
  div.innerHTML = `<span class="prompt">❯ </span><span class="cmd">${partial}</span>`;
  div.appendChild(cursorEl);
  termBody.appendChild(div);
  termBody.scrollTop = termBody.scrollHeight;

  if (charIdx < full.length) {
    charIdx++;
    setTimeout(typeNextLine, 60 + Math.random() * 40);
  } else {
    charIdx = 0;
    lineIdx++;
    // pause after prompt before output
    setTimeout(typeNextLine, line.text === '_' ? 9999 : 300);
  }
}

// Start terminal after slight delay
setTimeout(typeNextLine, 1200);

// ---- SMOOTH SCROLL for anchor links ----
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
