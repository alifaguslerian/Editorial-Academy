function initToc() {
  const sections = document.querySelectorAll('[data-legal-section]');
  const links = document.querySelectorAll('.toc-link');
  if (sections.length === 0 || links.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((l) => l.classList.remove('is-active'));
        const active = document.querySelector(`.toc-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('is-active');
      });
    },
    { rootMargin: '-18% 0px -68% 0px' },
  );

  sections.forEach((section) => observer.observe(section));
}

document.addEventListener('DOMContentLoaded', initToc);
