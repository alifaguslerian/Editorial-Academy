import { store } from './store.js';
import { courses } from '../data/courses.js';
import { resources } from '../data/library.js';

let activeCourseId = null;

function showToast(message) {
  const toast = document.getElementById('ea-toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
  }, 2600);
}

function lockScroll(locked) {
  document.body.style.overflow = locked ? 'hidden' : '';
}

function closeAllOverlays() {
  document.querySelectorAll('[data-overlay]').forEach((el) => {
    el.classList.add('hidden');
  });
  lockScroll(false);
}

function openOverlay(id) {
  closeAllOverlays();
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('hidden');
  lockScroll(true);
}

/* ── Sync Badges & Auth Labels ── */
function syncHeaderUI() {
  const cartIds = store.getCart();
  const bookmarks = store.getBookmarks();
  const user = store.getUser();

  document.querySelectorAll('[data-cart-count]').forEach((badge) => {
    badge.textContent = String(cartIds.length);
    badge.classList.toggle('hidden', cartIds.length === 0);
  });

  document.querySelectorAll('[data-bookmarks-count]').forEach((badge) => {
    badge.textContent = String(bookmarks.length);
    badge.classList.toggle('hidden', bookmarks.length === 0);
  });

  document.querySelectorAll('[data-auth-trigger-label]').forEach((btn) => {
    btn.textContent = user ? user.name.split(' ')[0] : 'Sign In';
  });

  document.querySelectorAll('[data-bookmark-btn]').forEach((btn) => {
    const type = btn.getAttribute('data-bookmark-type') || 'course';
    const id = Number(btn.getAttribute('data-bookmark-btn'));
    const saved = store.isBookmarked(type, id);
    const icon = btn.querySelector('.material-symbols-outlined, .material-symbols-filled');
    if (icon) {
      icon.classList.toggle('material-symbols-filled', saved);
      icon.classList.toggle('text-tertiary', saved);
    }
    btn.setAttribute('aria-pressed', String(saved));
  });
}

/* ── Cart Drawer Renderer ── */
function renderCartDrawer() {
  const list = document.getElementById('cart-items-list');
  const subtotalEl = document.getElementById('cart-subtotal');
  const checkoutBtn = document.getElementById('cart-checkout-btn');
  const emptyEl = document.getElementById('cart-empty-state');
  const confirmEl = document.getElementById('cart-confirm-banner');
  if (!list || !subtotalEl) return;

  confirmEl?.classList.add('hidden');
  const cartCourses = store
    .getCart()
    .map((id) => courses.find((c) => c.id === id))
    .filter(Boolean);

  list.replaceChildren();

  if (cartCourses.length === 0) {
    emptyEl?.classList.remove('hidden');
    checkoutBtn?.setAttribute('disabled', 'true');
    subtotalEl.textContent = '$0';
    return;
  }

  emptyEl?.classList.add('hidden');
  checkoutBtn?.removeAttribute('disabled');

  let total = 0;
  cartCourses.forEach((course) => {
    total += course.price;
    const row = document.createElement('div');
    row.className = 'flex gap-4 py-4 border-b border-outline-variant/25 items-start';

    const img = document.createElement('img');
    img.src = course.img;
    img.alt = course.title;
    img.className = 'w-16 h-16 object-cover rounded bg-surface-container flex-shrink-0';

    const info = document.createElement('div');
    info.className = 'flex-1 min-w-0';

    const cat = document.createElement('span');
    cat.className = 'text-[10px] font-bold uppercase tracking-widest text-tertiary block';
    cat.textContent = course.category;

    const title = document.createElement('button');
    title.type = 'button';
    title.className = 'font-headline font-bold text-sm text-primary text-left hover:text-tertiary transition-colors cursor-pointer line-clamp-2';
    title.textContent = course.title;
    title.addEventListener('click', () => openCourseDetail(course.id));

    const meta = document.createElement('p');
    meta.className = 'text-xs text-secondary mt-0.5';
    meta.textContent = `${course.instructor} · $${course.price}`;

    info.append(cat, title, meta);

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'p-1 text-secondary hover:text-error transition-colors cursor-pointer';
    removeBtn.setAttribute('aria-label', `Remove ${course.title}`);
    const removeIcon = document.createElement('span');
    removeIcon.className = 'material-symbols-outlined text-[18px]';
    removeIcon.textContent = 'close';
    removeBtn.appendChild(removeIcon);
    removeBtn.addEventListener('click', () => {
      store.removeFromCart(course.id);
      renderCartDrawer();
      showToast('Removed from enrollment cart');
    });

    row.append(img, info, removeBtn);
    list.appendChild(row);
  });

  subtotalEl.textContent = `$${total}`;
}

