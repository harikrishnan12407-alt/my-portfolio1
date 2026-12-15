// Mobile navigation
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  navLinks.classList.toggle('open', !isOpen);
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Reveal elements as they enter the viewport
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal, .skill-card').forEach(element => {
  revealObserver.observe(element);
});

// Subtle role text rotation
const roles = ['IT STUDENT', 'CODING ENTHUSIAST', 'ASPIRING DEVELOPER'];
const roleElement = document.getElementById('rotating-role');
let roleIndex = 0;

setInterval(() => {
  roleIndex = (roleIndex + 1) % roles.length;
  roleElement.animate(
    [{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(7px)' }],
    { duration: 180, fill: 'forwards' }
  ).onfinish = () => {
    roleElement.textContent = roles[roleIndex];
    roleElement.animate(
      [{ opacity: 0, transform: 'translateY(-7px)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: 260, fill: 'forwards' }
    );
  };
}, 2600);

// Reading progress indicator
const progressBar = document.querySelector('.progress-bar');
function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${progress}%`;
}
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

// Current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Optional desktop pointer glow
const glow = document.querySelector('.cursor-glow');
if (window.matchMedia('(pointer:fine)').matches) {
  window.addEventListener('pointermove', event => {
    glow.style.setProperty('--x', `${event.clientX}px`);
    glow.style.setProperty('--y', `${event.clientY}px`);
  }, { passive: true });
}


// Theme switch (saved for this browser session)
const themeToggle = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('hk-portfolio-theme');
if (savedTheme === 'light') {
  document.body.classList.add('light-theme');
  themeToggle.textContent = '☀';
}
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-theme');
  const isLight = document.body.classList.contains('light-theme');
  themeToggle.textContent = isLight ? '☀' : '☾';
  localStorage.setItem('hk-portfolio-theme', isLight ? 'light' : 'dark');
});

// Project category filters
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    projectCards.forEach(card => {
      const shouldShow = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('filtered-out', !shouldShow);
      if (shouldShow) {
        card.classList.add('visible');
      }
    });
  });
});

// Project detail modal
const projectModal = document.getElementById('project-modal');
const modalTitle = document.getElementById('modal-title');
const modalDetails = document.getElementById('modal-details');
const modalStack = document.getElementById('modal-stack');
let lastFocusedElement = null;

function openProjectModal(card) {
  lastFocusedElement = document.activeElement;
  modalTitle.textContent = card.dataset.title;
  modalDetails.textContent = card.dataset.details;
  modalStack.textContent = card.dataset.stack;
  projectModal.classList.add('open');
  projectModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  projectModal.querySelector('.modal-close').focus();
}
function closeProjectModal() {
  projectModal.classList.remove('open');
  projectModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocusedElement) lastFocusedElement.focus();
}
projectCards.forEach(card => {
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', `View details for ${card.dataset.title}`);
  card.addEventListener('click', () => openProjectModal(card));
  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openProjectModal(card);
    }
  });
});
projectModal.querySelectorAll('[data-close-modal]').forEach(element => {
  element.addEventListener('click', closeProjectModal);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && projectModal.classList.contains('open')) closeProjectModal();
});

// Contact form validates fields and prepares an email in the user's email app.
const contactForm = document.getElementById('contact-form');
const formFeedback = document.getElementById('form-feedback');
contactForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  const name = document.getElementById('sender-name').value.trim();
  const email = document.getElementById('sender-email').value.trim();
  const message = document.getElementById('sender-message').value.trim();
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nReply to: ${email}`);
  formFeedback.textContent = 'Opening your email app…';
  window.location.href = `mailto:harikrishnan12407@gmail.com?subject=${subject}&body=${body}`;
});

// Back-to-top button
const backToTop = document.querySelector('.back-to-top');
function updateBackToTop() {
  backToTop.classList.toggle('show', window.scrollY > 550);
}
window.addEventListener('scroll', updateBackToTop, { passive: true });
updateBackToTop();
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Small toast helper for future copy/share actions
const toast = document.getElementById('toast');
let toastTimeout;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2200);
}
