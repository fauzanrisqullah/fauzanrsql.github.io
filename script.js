/* ============================================================
   Portfolio interactions
   - Sticky nav shadow on scroll
   - Mobile nav toggle
   - Active section highlight in nav
   - Scroll-reveal animations
   - Project filtering by category
   - Footer year
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Nav: shadow on scroll ---------- */
  const nav = document.getElementById('nav');
  const onScrollNav = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
  onScrollNav();
  window.addEventListener('scroll', onScrollNav, { passive: true });

  /* ---------- Mobile nav toggle ---------- */
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  const closeMenu = () => { toggle.classList.remove('is-open'); links.classList.remove('is-open'); };
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('is-open');
    links.classList.toggle('is-open');
  });
  // close menu when a link is tapped
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

  /* ---------- Scroll reveal ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // small stagger for grouped elements
          setTimeout(() => entry.target.classList.add('is-visible'), (i % 6) * 60);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  /* ---------- Active nav link by section ---------- */
  const sections = ['about', 'experience', 'work', 'projects', 'publications', 'contact']
    .map(id => document.getElementById(id))
    .filter(Boolean);
  const navAnchors = Array.from(links.querySelectorAll('a'))
    .filter(a => a.getAttribute('href') && a.getAttribute('href').startsWith('#') && !a.classList.contains('nav__cta'));

  const setActive = () => {
    const pos = window.scrollY + 120;
    let current = '';
    sections.forEach(sec => { if (sec.offsetTop <= pos) current = sec.id; });
    navAnchors.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + current));
  };
  setActive();
  window.addEventListener('scroll', setActive, { passive: true });

  /* ---------- Project filtering ---------- */
  const filterBar = document.getElementById('filters');
  const cards = Array.from(document.querySelectorAll('#projects-grid .card'));

  if (filterBar) {
    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter');
      if (!btn) return;

      filterBar.querySelectorAll('.filter').forEach(f => f.classList.remove('is-active'));
      btn.classList.add('is-active');

      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const cats = (card.dataset.category || '').split(/\s+/);
        const show = filter === 'all' || cats.includes(filter);
        card.classList.toggle('is-hidden', !show);
        if (show) {
          // re-trigger reveal for a subtle fade-in on filter
          card.classList.remove('is-visible');
          requestAnimationFrame(() => requestAnimationFrame(() => card.classList.add('is-visible')));
        }
      });
    });
  }
});
