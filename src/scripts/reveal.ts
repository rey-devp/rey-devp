// Stagger groups: each [data-reveal] inside gets an incremental delay,
// mirroring the staggered entrance of the Zed template.
document.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
  group.querySelectorAll<HTMLElement>('[data-reveal]').forEach((item, index) => {
    item.style.setProperty('--reveal-delay', `${index * 70}ms`);
  });
});

const elements = document.querySelectorAll<HTMLElement>('[data-reveal]');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  elements.forEach((el) => el.classList.add('is-revealed'));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.15 }
  );

  elements.forEach((el) => observer.observe(el));
}
