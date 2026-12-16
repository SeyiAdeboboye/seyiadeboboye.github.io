// Smooth navigation between page sections, including the experience button.
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || link.classList.contains('skip') || event.defaultPrevented ||
      event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const id = link.getAttribute('href').slice(1);
  const target = document.getElementById(id);
  if (!target) return;
  event.preventDefault();
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);
  history.pushState(null, '', '#' + encodeURIComponent(id));
  window.scrollTo({ top, behavior: reducedMotion ? 'instant' : 'smooth' });
});
