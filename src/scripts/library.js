import { resources } from '../data/library.js';
import { store } from './store.js';

const PER_PAGE = 6;

function initLibrary() {
  const grid = document.getElementById('resource-grid');
  if (!grid) return;

  const countEl = document.getElementById('resource-count');
  const paginationEl = document.getElementById('resource-pagination');
  const searchInput = document.getElementById('library-search');
  const sortSelect = document.getElementById('resource-sort');
  const clearBtn = document.getElementById('clear-library-filters');

  const nonFeatured = resources.filter((r) => !r.featured);
  let filtered = [...nonFeatured];
  let currentPage = 1;

  function openResourceReader(r) {
    window.ea?.openReader({
      tag: `${r.type} · ${r.discipline}`,
      title: r.title,
      meta: `By ${r.author} (${r.role}) · ${r.readTime} · ${r.access} Access`,
      paragraphs: [r.excerpt],
      takeaways: r.takeaways,
    });
  }

  // Wire featured resource read button
  const featured = resources.find((r) => r.featured);
  if (featured) {
    document.getElementById('read-featured-btn')?.addEventListener('click', () => {
      openResourceReader(featured);
    });
  }

  function createCard(r) {
    const saved = store.isBookmarked('resource', r.id);

    const card = document.createElement('article');
    card.className =
      'group flex flex-col bg-surface-container-lowest rounded-lg overflow-hidden border border-outline-variant/25 hover:shadow-lg transition-shadow';

    const media = document.createElement('div');
    media.className = 'relative aspect-[16/10] bg-surface-container overflow-hidden cursor-pointer';
    media.addEventListener('click', () => openResourceReader(r));

    const img = document.createElement('img');
    img.src = r.img;
    img.alt = r.title;
    img.loading = 'lazy';
    img.className = 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500';
    media.appendChild(img);

    const badge = document.createElement('span');
    badge.className =
      r.access === 'Elite'
        ? 'absolute top-3 left-3 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest rounded-sm bg-tertiary text-white'
        : 'absolute top-3 left-3 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest rounded-sm bg-primary text-on-primary';
    badge.textContent = r.access;
    media.appendChild(badge);

    const bmBtn = document.createElement('button');
    bmBtn.type = 'button';
    bmBtn.setAttribute('data-bookmark-btn', String(r.id));
    bmBtn.setAttribute('data-bookmark-type', 'resource');
    bmBtn.setAttribute('aria-label', `Bookmark ${r.title}`);
    bmBtn.className =
      'absolute top-3 right-3 p-1.5 rounded-full bg-background/85 text-primary hover:bg-background cursor-pointer';
    const bmIcon = document.createElement('span');
    bmIcon.className = saved
      ? 'material-symbols-filled text-tertiary text-[18px]'
      : 'material-symbols-outlined text-[18px]';
    bmIcon.textContent = 'bookmark';
    bmBtn.appendChild(bmIcon);
    media.appendChild(bmBtn);

    const body = document.createElement('div');
    body.className = 'p-5 flex-1 flex flex-col';

    const meta = document.createElement('span');
    meta.className = 'text-[10px] font-bold uppercase tracking-widest text-tertiary mb-2 block';
    meta.textContent = `${r.type} · ${r.discipline}`;

    const title = document.createElement('h3');
    title.className = 'font-headline font-bold text-lg text-primary leading-snug mb-2 group-hover:text-tertiary transition-colors';
    const titleBtn = document.createElement('button');
    titleBtn.type = 'button';
    titleBtn.className = 'text-left cursor-pointer';
    titleBtn.textContent = r.title;
    titleBtn.addEventListener('click', () => openResourceReader(r));
    title.appendChild(titleBtn);

    const excerpt = document.createElement('p');
    excerpt.className = 'text-xs text-secondary leading-relaxed mb-4 line-clamp-2';
    excerpt.textContent = r.excerpt;

    const foot = document.createElement('div');
    foot.className = 'mt-auto pt-3 border-t border-outline-variant/20 flex items-center justify-between text-xs text-secondary';
    const author = document.createElement('span');
    author.textContent = `${r.author} · ${r.readTime}`;
    const readBtn = document.createElement('button');
    readBtn.type = 'button';
    readBtn.className = 'font-bold text-primary hover:text-tertiary transition-colors cursor-pointer';
    readBtn.textContent = 'Read →';
    readBtn.addEventListener('click', () => openResourceReader(r));

    foot.append(author, readBtn);
    body.append(meta, title, excerpt, foot);
    card.append(media, body);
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
          : 'w-10 h-10 rounded bg-surface-container-low text-secondary hover:bg-surface-container font-headline font-bold text-sm cursor-pointer';
      btn.addEventListener('click', () => {
        currentPage = p;
        render();
        window.scrollTo({ top: 380, behavior: 'smooth' });
      });
      paginationEl.appendChild(btn);
    }
  }

  function render() {
    const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
    if (currentPage > totalPages) currentPage = 1;
    const slice = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

    if (countEl) countEl.textContent = String(filtered.length);
    grid.replaceChildren();

    if (slice.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'col-span-full py-16 text-center text-secondary';
      empty.textContent = 'No resources match your filters.';
      grid.appendChild(empty);
    } else {
      slice.forEach((r) => grid.appendChild(createCard(r)));
    }

    renderPagination(totalPages);
  }

  function applyFilters() {
    const types = [...document.querySelectorAll('#type-filters input:checked')].map((i) => i.value);
    const disciplines = [...document.querySelectorAll('#discipline-filters input:checked')].map((i) => i.value);
    const query = searchInput?.value.trim().toLowerCase() || '';

    filtered = nonFeatured.filter((r) => {
      const matchType = types.length === 0 || types.includes(r.type);
      const matchDisc = disciplines.length === 0 || disciplines.includes(r.discipline);
      const matchQuery =
        !query ||
        r.title.toLowerCase().includes(query) ||
        r.author.toLowerCase().includes(query) ||
        r.discipline.toLowerCase().includes(query);
      return matchType && matchDisc && matchQuery;
    });

    applySort();
    currentPage = 1;
    render();
  }

  function applySort() {
    const mode = sortSelect?.value || 'popular';
    if (mode === 'az') {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    } else if (mode === 'recent') {
      filtered.sort((a, b) => b.id - a.id);
    } else {
      filtered.sort((a, b) => a.id - b.id);
    }
  }

  document.querySelectorAll('#type-filters input, #discipline-filters input').forEach((cb) => {
    cb.addEventListener('change', applyFilters);
  });

  let timer;
  searchInput?.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(applyFilters, 250);
  });

  sortSelect?.addEventListener('change', () => {
    applySort();
    currentPage = 1;
    render();
  });

  clearBtn?.addEventListener('click', () => {
    document.querySelectorAll('#type-filters input, #discipline-filters input').forEach((cb) => {
      cb.checked = false;
    });
    if (searchInput) searchInput.value = '';
    applyFilters();
  });

  window.addEventListener('ea:store-updated', render);
  applyFilters();
}

document.addEventListener('DOMContentLoaded', initLibrary);