/* ── Bookmarks Drawer Renderer ── */
function renderBookmarksDrawer() {
  const list = document.getElementById('bookmarks-items-list');
  const emptyEl = document.getElementById('bookmarks-empty-state');
  if (!list) return;

  const saved = store.getBookmarks();
  list.replaceChildren();

  if (saved.length === 0) {
    emptyEl?.classList.remove('hidden');
    return;
  }

  emptyEl?.classList.add('hidden');

  saved.forEach((entry) => {
    const item =
      entry.type === 'resource'
        ? resources.find((r) => r.id === entry.id)
        : courses.find((c) => c.id === entry.id);
    if (!item) return;

    const row = document.createElement('div');
    row.className = 'flex gap-4 py-4 border-b border-outline-variant/25 items-start';

    const info = document.createElement('div');
    info.className = 'flex-1 min-w-0';

    const tag = document.createElement('span');
    tag.className = 'text-[10px] font-bold uppercase tracking-widest text-tertiary block';
    tag.textContent = entry.type === 'resource' ? `Library · ${item.type}` : `Course · ${item.category}`;

    const titleBtn = document.createElement('button');
    titleBtn.type = 'button';
    titleBtn.className = 'font-headline font-bold text-sm text-primary text-left hover:text-tertiary transition-colors cursor-pointer mt-0.5';
    titleBtn.textContent = item.title;
    titleBtn.addEventListener('click', () => {
      if (entry.type === 'resource') {
        openReader({
          tag: `${item.type} · ${item.discipline}`,
          title: item.title,
          meta: `By ${item.author} (${item.role}) · ${item.readTime}`,
          paragraphs: [item.excerpt],
          takeaways: item.takeaways,
        });
      } else {
        openCourseDetail(item.id);
      }
    });

    info.append(tag, titleBtn);

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'p-1 text-secondary hover:text-error transition-colors cursor-pointer';
    removeBtn.setAttribute('aria-label', `Remove ${item.title} from bookmarks`);
    const icon = document.createElement('span');
    icon.className = 'material-symbols-outlined text-[18px]';
    icon.textContent = 'close';
    removeBtn.appendChild(icon);
    removeBtn.addEventListener('click', () => {
      store.toggleBookmark(entry.type, entry.id);
      renderBookmarksDrawer();
      showToast('Removed from saved bookmarks');
    });

    row.append(info, removeBtn);
    list.appendChild(row);
  });
}

/* ── Course Detail Modal ── */
export function openCourseDetail(courseId) {
  const course = courses.find((c) => c.id === Number(courseId));
  if (!course) return;
  activeCourseId = course.id;

  const img = document.getElementById('cd-img');
  const cat = document.getElementById('cd-category');
  const level = document.getElementById('cd-level');
  const title = document.getElementById('cd-title');
  const summary = document.getElementById('cd-summary');
  const instructor = document.getElementById('cd-instructor');
  const role = document.getElementById('cd-role');
  const avatar = document.getElementById('cd-avatar');
  const rating = document.getElementById('cd-rating');
  const duration = document.getElementById('cd-duration');
  const price = document.getElementById('cd-price');
  const origPrice = document.getElementById('cd-orig-price');
  const syllabus = document.getElementById('cd-syllabus');

  if (img) {
    img.src = course.img;
    img.alt = course.title;
  }
  if (cat) cat.textContent = course.category;
  if (level) level.textContent = course.level;
  if (title) title.textContent = course.title;
  if (summary) summary.textContent = course.summary;
  if (instructor) instructor.textContent = course.instructor;
  if (role) role.textContent = course.role;
  if (avatar) {
    avatar.src = course.avatar;
    avatar.alt = course.instructor;
  }
  if (rating) rating.textContent = course.rating.toFixed(1);
  if (duration) duration.textContent = `${course.duration} · ${course.lessons} Lessons`;
  if (price) price.textContent = `$${course.price}`;
  if (origPrice) {
    origPrice.textContent = course.originalPrice ? `$${course.originalPrice}` : '';
    origPrice.classList.toggle('hidden', !course.originalPrice);
  }

  if (syllabus) {
    syllabus.replaceChildren();
    course.syllabus.forEach((mod, idx) => {
      const li = document.createElement('li');
      li.className = 'flex items-start gap-3 text-sm text-on-surface-variant';
      const num = document.createElement('span');
      num.className = 'font-headline font-bold text-xs text-tertiary mt-0.5';
      num.textContent = String(idx + 1).padStart(2, '0');
      const txt = document.createElement('span');
      txt.textContent = mod;
      li.append(num, txt);
      syllabus.appendChild(li);
    });
  }

  updateCourseModalButtons();
  openOverlay('course-detail-modal');
}

