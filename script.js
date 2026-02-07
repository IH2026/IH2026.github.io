document.addEventListener('DOMContentLoaded', () => {

  // --- Mobile Navigation Toggle ---
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.classList.toggle('active');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --- Header Shadow on Scroll ---
  const header = document.getElementById('site-header');
  const hero = document.getElementById('hero');

  if (hero && header) {
    const headerObserver = new IntersectionObserver(
      ([entry]) => {
        header.classList.toggle('scrolled', !entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    headerObserver.observe(hero);
  }

  // --- Scroll-Triggered Fade-In Animations ---
  const fadeElements = document.querySelectorAll('.fade-in');

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  });

  fadeElements.forEach(el => fadeObserver.observe(el));

  // --- Active Section Highlighting ---
  const sections = document.querySelectorAll('.section[id]');
  const navLinksList = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinksList.forEach(link => {
          link.classList.toggle('active',
            link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, {
    rootMargin: '-80px 0px -40% 0px',
    threshold: 0
  });

  sections.forEach(section => sectionObserver.observe(section));

  // --- Rotating "Currently" Text in Hero ---
  // ✏️ Edit these lines to update what shows on your site!
  const currentlyLines = [
    'Currently reading: The Emperor of All Maladies',
    'Currently listening to: Khruangbin',
    'Fun fact: I speak German and spent a winter working at Bayer in Leverkusen',
    'Ask me about: injectable hydrogels, pickleball strategy, or woodworking',
    'Latest project: turning my medical school CV into this website',
    'Favorite trail: Dish Loop at Stanford'
  ];

  const currentlyEl = document.getElementById('hero-currently');
  if (currentlyEl && currentlyLines.length > 0) {
    let currentIndex = 0;

    function showCurrently() {
      currentlyEl.classList.remove('show');
      setTimeout(() => {
        currentlyEl.textContent = currentlyLines[currentIndex];
        currentlyEl.classList.add('show');
        currentIndex = (currentIndex + 1) % currentlyLines.length;
      }, 500);
    }

    // Show first one immediately
    currentlyEl.textContent = currentlyLines[0];
    currentlyEl.classList.add('show');
    currentIndex = 1;

    // Rotate every 5 seconds
    setInterval(showCurrently, 5000);
  }

  // --- Scroll to Top Button ---
  const scrollTopBtn = document.getElementById('scroll-top');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      scrollTopBtn.classList.toggle('visible', window.scrollY > 600);
    }, { passive: true });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

});
