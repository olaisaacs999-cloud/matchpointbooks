// Mobile navigation toggle
const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');

menuToggle.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', isOpen);
});

siteNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// FAQ accordion
document.querySelectorAll('.faq-question').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isActive = item.classList.toggle('active');
    btn.setAttribute('aria-expanded', isActive);
  });
});

// Lead capture form confirmation
const leadForm = document.getElementById('leadForm');
const formMessage = document.getElementById('formMessage');

leadForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('fullName').value.trim();
  formMessage.textContent = `Thanks, ${name}! Your request has been recorded.`;
  leadForm.reset();
});