function updateCourseModalButtons() {
  if (!activeCourseId) return;
  const cartBtn = document.getElementById('cd-cart-btn');
  const bmBtn = document.getElementById('cd-bookmark-btn');
  if (cartBtn) {
    const inCart = store.isInCart(activeCourseId);
    cartBtn.textContent = inCart ? 'Remove from Cart' : 'Add to Cart';
  }
  if (bmBtn) {
    const saved = store.isBookmarked('course', activeCourseId);
    bmBtn.textContent = saved ? 'Saved in Bookmarks' : 'Save Course';
  }
}

/* ── Generic Reader Modal (Library / Press / Help Center) ── */
export function openReader({ tag, title, meta, paragraphs = [], steps = [], takeaways = [], tipTitle, tipText }) {
  const tagEl = document.getElementById('reader-tag');
  const titleEl = document.getElementById('reader-title');
  const metaEl = document.getElementById('reader-meta');
  const bodyEl = document.getElementById('reader-body');
  if (!bodyEl) return;

  if (tagEl) tagEl.textContent = tag || '';
  if (titleEl) titleEl.textContent = title || '';
  if (metaEl) {
    metaEl.textContent = meta || '';
    metaEl.classList.toggle('hidden', !meta);
  }

  bodyEl.replaceChildren();

  paragraphs.forEach((pText) => {
    const p = document.createElement('p');
    p.className = 'text-sm sm:text-base text-on-surface-variant leading-relaxed mb-4';
    p.textContent = pText;
    bodyEl.appendChild(p);
  });

  if (steps.length > 0) {
    const h = document.createElement('h4');
    h.className = 'font-headline font-bold text-sm uppercase tracking-widest text-primary mt-6 mb-4';
    h.textContent = 'Step-by-Step Guide';
    bodyEl.appendChild(h);

    const ol = document.createElement('ol');
    ol.className = 'space-y-3 mb-6';
    steps.forEach((step, idx) => {
      const li = document.createElement('li');
      li.className = 'flex items-start gap-3 text-sm text-on-surface-variant leading-relaxed';
      const badge = document.createElement('span');
      badge.className =
        'w-6 h-6 rounded-sm bg-primary text-on-primary text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5';
      badge.textContent = String(idx + 1);
      const span = document.createElement('span');
      span.textContent = step;
      li.append(badge, span);
      ol.appendChild(li);
    });
    bodyEl.appendChild(ol);
  }

  if (takeaways.length > 0) {
    const h = document.createElement('h4');
    h.className = 'font-headline font-bold text-sm uppercase tracking-widest text-primary mt-6 mb-3';
    h.textContent = 'Key Takeaways';
    bodyEl.appendChild(h);

    const ul = document.createElement('ul');
    ul.className = 'space-y-2.5 mb-6';
    takeaways.forEach((item) => {
      const li = document.createElement('li');
      li.className = 'flex items-start gap-2.5 text-sm text-on-surface-variant';
      const dot = document.createElement('span');
      dot.className = 'material-symbols-outlined text-tertiary text-[18px] mt-0.5';
      dot.textContent = 'check_circle';
      const span = document.createElement('span');
      span.textContent = item;
      li.append(dot, span);
      ul.appendChild(li);
    });
    bodyEl.appendChild(ul);
  }

  if (tipTitle && tipText) {
    const box = document.createElement('div');
    box.className = 'bg-surface-container p-4 rounded border-l-2 border-tertiary mt-4';
    const t = document.createElement('div');
    t.className = 'font-headline text-xs font-bold uppercase tracking-widest text-tertiary mb-1';
    t.textContent = tipTitle;
    const p = document.createElement('p');
    p.className = 'text-xs sm:text-sm text-on-surface-variant leading-relaxed';
    p.textContent = tipText;
    box.append(t, p);
    bodyEl.appendChild(box);
  }

  openOverlay('reader-modal');
}

/* ── Auth Demo Modal ── */
function openAuthModal(mode = 'signin') {
  const user = store.getUser();
  const titleEl = document.getElementById('auth-title');
  const subtitleEl = document.getElementById('auth-subtitle');
  const formEl = document.getElementById('auth-form');
  const signedInBox = document.getElementById('auth-signed-in');
  const signedInName = document.getElementById('auth-user-name');
  const signedInEmail = document.getElementById('auth-user-email');

  if (user) {
    if (titleEl) titleEl.textContent = 'Member Profile';
    if (subtitleEl) subtitleEl.textContent = 'You are signed in to the interactive preview session.';
    formEl?.classList.add('hidden');
    signedInBox?.classList.remove('hidden');
    if (signedInName) signedInName.textContent = user.name;
    if (signedInEmail) signedInEmail.textContent = user.email;
  } else {
    if (titleEl) titleEl.textContent = mode === 'join' ? 'Join Editorial Elite' : 'Member Sign In';
    if (subtitleEl) {
      subtitleEl.textContent =
        mode === 'join'
          ? 'Create a local preview profile to test personalized certificates, saved bookmarks, and enrollment cart.'
          : 'Enter any name and email to activate your local preview session.';
    }
    formEl?.classList.remove('hidden');
    signedInBox?.classList.add('hidden');
  }

  openOverlay('auth-modal');
}

