// ===== HEADER SCROLL EFFECT =====
const header = document.getElementById('header');
const topBar = document.getElementById('top-bar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    header.classList.add('scrolled');
    topBar.style.transform = 'translateY(-100%)';
    header.style.top = '0';
  } else {
    header.classList.remove('scrolled');
    topBar.style.transform = 'translateY(0)';
    header.style.top = '36px';
  }
});

// ===== MOBILE MENU =====
const burgerBtn = document.getElementById('burger-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

burgerBtn.addEventListener('click', () => {
  burgerBtn.classList.toggle('active');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    burgerBtn.classList.remove('active');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ===== SCROLL ANIMATIONS =====
const animateElements = () => {
  const targets = document.querySelectorAll(
    '.about__title, .about__description, .service-card, .advantage-item, .value-block, .portfolio__slide, .cta-section__content, .contact__info, .contact__form'
  );
  targets.forEach(el => {
    if (!el.classList.contains('fade-in')) {
      el.classList.add('fade-in');
    }
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
};

// ===== PORTFOLIO CAROUSEL =====
const track = document.getElementById('portfolio-track');
const prevBtn = document.getElementById('portfolio-prev');
const nextBtn = document.getElementById('portfolio-next');
const dotsContainer = document.getElementById('portfolio-dots');

let currentSlide = 0;
let slidesPerView = 3;

function getSlidesPerView() {
  if (window.innerWidth <= 768) return 1;
  if (window.innerWidth <= 1024) return 2;
  return 3;
}

function getTotalSlides() {
  return track ? track.children.length : 0;
}

function getMaxSlide() {
  return Math.max(0, getTotalSlides() - slidesPerView);
}

function updateCarousel() {
  if (!track) return;
  const slideWidth = 100 / slidesPerView;
  track.style.transform = `translateX(-${currentSlide * slideWidth}%)`;
  updateDots();
}

function createDots() {
  if (!dotsContainer) return;
  dotsContainer.innerHTML = '';
  const maxSlide = getMaxSlide();
  for (let i = 0; i <= maxSlide; i++) {
    const dot = document.createElement('span');
    dot.classList.add('dot');
    if (i === currentSlide) dot.classList.add('active');
    dot.addEventListener('click', () => {
      currentSlide = i;
      updateCarousel();
    });
    dotsContainer.appendChild(dot);
  }
}

function updateDots() {
  if (!dotsContainer) return;
  dotsContainer.querySelectorAll('.dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
  });
}

if (prevBtn) {
  prevBtn.addEventListener('click', () => {
    currentSlide = Math.max(0, currentSlide - 1);
    updateCarousel();
  });
}

if (nextBtn) {
  nextBtn.addEventListener('click', () => {
    currentSlide = Math.min(getMaxSlide(), currentSlide + 1);
    updateCarousel();
  });
}

function initCarousel() {
  slidesPerView = getSlidesPerView();
  currentSlide = Math.min(currentSlide, getMaxSlide());
  createDots();
  updateCarousel();
}

window.addEventListener('resize', initCarousel);

// ===== SMOOTH SCROLL FOR NAV LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = document.getElementById('contact-submit');
    const originalText = btn.innerHTML;
    btn.innerHTML = '✓ MENSAJE ENVIADO';
    btn.style.background = '#22c55e';
    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.style.background = '';
      contactForm.reset();
    }, 3000);
  });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  animateElements();
  initCarousel();
});
