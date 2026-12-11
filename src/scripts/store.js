const KEYS = {
  cart: 'ea_cart',
  bookmarks: 'ea_bookmarks',
  user: 'ea_demo_user',
};

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
  window.dispatchEvent(new CustomEvent('ea:store-updated'));
}

export const store = {
  getCart() {
    return readJSON(KEYS.cart, []);
  },
  isInCart(courseId) {
    return this.getCart().includes(Number(courseId));
  },
  toggleCart(courseId) {
    const id = Number(courseId);
    const current = this.getCart();
    const exists = current.includes(id);
    const next = exists ? current.filter((item) => item !== id) : [...current, id];
    writeJSON(KEYS.cart, next);
    return !exists;
  },
  addToCart(courseId) {
    const id = Number(courseId);
    const current = this.getCart();
    if (!current.includes(id)) {
      writeJSON(KEYS.cart, [...current, id]);
    }
  },
  removeFromCart(courseId) {
    const id = Number(courseId);
    writeJSON(
      KEYS.cart,
      this.getCart().filter((item) => item !== id),
    );
  },
  clearCart() {
    writeJSON(KEYS.cart, []);
  },

  getBookmarks() {
    return readJSON(KEYS.bookmarks, []);
  },
  isBookmarked(type, id) {
    return this.getBookmarks().some(
      (b) => b.type === type && Number(b.id) === Number(id),
    );
  },
  toggleBookmark(type, id) {
    const numId = Number(id);
    const current = this.getBookmarks();
    const exists = current.some((b) => b.type === type && Number(b.id) === numId);
    const next = exists
      ? current.filter((b) => !(b.type === type && Number(b.id) === numId))
      : [...current, { type, id: numId }];
    writeJSON(KEYS.bookmarks, next);
    return !exists;
  },

  getUser() {
    return readJSON(KEYS.user, null);
  },
  setUser(user) {
    writeJSON(KEYS.user, user);
  },
  signOut() {
    try {
      localStorage.removeItem(KEYS.user);
    } catch {
      // ignore
    }
    window.dispatchEvent(new CustomEvent('ea:store-updated'));
  },
};
