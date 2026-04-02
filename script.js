const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.tab-content');

function switchTab(tabId) {
  sections.forEach(s => s.classList.remove('active'));
  navLinks.forEach(l => l.classList.remove('active'));

  const target = document.getElementById(tabId);
  if (target) target.classList.add('active');

  const activeLink = document.querySelector(`.nav-link[data-tab="${tabId}"]`);
  if (activeLink) activeLink.classList.add('active');
}

navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    switchTab(link.dataset.tab);
  });
});

// Hero CTA buttons
document.querySelectorAll('.btn[data-tab]').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    switchTab(btn.dataset.tab);
  });
});

// Handle direct URL hash on load
const hash = window.location.hash.replace('#', '');
if (hash) switchTab(hash);
