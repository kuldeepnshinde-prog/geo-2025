document.addEventListener('DOMContentLoaded', function () {
  // Navbar shrink on scroll
  const nav = document.getElementById('mainNav');
  function checkNavScroll() {
    if (window.scrollY > 60) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }
  checkNavScroll();
  window.addEventListener('scroll', checkNavScroll);

  // Smooth scroll for same-page anchors
  document.querySelectorAll('a.nav-link[href^="#"], a.footer-link[href^="#"], .hero-content a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Mobile menu auto-close after clicking an item
  const navMenu = document.getElementById('navMenu');
  if (navMenu) {
    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        if (window.getComputedStyle(document.querySelector('.navbar-toggler')).display !== 'none') {
          const bs = bootstrap.Collapse.getOrCreateInstance(navMenu);
          bs.hide();
        }
      });
    });
  }

  // Go to top button
  const goTopBtn = document.getElementById('goTopBtn');
  function toggleGoTop() {
    if (window.pageYOffset > 300) goTopBtn.style.display = 'flex';
    else goTopBtn.style.display = 'none';
  }
  toggleGoTop();
  window.addEventListener('scroll', toggleGoTop);
  goTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Basic front-end form validation
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      const name = contactForm.querySelector('[name="name"]');
      const email = contactForm.querySelector('[name="email"]');
      if (!name.value.trim() || !email.value.trim()) {
        e.preventDefault();
        alert('Please enter your name and email before submitting.');
        name.focus();
      }
    });
  }
});
