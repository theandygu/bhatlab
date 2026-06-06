/* ── PUBLICATIONS FILTER JS ────────────────────────────────────── */
const filterBtns = document.querySelectorAll('.pub-filter__btn');
const highlights  = document.querySelectorAll('.pub-highlight');
const pubCards    = document.querySelectorAll('.pub-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', function () {
    filterBtns.forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    const filter = this.dataset.filter;

    [...highlights, ...pubCards].forEach(item => {
      if (filter === 'all') {
        item.classList.remove('filtered-out');
      } else {
        const cats = (item.dataset.category || '').split(' ');
        item.classList.toggle('filtered-out', !cats.includes(filter));
      }
    });
  });
});
