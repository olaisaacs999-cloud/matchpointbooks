// Put your business WhatsApp number here in international format, digits only, e.g. '2348012345678'
const WHATSAPP_NUMBER = '';

const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('siteNav');
const setMenu = (open) => {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', open);
};
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.tagName === 'A') setMenu(false); });

document.getElementById('leadForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const message = document.getElementById('formMessage');
  if (!WHATSAPP_NUMBER) {
    message.textContent = 'This form is not connected yet, so your request was not sent.';
    return;
  }
  const text = `Hello Matchpoint Books, my name is ${data.get('name')}. My WhatsApp number is ${data.get('whatsapp')}. I would like help with ${data.get('service')}.`;
  message.textContent = 'Opening WhatsApp. Press send there to complete your request.';
  window.location.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
});
