// ============ Loader ============
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (loader) loader.classList.add('hidden');
});

// ============ Navbar scroll state ============
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
  toggleBackToTop();
  highlightActiveLink();
});

// ============ Mobile menu ============
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('active');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
  });
});

// ============ Active link highlight on scroll ============
const sections = document.querySelectorAll('section[id]');
function highlightActiveLink() {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

// ============ Typing effect ============
const typedEl = document.getElementById('typed');
const roles = ['AI Engineer', 'Generative AI Developer', 'RAG & LangChain Builder', 'Machine Learning Enthusiast'];
let roleIndex = 0, charIndex = 0, deleting = false;

function typeLoop() {
  const currentRole = roles[roleIndex];
  if (!deleting) {
    typedEl.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === currentRole.length) {
      deleting = true;
      setTimeout(typeLoop, 1400);
      return;
    }
  } else {
    typedEl.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeLoop, deleting ? 45 : 90);
}
typeLoop();

// ============ Scroll reveal ============
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

// ============ Animated counters ============
const stats = document.querySelectorAll('.stat h3');
let countersStarted = false;

function animateCounters() {
  if (countersStarted) return;
  const aboutStats = document.querySelector('.about-stats');
  if (!aboutStats) return;
  const rect = aboutStats.getBoundingClientRect();
  if (rect.top < window.innerHeight - 100) {
    countersStarted = true;
    stats.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-count'), 10);
      let count = 0;
      const step = Math.max(1, Math.ceil(target / 60));
      const interval = setInterval(() => {
        count += step;
        if (count >= target) {
          count = target;
          clearInterval(interval);
        }
        stat.textContent = count;
      }, 25);
    });
  }
}
window.addEventListener('scroll', animateCounters);

// ============ Back to top ============
const backToTop = document.getElementById('backToTop');
function toggleBackToTop() {
  backToTop.classList.toggle('show', window.scrollY > 500);
}
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============ Contact form (mailto handoff) ============
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(contactForm);
  const name = data.get('name');
  const email = data.get('email');
  const subject = data.get('subject');
  const message = data.get('message');

  const body = `Name: ${name}%0AEmail: ${email}%0A%0A${encodeURIComponent(message)}`;
  const mailtoLink = `mailto:muhibkhan9795@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;

  window.location.href = mailtoLink;
  formNote.textContent = "Opening your email client...";
  contactForm.reset();
});

// ============ Footer year ============
document.getElementById('year').textContent = new Date().getFullYear();
