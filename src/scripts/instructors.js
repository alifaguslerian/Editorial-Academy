import { instructors } from '../data/instructors.js';
import { courses } from '../data/courses.js';

function initInstructors() {
  const grid = document.getElementById('instructor-grid');
  if (!grid) return;

  const countEl = document.getElementById('instructor-count');
  const emptyEl = document.getElementById('instructor-empty');
  const searchInput = document.getElementById('instructor-search');
  const filterBtns = document.querySelectorAll('[data-discipline-filter]');

  let activeDiscipline = 'All';

  function render() {
    const query = searchInput?.value.trim().toLowerCase() || '';

    const list = instructors.filter((inst) => {
      const matchDisc = activeDiscipline === 'All' || inst.discipline === activeDiscipline;
      const matchQuery =
        !query ||
        inst.name.toLowerCase().includes(query) ||
        inst.role.toLowerCase().includes(query) ||
        inst.organization.toLowerCase().includes(query) ||
        inst.discipline.toLowerCase().includes(query);
      return matchDisc && matchQuery;
    });

    if (countEl) countEl.textContent = String(list.length);
    emptyEl?.classList.toggle('hidden', list.length > 0);
    grid.replaceChildren();

    list.forEach((inst) => {
      const taughtCourses = courses.filter((c) => inst.courseIds.includes(c.id));

      const card = document.createElement('article');
      card.className =
        'p-6 rounded-lg bg-surface-container-lowest border border-outline-variant/30 hover:shadow-lg transition-shadow flex flex-col';

      const top = document.createElement('div');
      top.className = 'flex items-center gap-4 mb-4';

      const img = document.createElement('img');
      img.src = inst.avatar;
      img.alt = inst.name;
      img.loading = 'lazy';
      img.className = 'w-16 h-16 rounded-full object-cover bg-surface-container shrink-0';

      const headerInfo = document.createElement('div');
      const disc = document.createElement('span');
      disc.className = 'text-[10px] font-bold uppercase tracking-widest text-tertiary block';
      disc.textContent = inst.discipline;

      const name = document.createElement('h3');
      name.className = 'font-headline font-extrabold text-lg text-primary leading-tight';
      name.textContent = inst.name;

      const role = document.createElement('p');
      role.className = 'text-xs text-secondary mt-0.5';
      role.textContent = `${inst.role} · ${inst.organization}`;

      headerInfo.append(disc, name, role);
      top.append(img, headerInfo);

      const bio = document.createElement('p');
      bio.className = 'text-sm text-on-surface-variant leading-relaxed mb-5';
      bio.textContent = inst.bio;

      const coursesWrap = document.createElement('div');
      coursesWrap.className = 'mt-auto pt-4 border-t border-outline-variant/25';

      const label = document.createElement('span');
      label.className = 'text-[10px] font-bold uppercase tracking-widest text-outline block mb-2';
      label.textContent = `Teaches (${taughtCourses.length}) · ${inst.experience} experience`;
      coursesWrap.appendChild(label);

      taughtCourses.forEach((course) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('data-open-course', String(course.id));
        btn.className =
          'w-full flex items-center justify-between gap-2 text-left px-3 py-2 rounded bg-surface-container-low hover:bg-surface-container text-xs font-semibold text-primary transition-colors cursor-pointer';
        const titleSpan = document.createElement('span');
        titleSpan.textContent = course.title;
        const arrow = document.createElement('span');
        arrow.className = 'material-symbols-outlined text-[16px] text-tertiary shrink-0';
        arrow.textContent = 'arrow_forward';
        btn.append(titleSpan, arrow);
        coursesWrap.appendChild(btn);
      });

      card.append(top, bio, coursesWrap);
      grid.appendChild(card);
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeDiscipline = btn.getAttribute('data-discipline-filter') || 'All';
      filterBtns.forEach((b) => {
        const active = b.getAttribute('data-discipline-filter') === activeDiscipline;
        b.classList.toggle('bg-primary', active);
        b.classList.toggle('text-on-primary', active);
        b.classList.toggle('bg-surface-container-low', !active);
        b.classList.toggle('text-secondary', !active);
      });
      render();
    });
  });

  let timer;
  searchInput?.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(render, 200);
  });

  render();
}

document.addEventListener('DOMContentLoaded', initInstructors);
