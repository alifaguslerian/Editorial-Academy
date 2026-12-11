import { certificationTracks } from '../data/certifications.js';
import { store } from './store.js';

function initCertifications() {
  // Expandable track accordions
  document.querySelectorAll('[data-track-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-track-toggle');
      const panel = document.getElementById(targetId);
      const icon = btn.querySelector('[data-track-chevron]');
      if (!panel) return;
      const opening = !panel.classList.contains('is-open');
      panel.classList.toggle('is-open', opening);
      btn.setAttribute('aria-expanded', String(opening));
      if (icon) icon.style.transform = opening ? 'rotate(180deg)' : '';
    });
  });

  // Enroll entire track into cart
  document.querySelectorAll('[data-enroll-track]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const trackId = btn.getAttribute('data-enroll-track');
      const track = certificationTracks.find((t) => t.id === trackId);
      if (!track) return;
      track.courseIds.forEach((id) => store.addToCart(id));
      window.ea?.showToast(`Added ${track.courseIds.length} courses from ${track.discipline} track to cart`);
    });
  });

  // Live Interactive Credential Preview
  const nameInput = document.getElementById('cert-name-input');
  const trackSelect = document.getElementById('cert-track-select');
  const previewName = document.getElementById('cert-preview-name');
  const previewTrack = document.getElementById('cert-preview-track');
  const previewId = document.getElementById('cert-preview-id');
  const copyBtn = document.getElementById('cert-copy-id');

  // Pre-fill from demo user if signed in
  const savedUser = store.getUser();
  if (savedUser && nameInput && !nameInput.value) {
    nameInput.value = savedUser.name;
  }

  function updatePreview() {
    const rawName = nameInput?.value.trim() || 'Elena Vance';
    const trackId = trackSelect?.value || certificationTracks[0].id;
    const track = certificationTracks.find((t) => t.id === trackId) || certificationTracks[0];

    if (previewName) previewName.textContent = rawName;
    if (previewTrack) previewTrack.textContent = track.title;
    if (previewId) {
      const initials = rawName
        .split(/\s+/)
        .map((w) => w[0]?.toUpperCase() || '')
        .join('')
        .slice(0, 3) || 'EA';
      previewId.textContent = `${track.code}-${initials}849`;
    }
  }

  nameInput?.addEventListener('input', updatePreview);
  trackSelect?.addEventListener('change', updatePreview);

  copyBtn?.addEventListener('click', async () => {
    const code = previewId?.textContent || '';
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      window.ea?.showToast(`Copied Credential ID: ${code}`);
    } catch {
      window.ea?.showToast(`Credential ID: ${code}`);
    }
  });

  updatePreview();
}

document.addEventListener('DOMContentLoaded', initCertifications);
