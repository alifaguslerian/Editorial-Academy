function initCountdown() {
  const hoursEl = document.getElementById('countdown-hours');
  const minsEl = document.getElementById('countdown-mins');
  const secsEl = document.getElementById('countdown-secs');
  if (!hoursEl || !minsEl || !secsEl) return;

  const STORAGE_KEY = 'ea_promo_deadline';
  let target = Number(sessionStorage.getItem(STORAGE_KEY));
  if (!target || target <= Date.now()) {
    target = Date.now() + 8 * 60 * 60 * 1000 + 42 * 60 * 1000 + 15 * 1000;
    try {
      sessionStorage.setItem(STORAGE_KEY, String(target));
    } catch {
      // ignore
    }
  }

  function render() {
    const diff = Math.max(0, target - Date.now());
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    hoursEl.textContent = String(h).padStart(2, '0');
    minsEl.textContent = String(m).padStart(2, '0');
    secsEl.textContent = String(s).padStart(2, '0');

    if (diff === 0) clearInterval(timer);
  }

  render();
  const timer = setInterval(render, 1000);
}

document.addEventListener('DOMContentLoaded', initCountdown);
