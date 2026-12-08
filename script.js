const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  menuToggle.textContent = isOpen ? '×' : '☰';
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
    menuToggle.textContent = '☰';
  });
});

document.querySelectorAll('[data-course]').forEach(link => {
  link.addEventListener('click', () => {
    const select = document.getElementById('courseSelect');
    const course = link.getAttribute('data-course');
    for (const option of select.options) {
      if (option.text === course) { select.value = course; break; }
    }
  });
});

document.getElementById('year').textContent = new Date().getFullYear();


/* ---------- Enquiry form (Netlify Forms, submitted without page reload) ---------- */
const form = document.getElementById('enquiryForm');
const statusEl = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');

if (form) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    statusEl.textContent = '';
    statusEl.className = 'form-status';
    submitBtn.disabled = true;
    const originalLabel = submitBtn.innerHTML;
    submitBtn.innerHTML = 'Sending… <span>→</span>';

    try {
      const body = new URLSearchParams(new FormData(form)).toString();
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body
      });
      if (!response.ok) throw new Error('Status ' + response.status);
      window.location.href = form.getAttribute('action') || '/success.html';
    } catch (error) {
      statusEl.className = 'form-status error';
      statusEl.innerHTML = 'Sorry, we could not send your enquiry right now. Please call or WhatsApp us on ' +
        '<a href="https://wa.me/918318440083" target="_blank" rel="noopener">+91 83184 40083</a>.';
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalLabel;
    }
  });
}
