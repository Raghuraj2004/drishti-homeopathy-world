// Drishti Homeopathic World — navigation, year and WhatsApp form
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    menuToggle.textContent = isOpen ? '×' : '☰';
  });
  mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    menuToggle.textContent = '☰';
  }));
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
const form = document.getElementById('appointmentForm');
if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const message = [
      'Hello Drishti Homeopathic World, I would like to request an online consultation.',
      `Name: ${data.get('name')}`,
      `Phone: ${data.get('phone')}`,
      `Concern: ${data.get('concern')}`,
      data.get('time') ? `Preferred contact time: ${data.get('time')}` : '',
      data.get('message') ? `Message: ${data.get('message')}` : ''
    ].filter(Boolean).join('\n');
    const url = `https://wa.me/919555715210?text=${encodeURIComponent(message)}`;
    const status = document.getElementById('formStatus');
    if (status) status.textContent = 'WhatsApp is opening. Please review your message and press Send in WhatsApp.';
    window.open(url, '_blank', 'noopener,noreferrer');
  });
}
