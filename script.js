/* ===========================
   PORTFOLIO — script.js
   =========================== */

// ── Scroll-spy: highlight active nav link ──────────────────────────────────
const sections = document.querySelectorAll('section[id], div[id]');
const navLinks = document.querySelectorAll('.nav__link');

function updateActiveLink() {
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 120;
    if (window.scrollY >= top) current = section.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

// ── Scroll-triggered fade-in ───────────────────────────────────────────────
const fadeEls = document.querySelectorAll(
  '.work-card, .service__card, .price-card, .tm-card, .contacts__avail, .contacts__info-card, .contacts__left, .panel__heading, .section-heading'
);

fadeEls.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver(
  entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // stagger siblings
        const siblings = [...entry.target.parentElement.children];
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, idx * 80);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

fadeEls.forEach(el => observer.observe(el));

// ── Sticky nav: shrink on scroll ──────────────────────────────────────────
const nav = document.getElementById('nav');
function updateNav() {
  if (window.scrollY > 60) {
    nav.style.top = '12px';
  } else {
    nav.style.top = '20px';
  }
}

// ── Blob parallax on hero ──────────────────────────────────────────────────
const blobs = document.querySelectorAll('.hero__blob');
function parallaxBlobs(e) {
  const x = (e.clientX / window.innerWidth - 0.5) * 30;
  const y = (e.clientY / window.innerHeight - 0.5) * 30;
  blobs.forEach((blob, i) => {
    const depth = (i + 1) * 0.4;
    blob.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
  });
}

// ── Work card cursor effect ────────────────────────────────────────────────
const workCards = document.querySelectorAll('.work-card');
workCards.forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    card.style.transform = `translateY(-3px) rotateX(${-y * 0.4}deg) rotateY(${x * 0.4}deg)`;
    card.style.transition = 'transform 0.1s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
    card.style.transition = 'transform 0.4s ease, border-color 0.2s';
  });
});

// ── Price card hover glow ──────────────────────────────────────────────────
const priceCards = document.querySelectorAll('.price-card');
priceCards.forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(74,122,200,0.12) 0%, rgba(255,255,255,0.05) 60%)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.background = '';
  });
});

// ── Smooth scroll for nav links ────────────────────────────────────────────
navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── Register all listeners ─────────────────────────────────────────────────
window.addEventListener('scroll', () => {
  updateActiveLink();
  updateNav();
}, { passive: true });

document.addEventListener('mousemove', parallaxBlobs, { passive: true });

// ── Init ───────────────────────────────────────────────────────────────────
updateActiveLink();
updateNav();

// ── "Get Started" buttons open contact section ────────────────────────────
document.querySelectorAll('.price-card__btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('#contacts').scrollIntoView({ behavior: 'smooth' });
  });
});

// ── "See My Works" CTA ────────────────────────────────────────────────────
const introCta = document.querySelector('.intro__cta');
if (introCta) {
  introCta.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector('#works').scrollIntoView({ behavior: 'smooth' });
  });
}

// ── Page load entrance animation ──────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const heroTitle = document.querySelector('.hero__title');
  const herySocials = document.querySelector('.hero__socials');
  const heroArc = document.querySelector('.hero__arc-text');

  [heroTitle, herySocials, heroArc].forEach((el, i) => {
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    setTimeout(() => {
      el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 300 + i * 150);
  });
});
