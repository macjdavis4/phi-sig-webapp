// ===== Navbar scroll effect =====
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section, .hero');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== Mobile menu toggle =====
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  navToggle.classList.toggle('active');
});

// Close mobile menu on link click
navMenu.addEventListener('click', (e) => {
  if (e.target.classList.contains('nav-link')) {
    navMenu.classList.remove('open');
    navToggle.classList.remove('active');
  }
});

// ===== Active nav link on scroll =====
const observerOptions = {
  root: null,
  rootMargin: '-40% 0px -60% 0px',
  threshold: 0,
};

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}, observerOptions);

sections.forEach((section) => navObserver.observe(section));

// ===== Fade-in on scroll =====
const fadeElements = document.querySelectorAll(
  '.section-label, .section-title, .section-desc, .welcome-content, .welcome-card, ' +
  '.news-card, .value-item, .crest-display, .schedule-day, .photo-placeholder, ' +
  '.dues-card, .donate-box, .contact-form, .info-card'
);

fadeElements.forEach((el) => el.classList.add('fade-in'));

const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
);

fadeElements.forEach((el) => fadeObserver.observe(el));

// ===== Contact form handling =====
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = new FormData(contactForm);
  const data = Object.fromEntries(formData);

  // In a real implementation, this would send to a backend
  alert(
    `Thank you, ${data.firstName}! Your message has been received. We'll get back to you soon.`
  );
  contactForm.reset();
});

// ===== Follow form handling =====
const followForm = document.getElementById('followForm');
followForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thank you for subscribing! You will receive alumni news updates via email.');
  followForm.reset();
});

// ===== Smooth scroll for hero scroll arrow =====
document.querySelector('.hero-scroll a').addEventListener('click', (e) => {
  e.preventDefault();
  const target = document.querySelector(e.currentTarget.getAttribute('href'));
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' });
  }
});
