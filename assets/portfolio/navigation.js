(() => {
  'use strict';
  const header = document.querySelector('.site-header');
  const toggle = header?.querySelector('.nav-toggle');
  const nav = header?.querySelector('.site-nav');
  if (!toggle || !nav) return;
  const compact = window.matchMedia('(max-width: 900px)');
  document.documentElement.classList.add('nav-enhanced');

  function closeMenu(returnFocus = false) {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    if (returnFocus) toggle.focus();
  }
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  header.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      closeMenu(true);
    }
  });
  document.addEventListener('click', event => {
    if (!header.contains(event.target)) closeMenu();
  });
  document.addEventListener('focusin', event => {
    if (!header.contains(event.target)) closeMenu();
  });
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  compact.addEventListener('change', () => {
    const hiddenFocus = compact.matches && nav.contains(document.activeElement);
    closeMenu(hiddenFocus);
    if (!compact.matches && document.activeElement === toggle) {
      (nav.querySelector('[aria-current="page"]') || nav.querySelector('a')).focus();
    }
  });
  const updateScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 16);
  window.addEventListener('scroll', updateScroll, {passive: true});
  updateScroll();
})();
