/* ── CONTACT PAGE JS ───────────────────────────────────────────── */

// ── INQUIRY TABS ──────────────────────────────────────────────────
document.querySelectorAll('.inquiry-tab').forEach(tab => {
  tab.addEventListener('click', function () {
    const group = this.closest('.contact-form-wrap');
    group.querySelectorAll('.inquiry-tab').forEach(t => t.classList.remove('active'));
    group.querySelectorAll('.inquiry-panel').forEach(p => p.classList.remove('active'));
    this.classList.add('active');
    const target = group.querySelector(`[data-panel="${this.dataset.tab}"]`);
    if (target) target.classList.add('active');
  });
});

// ── FILE UPLOAD DRAG & DROP ───────────────────────────────────────
const uploadArea = document.getElementById('uploadArea');
const cvFile     = document.getElementById('cvFile');

if (uploadArea && cvFile) {
  uploadArea.addEventListener('click', (e) => {
    if (e.target !== document.querySelector('.form-upload__browse')) cvFile.click();
  });
  uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.style.borderColor = 'rgba(232,160,32,0.5)';
    uploadArea.style.background  = 'rgba(232,160,32,0.05)';
  });
  uploadArea.addEventListener('dragleave', () => {
    uploadArea.style.borderColor = '';
    uploadArea.style.background  = '';
  });
  uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.style.borderColor = '';
    uploadArea.style.background  = '';
    const file = e.dataTransfer.files[0];
    if (file) showFileName(file.name);
  });
  cvFile.addEventListener('change', () => {
    if (cvFile.files[0]) showFileName(cvFile.files[0].name);
  });
}

function showFileName(name) {
  const span = uploadArea.querySelector('span:nth-child(2)');
  if (span) span.textContent = `✓ ${name}`;
}

// ── FORM SUBMIT ───────────────────────────────────────────────────
const form        = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const submitBtn   = form ? form.querySelector('.form-submit') : null;

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Basic validation
    let valid = true;
    form.querySelectorAll('[required]').forEach(field => {
      if (!field.value.trim()) {
        field.style.borderColor = 'rgba(232,90,58,0.5)';
        valid = false;
      } else {
        field.style.borderColor = '';
      }
    });
    if (!valid) return;

    // Animate button
    if (submitBtn) {
      submitBtn.textContent = 'Sending…';
      submitBtn.disabled = true;
    }

    // Simulate async send
    setTimeout(() => {
      if (submitBtn) submitBtn.style.display = 'none';
      if (formSuccess) formSuccess.classList.add('visible');
      form.querySelectorAll('.form-input').forEach(f => { f.value = ''; f.disabled = true; });
    }, 1200);
  });

  // Live border reset
  form.querySelectorAll('.form-input').forEach(field => {
    field.addEventListener('input', () => { field.style.borderColor = ''; });
  });
}
