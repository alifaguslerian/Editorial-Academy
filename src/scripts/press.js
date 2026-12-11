import { pressStories } from '../data/press.js';

function initPress() {
  const filterBtns = document.querySelectorAll('[data-press-filter]');
  const cards = document.querySelectorAll('[data-press-card]');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-press-filter') || 'All';
      filterBtns.forEach((b) => {
        const active = b.getAttribute('data-press-filter') === cat;
        b.classList.toggle('bg-primary', active);
        b.classList.toggle('text-on-primary', active);
        b.classList.toggle('bg-surface-container-low', !active);
        b.classList.toggle('text-secondary', !active);
      });

      cards.forEach((card) => {
        const cardCat = card.getAttribute('data-press-category');
        card.classList.toggle('hidden', cat !== 'All' && cardCat !== cat);
      });
    });
  });

  document.querySelectorAll('[data-open-press]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-open-press');
      const story = pressStories.find((s) => s.id === id);
      if (!story) return;
      window.ea?.openReader({
        tag: `${story.publication} · ${story.category}`,
        title: story.title,
        meta: `Published ${story.date}`,
        paragraphs: story.body,
      });
    });
  });
}

document.addEventListener('DOMContentLoaded', initPress);
