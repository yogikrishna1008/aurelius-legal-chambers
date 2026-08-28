const menuButton = document.querySelector('.mobile-menu');
const mobileNavigation = document.querySelector('.mobile-navigation');

menuButton?.addEventListener('click', () => {
  const isOpen = mobileNavigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

mobileNavigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileNavigation.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

document.querySelector('#demo-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const note = document.querySelector('#form-note');
  if (note) note.textContent = 'Demo only — connect this form to your preferred email or enquiry system.';
});
