/* =========================================================
   PORTFOLIO SCRIPT
   Table of contents:
   1. Loader
   2. Particles.js config
   3. AOS init
   4. Typed.js rotating roles
   5. Navbar scroll + active link + hamburger
   6. Scroll progress bar
   7. Cursor glow
   8. Animated counters
   9. Skill bars animation
   10. About tabs
   11. Project filtering
   12. Swiper testimonials
   13. Contact form validation
   14. Back to top
   15. Lightbox for certificates
   16. Footer year
========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. LOADER ---------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hide'), 600);
  });

  /* ---------- 2. PARTICLES.JS ---------- */
  if (window.particlesJS) {
    particlesJS('particles-js', {
      particles: {
        number: { value: 55, density: { enable: true, value_area: 900 } },
        color: { value: ['#3B82F6', '#8B5CF6', '#06B6D4'] },
        shape: { type: 'circle' },
        opacity: { value: 0.4, random: true },
        size: { value: 2.5, random: true },
        line_linked: { enable: true, distance: 140, color: '#3B82F6', opacity: 0.15, width: 1 },
        move: { enable: true, speed: 1, out_mode: 'out' }
      },
      interactivity: {
        detect_on: 'canvas',
        events: {
          onhover: { enable: true, mode: 'grab' },
          onclick: { enable: false },
          resize: true
        },
        modes: { grab: { distance: 140, line_linked: { opacity: 0.3 } } }
      },
      retina_detect: true
    });
  }

  /* ---------- 3. AOS INIT ---------- */
  if (window.AOS) {
    AOS.init({ duration: 900, once: true, easing: 'ease-out-cubic', offset: 80 });
  }

  /* ---------- 4. TYPED.JS ---------- */
  if (window.Typed) {
    new Typed('#typed', {
      strings: ['Frontend Developer', 'Web Designer', 'UI Developer', 'Problem Solver'],
      typeSpeed: 55,
      backSpeed: 30,
      backDelay: 1400,
      loop: true,
      showCursor: false
    });
  }

  /* ---------- 5. NAVBAR ---------- */
  const navbar = document.getElementById('navbar');
  const navLinks = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');
  const navLinkItems = document.querySelectorAll('.nav-link');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  navLinkItems.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });

  const sections = document.querySelectorAll('section[id]');

  function setActiveNav() {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 140;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    navLinkItems.forEach(link => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  }

  /* ---------- 6. SCROLL PROGRESS + NAVBAR SCROLL STATE ---------- */
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = progress + '%';

    navbar.classList.toggle('scrolled', scrollTop > 60);
    backToTop.classList.toggle('show', scrollTop > 500);

    setActiveNav();
  }
  window.addEventListener('scroll', onScroll);
  onScroll();

  /* ---------- 7. CURSOR GLOW (desktop only) ---------- */
  const cursorGlow = document.getElementById('cursorGlow');
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    cursorGlow.style.display = 'block';
    window.addEventListener('mousemove', e => {
      cursorGlow.style.left = e.clientX + 'px';
      cursorGlow.style.top = e.clientY + 'px';
    });
  }

  /* ---------- 8. ANIMATED COUNTERS ---------- */
  const counters = document.querySelectorAll('.counter');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.done) {
        entry.target.dataset.done = 'true';
        const target = +entry.target.dataset.target;
        let count = 0;
        const step = Math.max(target / 60, 1);
        const update = () => {
          count += step;
          if (count < target) {
            entry.target.textContent = Math.ceil(count);
            requestAnimationFrame(update);
          } else {
            entry.target.textContent = target;
          }
        };
        update();
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  /* ---------- 9. SKILL BARS ---------- */
  const skillFills = document.querySelectorAll('.skill-fill');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.percent + '%';
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  skillFills.forEach(f => skillObserver.observe(f));

  /* ---------- 10. ABOUT TABS ---------- */
  const tabBtns = document.querySelectorAll('.tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.tab).classList.add('active');
    });
  });

  /* ---------- 11. PROJECT FILTERING ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      projectCards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hide', !match);
      });
    });
  });

  /* ---------- 12. SWIPER TESTIMONIALS ---------- */
  if (window.Swiper && document.querySelector('.testimonial-swiper')) {
    new Swiper('.testimonial-swiper', {
      loop: true,
      autoplay: { delay: 4500, disableOnInteraction: false },
      pagination: { el: '.swiper-pagination', clickable: true },
      slidesPerView: 1,
      spaceBetween: 30
    });
  }

  /* ---------- 13. CONTACT FORM VALIDATION ---------- */
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  function validateField(field) {
    const group = field.closest('.form-group');
    let valid = field.value.trim().length > 0;
    if (field.type === 'email' && valid) {
      valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
    }
    group.classList.toggle('invalid', !valid);
    return valid;
  }

  if (contactForm) {
    contactForm.querySelectorAll('input, textarea').forEach(field => {
      field.addEventListener('blur', () => validateField(field));
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fields = contactForm.querySelectorAll('input, textarea');
      let allValid = true;
      fields.forEach(field => { if (!validateField(field)) allValid = false; });

      if (allValid) {
        contactForm.style.display = 'none';
        formSuccess.classList.add('show');
        setTimeout(() => {
          contactForm.reset();
          contactForm.style.display = 'block';
          formSuccess.classList.remove('show');
        }, 4000);
      }
    });
  }

  /* ---------- 14. BACK TO TOP ---------- */
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- 15. LIGHTBOX FOR CERTIFICATES ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.cert-img img').forEach(img => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightbox.classList.add('show');
    });
  });
  lightboxClose.addEventListener('click', () => lightbox.classList.remove('show'));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('show');
  });

  /* ---------- 16. FOOTER YEAR ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});