/* ── Global Bootstrap ── */
function initGlobal() {
  // Expose helpers for page scripts
  window.ea = {
    store,
    openCourseDetail,
    openReader,
    showToast,
  };

  // Navbar scroll shadow
  const navbar = document.getElementById('site-navbar');
  if (navbar) {
    window.addEventListener(
      'scroll',
      () => {
        navbar.classList.toggle('shadow-md', window.scrollY > 12);
      },
      { passive: true },
    );
  }

  // Mobile hamburger menu
  const hamburger = document.getElementById('hamburger-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const hamburgerIcon = document.querySelector('[data-hamburger-icon]');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const opening = mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden', !opening);
      hamburger.setAttribute('aria-expanded', String(opening));
      if (hamburgerIcon) hamburgerIcon.textContent = opening ? 'close' : 'menu';
    });
  }

  // Delegated click handlers across the entire site
  document.addEventListener('click', (e) => {
    const target = e.target.closest(
      '[data-open-cart], [data-open-bookmarks], [data-open-auth], [data-open-video], [data-open-course], [data-bookmark-btn], [data-close-overlay]',
    );
    if (!target) return;

    if (target.hasAttribute('data-close-overlay')) {
      closeAllOverlays();
      return;
    }

    if (target.hasAttribute('data-open-cart')) {
      renderCartDrawer();
      openOverlay('cart-drawer');
      return;
    }

    if (target.hasAttribute('data-open-bookmarks')) {
      renderBookmarksDrawer();
      openOverlay('bookmarks-drawer');
      return;
    }

    if (target.hasAttribute('data-open-auth')) {
      openAuthModal(target.getAttribute('data-open-auth') || 'signin');
      return;
    }

    if (target.hasAttribute('data-open-video')) {
      openOverlay('video-modal');
      return;
    }

    if (target.hasAttribute('data-bookmark-btn')) {
      e.stopPropagation();
      const type = target.getAttribute('data-bookmark-type') || 'course';
      const id = Number(target.getAttribute('data-bookmark-btn'));
      const saved = store.toggleBookmark(type, id);
      showToast(saved ? 'Saved to Bookmarks' : 'Removed from Bookmarks');
      return;
    }

    if (target.hasAttribute('data-open-course')) {
      const courseId = Number(target.getAttribute('data-open-course'));
      openCourseDetail(courseId);
    }
  });

  // Course modal actions
  document.getElementById('cd-cart-btn')?.addEventListener('click', () => {
    if (!activeCourseId) return;
    const added = store.toggleCart(activeCourseId);
    updateCourseModalButtons();
    showToast(added ? 'Added course to cart' : 'Removed course from cart');
  });

  document.getElementById('cd-bookmark-btn')?.addEventListener('click', () => {
    if (!activeCourseId) return;
    const saved = store.toggleBookmark('course', activeCourseId);
    updateCourseModalButtons();
    showToast(saved ? 'Saved course to bookmarks' : 'Removed from bookmarks');
  });

  // Cart checkout demo
  document.getElementById('cart-checkout-btn')?.addEventListener('click', () => {
    if (store.getCart().length === 0) return;
    store.clearCart();
    renderCartDrawer();
    document.getElementById('cart-confirm-banner')?.classList.remove('hidden');
    showToast('Demo enrollment confirmed!');
  });

  // Auth form submit
  document.getElementById('auth-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('auth-name-input');
    const emailInput = document.getElementById('auth-email-input');
    const name = nameInput?.value.trim() || 'Editorial Member';
    const email = emailInput?.value.trim() || 'member@editorialacademy.example';
    store.setUser({ name, email });
    closeAllOverlays();
    showToast(`Welcome, ${name}`);
  });

  document.getElementById('auth-signout-btn')?.addEventListener('click', () => {
    store.signOut();
    closeAllOverlays();
    showToast('Signed out of preview session');
  });

  // Escape key closes overlays & mobile menu
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllOverlays();
      if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
        hamburger?.setAttribute('aria-expanded', 'false');
        if (hamburgerIcon) hamburgerIcon.textContent = 'menu';
      }
    }
  });

  window.addEventListener('ea:store-updated', () => {
    syncHeaderUI();
    updateCourseModalButtons();
  });

  syncHeaderUI();
}

document.addEventListener('DOMContentLoaded', initGlobal);
