import { courses } from '../data/courses.js';
import { store } from './store.js';

const PER_PAGE = 6;

function initCurricula() {
  const grid = document.getElementById('course-grid');
  if (!grid) return;

  const countEl = document.getElementById('course-count');
  const paginationEl = document.getElementById('pagination');
  const searchInput = document.getElementById('curricula-search');
  const sortSelect = document.getElementById('sort-select');
  const clearBtn = document.getElementById('clear-filters');
  const priceSelect = document.getElementById('price-filter');

  let currentPage = 1;
  let minRating = 0;
  let filtered = [...courses];

  function createCourseCard(course) {
    const saved = store.isBookmarked('course', course.id);
    const inCart = store.isInCart(course.id);

    const card = document.createElement('article');
    card.className = 'group flex flex-col';

    const mediaWrap = document.createElement('div');
    mediaWrap.className =
      'relative aspect-[16/10] rounded-lg overflow-hidden bg-surface-container-low mb-4 cursor-pointer';
    mediaWrap.setAttribute('data-open-course', String(course.id));

    const img = document.createElement('img');
    img.src = course.img;
    img.alt = course.title;
    img.loading = 'lazy';
    img.className =
      'w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500';
    mediaWrap.appendChild(img);

    if (course.badge) {
      const badge = document.createElement('span');
      badge.className =
        course.badge === 'Pro'
          ? 'absolute top-3 left-3 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest rounded-sm bg-tertiary text-white'
          : 'absolute top-3 left-3 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest rounded-sm bg-primary text-on-primary';
      badge.textContent = course.badge;
      mediaWrap.appendChild(badge);
    }

    const bmBtn = document.createElement('button');
    bmBtn.type = 'button';
    bmBtn.setAttribute('data-bookmark-btn', String(course.id));
    bmBtn.setAttribute('data-bookmark-type', 'course');
    bmBtn.setAttribute('aria-label', `Bookmark ${course.title}`);
    bmBtn.className =
      'absolute top-3 right-3 p-1.5 rounded-full bg-background/85 text-primary hover:bg-background transition-colors cursor-pointer';
    const bmIcon = document.createElement('span');
    bmIcon.className = saved
      ? 'material-symbols-filled text-tertiary text-[18px]'
      : 'material-symbols-outlined text-[18px]';
    bmIcon.textContent = 'bookmark';
    bmBtn.appendChild(bmIcon);
    mediaWrap.appendChild(bmBtn);

    const metaRow = document.createElement('div');
    metaRow.className = 'flex items-center justify-between text-[11px] mb-1.5';

    const cat = document.createElement('span');
    cat.className = 'font-bold uppercase tracking-widest text-tertiary';
    cat.textContent = `${course.category} · ${course.level}`;

    const rating = document.createElement('span');
    rating.className = 'flex items-center gap-1 font-bold text-primary';
    const star = document.createElement('span');
    star.className = 'material-symbols-filled text-tertiary text-[14px]';
    star.textContent = 'star';
    const rText = document.createElement('span');
    rText.textContent = course.rating.toFixed(1);
    rating.append(star, rText);

    metaRow.append(cat, rating);

    const title = document.createElement('h3');
    title.className =
      'font-headline font-bold text-lg text-primary group-hover:text-tertiary transition-colors mb-2 leading-snug';
    const titleBtn = document.createElement('button');
    titleBtn.type = 'button';
    titleBtn.className = 'text-left cursor-pointer';
    titleBtn.setAttribute('data-open-course', String(course.id));
    titleBtn.textContent = course.title;
    title.appendChild(titleBtn);

    const instRow = document.createElement('div');
    instRow.className = 'flex items-center gap-2.5 mb-4';
    const av = document.createElement('img');
    av.src = course.avatar;
    av.alt = course.instructor;
    av.className = 'w-6 h-6 rounded-full object-cover';
    const instText = document.createElement('span');
    instText.className = 'text-xs text-secondary';
    instText.textContent = `${course.instructor} · ${course.duration}`;
    instRow.append(av, instText);

    const footerRow = document.createElement('div');
    footerRow.className =
      'mt-auto pt-3 border-t border-outline-variant/25 flex items-center justify-between';

    const priceWrap = document.createElement('div');
    priceWrap.className = 'flex items-baseline gap-2';
    const price = document.createElement('span');
    price.className = 'font-headline font-extrabold text-lg text-primary';
    price.textContent = `$${course.price}`;
    priceWrap.appendChild(price);
    if (course.originalPrice) {
      const orig = document.createElement('span');
      orig.className = 'text-xs text-outline line-through';
      orig.textContent = `$${course.originalPrice}`;
      priceWrap.appendChild(orig);
    }

    const actionBtn = document.createElement('button');
    actionBtn.type = 'button';
    actionBtn.className = inCart
      ? 'px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider rounded border border-primary text-primary hover:bg-surface-container transition-colors cursor-pointer'
      : 'px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider rounded bg-primary text-on-primary hover:bg-primary/85 transition-colors cursor-pointer';
    actionBtn.textContent = inCart ? 'In Cart' : 'Inspect';
    actionBtn.setAttribute('data-open-course', String(course.id));

    footerRow.append(priceWrap, actionBtn);
    card.append(mediaWrap, metaRow, title, instRow, footerRow);
    return card;
  }

  function renderPagination(totalPages) {
    if (!paginationEl) return;
    paginationEl.replaceChildren();
    if (totalPages <= 1) return;

    for (let p = 1; p <= totalPages; p += 1) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = String(p);
      btn.className =
        p === currentPage
          ? 'w-10 h-10 rounded bg-primary text-on-primary font-headline font-bold text-sm cursor-pointer'
          : 'w-10 h-10 rounded bg-surface-container-low text-secondary hover:bg-surface-container font-headline font-bold text-sm transition-colors cursor-pointer';
      btn.addEventListener('click', () => {
        currentPage = p;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      paginationEl.appendChild(btn);
    }
  }

  function render() {
    const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
    if (currentPage > totalPages) currentPage = 1;

    const start = (currentPage - 1) * PER_PAGE;
    const slice = filtered.slice(start, start + PER_PAGE);

    if (countEl) countEl.textContent = String(filtered.length);
    grid.replaceChildren();

    if (slice.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'col-span-full py-20 text-center text-secondary';
      empty.textContent = 'No masterclasses match your current filters.';
      grid.appendChild(empty);
    } else {
      slice.forEach((course) => grid.appendChild(createCourseCard(course)));
    }

    renderPagination(totalPages);
  }

  function applyFilters() {
    const checkedCategories = [
      ...document.querySelectorAll('#category-filters input:checked'),
    ].map((cb) => cb.value);

    const selectedLevel =
      document.querySelector('input[name="level"]:checked')?.value || 'All';

    const priceTier = priceSelect?.value || 'all';
    const query = searchInput?.value.trim().toLowerCase() || '';

    filtered = courses.filter((c) => {
      const matchCategory =
        checkedCategories.length === 0 || checkedCategories.includes(c.category);
      const matchLevel = selectedLevel === 'All' || c.level === selectedLevel;
      const matchRating = c.rating >= minRating;
      const matchPrice =
        priceTier === 'all' ||
        (priceTier === 'under-50' && c.price < 50) ||
        (priceTier === '50-75' && c.price >= 50 && c.price <= 75) ||
        (priceTier === 'over-75' && c.price > 75);
      const matchQuery =
        !query ||
        c.title.toLowerCase().includes(query) ||
        c.instructor.toLowerCase().includes(query) ||
        c.category.toLowerCase().includes(query);

      return matchCategory && matchLevel && matchRating && matchPrice && matchQuery;
    });

    applySort();
    currentPage = 1;
    render();
  }

  function applySort() {
    const mode = sortSelect?.value || 'rating';
    if (mode === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (mode === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (mode === 'latest') {
      filtered.sort((a, b) => b.id - a.id);
    } else {
      filtered.sort((a, b) => b.rating - a.rating);
    }
  }

  document.querySelectorAll('#category-filters input, input[name="level"]').forEach((input) => {
    input.addEventListener('change', applyFilters);
  });

  priceSelect?.addEventListener('change', applyFilters);

  document.querySelectorAll('[data-rating-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = Number(btn.getAttribute('data-rating-filter'));
      minRating = minRating === val ? 0 : val;
      document.querySelectorAll('[data-rating-filter]').forEach((b) => {
        const active = Number(b.getAttribute('data-rating-filter')) === minRating;
        b.classList.toggle('bg-primary', active);
        b.classList.toggle('text-on-primary', active);
      });
      applyFilters();
    });
  });

  let debounceTimer;
  searchInput?.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(applyFilters, 250);
  });

  sortSelect?.addEventListener('change', () => {
    applySort();
    currentPage = 1;
    render();
  });

  clearBtn?.addEventListener('click', () => {
    document.querySelectorAll('#category-filters input').forEach((cb) => {
      cb.checked = false;
    });
    const allLevel = document.querySelector('input[name="level"][value="All"]');
    if (allLevel) allLevel.checked = true;
    if (priceSelect) priceSelect.value = 'all';
    if (searchInput) searchInput.value = '';
    minRating = 0;
    document.querySelectorAll('[data-rating-filter]').forEach((b) => {
      b.classList.remove('bg-primary', 'text-on-primary');
    });
    applyFilters();
  });

  window.addEventListener('ea:store-updated', render);
  applyFilters();
}

document.addEventListener('DOMContentLoaded', initCurricula);
