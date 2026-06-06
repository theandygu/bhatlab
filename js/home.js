/* ── HOME PAGE JS ──────────────────────────────────────────────── */

// AUROC bars animate on scroll
const bars = document.querySelectorAll('.auroc-bar__fill');
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = 'running';
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
bars.forEach(b => {
  b.style.animationPlayState = 'paused';
  barObserver.observe(b);
});

// Pillar card hover glow
document.querySelectorAll('.pillar-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width  * 100).toFixed(1);
    const y = ((e.clientY - r.top)  / r.height * 100).toFixed(1);
    card.style.setProperty('--mx', x + '%');
    card.style.setProperty('--my', y + '%');
  });
});
