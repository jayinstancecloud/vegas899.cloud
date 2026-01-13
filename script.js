const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });
}

const scrollButtons = document.querySelectorAll('[data-scroll-to]');
scrollButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-scroll-to');
    if (!target) return;
    const el = document.querySelector(target);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear().toString();
}

const form = document.getElementById('enquiry-form');
const successEl = document.getElementById('form-success');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = form.querySelector('#name');
    const emailInput = form.querySelector('#email');

    [nameInput, emailInput].forEach((input) => {
      if (!input) return;
      input.classList.remove('error-input');
    });

    let valid = true;

    if (!nameInput.value.trim()) {
      nameInput.classList.add('error-input');
      valid = false;
    }

    if (!emailInput.value.includes('@')) {
      emailInput.classList.add('error-input');
      valid = false;
    }

    if (!valid) {
      if (successEl) {
        successEl.textContent = 'Please complete the highlighted fields to send your enquiry.';
        successEl.style.color = '#fecaca';
      }
      return;
    }

    form.reset();

    if (successEl) {
      successEl.textContent = 'Thank you! A Seaside Travel specialist will be in touch within 24 hours.';
      successEl.style.color = '#bbf7d0';
    }
  });
}
