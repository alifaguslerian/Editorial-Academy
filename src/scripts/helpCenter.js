import { helpCategories, faqs, helpArticles } from '../data/helpCenter.js';

function initHelpCenter() {
  const input = document.getElementById('help-search-input');
  const dropdown = document.getElementById('help-search-dropdown');

  // FAQ Accordions
  document.querySelectorAll('[data-faq-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-faq-btn');
      const panel = document.getElementById(targetId);
      const icon = btn.querySelector('[data-faq-icon]');
      if (!panel) return;
      const opening = !panel.classList.contains('is-open');

      document.querySelectorAll('[data-faq-panel]').forEach((p) => p.classList.remove('is-open'));
      document.querySelectorAll('[data-faq-btn]').forEach((b) => {
        b.setAttribute('aria-expanded', 'false');
        const ic = b.querySelector('[data-faq-icon]');
        if (ic) ic.style.transform = '';
      });

      if (opening) {
        panel.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
        if (icon) icon.style.transform = 'rotate(180deg)';
      }
    });
  });

  // Category Card Expanders
  document.querySelectorAll('[data-cat-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-cat-toggle');
      const panel = document.getElementById(targetId);
      const icon = btn.querySelector('[data-cat-icon]');
      if (!panel) return;
      const opening = !panel.classList.contains('is-open');
      panel.classList.toggle('is-open', opening);
      btn.setAttribute('aria-expanded', String(opening));
      if (icon) icon.textContent = opening ? 'remove' : 'add';
    });
  });

  // Open Help Center Article in Shared Reader Modal
  document.querySelectorAll('[data-open-help-article]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-open-help-article');
      const article = helpArticles[id];
      if (!article) return;
      window.ea?.openReader({
        tag: article.tag,
        title: article.title,
        paragraphs: [article.intro],
        steps: article.steps,
        tipTitle: article.tipTitle,
        tipText: article.tipText,
      });
    });
  });

  // XSS-Safe Live Search Dropdown (strictly textContent, zero innerHTML with user input)
  if (!input || !dropdown) return;

  const searchIndex = [
    ...helpCategories.map((c) => ({
      type: 'Category',
      title: c.title,
      desc: c.summary,
      targetId: c.id,
    })),
    ...faqs.map((f) => ({
      type: 'FAQ',
      title: f.question,
      desc: f.answer,
      targetId: f.id,
    })),
  ];

  function jumpToResult(item) {
    const target = document.getElementById(item.targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (item.type === 'FAQ') {
        const btn = target.querySelector('[data-faq-btn]');
        if (btn && btn.getAttribute('aria-expanded') !== 'true') btn.click();
      } else {
        const btn = target.querySelector('[data-cat-toggle]');
        if (btn && btn.getAttribute('aria-expanded') !== 'true') btn.click();
      }
      target.classList.add('ring-2', 'ring-primary');
      setTimeout(() => target.classList.remove('ring-2', 'ring-primary'), 1500);
    }
    dropdown.classList.add('hidden');
    input.value = item.title;
  }

  input.addEventListener('input', () => {
    const raw = input.value.trim();
    const q = raw.toLowerCase();
    dropdown.replaceChildren();

    if (!q) {
      dropdown.classList.add('hidden');
      return;
    }

    const matches = searchIndex.filter(
      (item) =>
        item.title.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q),
    );

    if (matches.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'px-5 py-4 text-sm text-secondary';
      empty.append('No results for "');
      const strong = document.createElement('strong');
      strong.className = 'text-primary';
      strong.textContent = raw;
      empty.append(strong, '"');
      dropdown.appendChild(empty);
      dropdown.classList.remove('hidden');
      return;
    }

    matches.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className =
        'w-full text-left px-5 py-3.5 border-b border-outline-variant/20 last:border-b-0 hover:bg-surface-container-low transition-colors cursor-pointer block';

      const head = document.createElement('div');
      head.className = 'flex items-center gap-2.5 mb-1';

      const badge = document.createElement('span');
      badge.className =
        'px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest rounded-sm bg-surface-container text-tertiary';
      badge.textContent = item.type;

      const title = document.createElement('span');
      title.className = 'text-sm font-semibold text-primary';
      title.textContent = item.title;

      head.append(badge, title);

      const desc = document.createElement('p');
      desc.className = 'text-xs text-secondary line-clamp-1';
      desc.textContent = item.desc;

      btn.append(head, desc);
      btn.addEventListener('click', () => jumpToResult(item));
      dropdown.appendChild(btn);
    });

    dropdown.classList.remove('hidden');
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const firstBtn = dropdown.querySelector('button');
      if (firstBtn) {
        e.preventDefault();
        firstBtn.click();
      }
    }
  });

  document.addEventListener('click', (e) => {
    if (!input.closest('#help-search-wrap')?.contains(e.target)) {
      dropdown.classList.add('hidden');
    }
  });
}

document.addEventListener('DOMContentLoaded', initHelpCenter);
