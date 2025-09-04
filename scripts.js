// Header scroll shadow
const header = document.querySelector('.site-header');
const onScroll = () => {
  if (window.scrollY > 10) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
};
window.addEventListener('scroll', onScroll); onScroll();

// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.site-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// Reveal on scroll
const revealEls = document.querySelectorAll('[data-reveal]');
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('show');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => io.observe(el));

// Animated counters for stats
const counters = document.querySelectorAll('.stat-value[data-count]');
const animateCount = (el) => {
  const target = Number(el.getAttribute('data-count'));
  let curr = 0;
  const step = Math.max(1, Math.round(target / 40));
  const tick = () => {
    curr += step;
    if (curr >= target) { curr = target; }
    el.textContent = curr;
    if (curr < target) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
const statsIo = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCount(e.target);
      statsIo.unobserve(e.target);
    }
  });
}, { threshold: 0.6 });
counters.forEach(el => statsIo.observe(el));

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Contact form (Netlify + mailto fallback)
const form = document.getElementById('contactForm');
const statusEl = document.getElementById('formStatus');
if (form) {
  form.addEventListener('submit', (e) => {
    // If hosted on Netlify, let the form submit normally
    if (form.hasAttribute('data-netlify')) {
      // If not on Netlify, fallback to mailto
      if (!location.hostname.includes('netlify.app')) {
        e.preventDefault();
        const name = encodeURIComponent(form.name.value);
        const email = encodeURIComponent(form.email.value);
        const msg = encodeURIComponent(form.message.value);
        const mail = `mailto:hello@yosefbirhanu.com?subject=New inquiry from ${name}&body=Email: ${email}%0D%0A%0D%0A${msg}`;
        window.location.href = mail;
        if (statusEl) statusEl.textContent = 'Opening your email client...';
      }
    } else {
      // Plain GH Pages fallback
      e.preventDefault();
      const name = encodeURIComponent(form.name.value);
      const email = encodeURIComponent(form.email.value);
      const msg = encodeURIComponent(form.message.value);
      const mail = `mailto:hello@yosefbirhanu.com?subject=New inquiry from ${name}&body=Email: ${email}%0D%0A%0D%0A${msg}`;
      window.location.href = mail;
      if (statusEl) statusEl.textContent = 'Opening your email client...';
    }
  });
}