/* ═══════════════════════════════════════════════════════════════
   AUGUSTO BARALO PORTFOLIO – script.js
   Interactions, animations, typed text, counters, reveal
   ═══════════════════════════════════════════════════════════════ */

'use strict';

// ─── NAVBAR SCROLL EFFECT ───────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ─── MOBILE HAMBURGER ───────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ─── ACTIVE NAV LINK ON SCROLL ──────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const activateNav = () => {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navAnchors.forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href') === `#${current}`) a.classList.add('active');
  });
};
window.addEventListener('scroll', activateNav, { passive: true });

// ─── TYPED TEXT EFFECT ──────────────────────────────────────────
const phrases = [
  'AI Solutions Architect',
  'Backend Lead',
  'WhatsApp Platform Builder',
  'RAG & LangChain Expert',
  'Ingeniero Informático',
];

const typedEl = document.getElementById('typed-text');
let phraseIdx = 0;
let charIdx   = 0;
let deleting  = false;
let typingTimer;

function typeEffect() {
  const currentPhrase = phrases[phraseIdx];

  if (deleting) {
    typedEl.textContent = currentPhrase.substring(0, charIdx - 1);
    charIdx--;
  } else {
    typedEl.textContent = currentPhrase.substring(0, charIdx + 1);
    charIdx++;
  }

  let delay = deleting ? 60 : 110;

  if (!deleting && charIdx === currentPhrase.length) {
    delay = 2000;
    deleting = true;
  } else if (deleting && charIdx === 0) {
    deleting = false;
    phraseIdx = (phraseIdx + 1) % phrases.length;
    delay = 400;
  }

  typingTimer = setTimeout(typeEffect, delay);
}

typeEffect();

// ─── COUNTER ANIMATION ──────────────────────────────────────────
function animateCounter(el, target, duration = 2000) {
  const start = performance.now();
  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // easeOutCubic
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  };
  requestAnimationFrame(update);
}

// ─── SKILL BAR ANIMATION ────────────────────────────────────────
function animateBars() {
  document.querySelectorAll('.bar-fill').forEach(bar => {
    const targetWidth = bar.dataset.width;
    bar.style.width = targetWidth + '%';
  });
}

// ─── INTERSECTION OBSERVER ──────────────────────────────────────
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');

      // Counter animation on hero stats
      if (entry.target.classList.contains('hero-stats')) {
        entry.target.querySelectorAll('.stat-number').forEach(numEl => {
          animateCounter(numEl, parseInt(numEl.dataset.target));
        });
      }

      // Skill bars
      if (entry.target.classList.contains('skills-bars')) {
        setTimeout(animateBars, 300);
      }

      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.reveal, .reveal-left').forEach(el => observer.observe(el));

// Observe hero stats for counter
const heroStats = document.querySelector('.hero-stats');
if (heroStats) observer.observe(heroStats);

// ─── CONTACT FORM ───────────────────────────────────────────────
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = document.getElementById('contact-name').value.trim();
    const email   = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    if (!name || !email || !message) {
      showToast('Por favor completa todos los campos.', 'error');
      return;
    }
    if (!isValidEmail(email)) {
      showToast('Por favor ingresa un email válido.', 'error');
      return;
    }

    const subject = encodeURIComponent(`Contacto desde portfolio – ${name}`);
    const body    = encodeURIComponent(
      `Hola Augusto,\n\nMi nombre es ${name} (${email}).\n\n${message}\n\nSaludos.`
    );
    window.location.href = `mailto:abaralo@gmail.com?subject=${subject}&body=${body}`;
    showToast('¡Abriendo tu cliente de correo!', 'success');
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ─── TOAST NOTIFICATION ─────────────────────────────────────────
function showToast(message, type = 'success') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span>${type === 'success' ? '✅' : '⚠️'}</span>
    <span>${message}</span>
  `;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
  });

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Toast styles (injected via JS)
const toastStyle = document.createElement('style');
toastStyle.textContent = `
  .toast {
    position: fixed;
    bottom: 32px;
    right: 32px;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 14px 22px;
    background: rgba(10, 15, 30, 0.95);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 12px;
    font-size: 0.9rem;
    font-weight: 500;
    color: #f1f5f9;
    box-shadow: 0 8px 32px rgba(0,0,0,0.4);
    z-index: 9999;
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.3s ease, transform 0.3s ease;
  }
  .toast-success { border-color: rgba(16,185,129,0.4); }
  .toast-error   { border-color: rgba(239,68,68,0.4); }
`;
document.head.appendChild(toastStyle);

// ─── SMOOTH SCROLL OFFSET ───────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ─── PROFILE IMAGE FALLBACK ─────────────────────────────────────
const profileImg = document.getElementById('profileImg');
if (profileImg) {
  profileImg.addEventListener('error', () => {
    profileImg.style.display = 'none';
    const parent = profileImg.parentElement;
    parent.style.background = 'linear-gradient(135deg, #6366f1, #8b5cf6)';
    const initials = document.createElement('div');
    initials.textContent = 'AB';
    initials.style.cssText = `
      width:100%; height:100%; border-radius:50%;
      display:flex; align-items:center; justify-content:center;
      font-size:5rem; font-weight:900; color:rgba(255,255,255,0.9);
      font-family: 'Inter', sans-serif; letter-spacing:-0.02em;
    `;
    parent.appendChild(initials);
  });
}

// ─── TIMELINE HOVER EFFECT ──────────────────────────────────────
document.querySelectorAll('.timeline-item').forEach(item => {
  const dot = item.querySelector('.timeline-dot');
  item.addEventListener('mouseenter', () => {
    if (dot && !dot.classList.contains('timeline-dot-active')) {
      dot.style.background = '#6366f1';
      dot.style.boxShadow = '0 0 12px rgba(99,102,241,0.6)';
    }
  });
  item.addEventListener('mouseleave', () => {
    if (dot && !dot.classList.contains('timeline-dot-active')) {
      dot.style.background = '';
      dot.style.boxShadow = '';
    }
  });
});

// ─── ACHIEVEMENT CARDS – STAGGER ────────────────────────────────
document.querySelectorAll('.achievement-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.08}s`;
});

console.log('%c🚀 Augusto Baralo Portfolio', 'color:#6366f1;font-size:1.2rem;font-weight:bold;');
console.log('%cAI Solutions Architect | NestJS | LangChain | WhatsApp API', 'color:#94a3b8;');
