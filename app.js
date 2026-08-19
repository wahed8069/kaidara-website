document.addEventListener('DOMContentLoaded', () => {

  /* --- CUSTOM INERTIA CURSOR --- */
  const cursor = document.getElementById('custom-cursor');
  const cursorDot = document.getElementById('custom-cursor-dot');
  
  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;
  
  // Track mouse coordinates
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Immediate dot positioning
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;
  });
  
  // Smoothly interpolate cursor position (lerp physics)
  function animateCursor() {
    const lerpFactor = 0.12;
    cursorX += (mouseX - cursorX) * lerpFactor;
    cursorY += (mouseY - cursorY) * lerpFactor;
    
    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;
    
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Add hover classes for custom cursor style shifts
  const interactables = document.querySelectorAll('a, button, .work-tile, .service-row, #scroll-btn');
  
  interactables.forEach(item => {
    item.addEventListener('mouseenter', () => {
      if (item.classList.contains('contact-cta') || item.tagName === 'A' || item.classList.contains('nav-link')) {
        cursor.classList.add('link-hovered');
      } else {
        cursor.classList.add('hovered');
      }
      cursorDot.style.transform = 'translate(-50%, -50%) scale(1.6)';
    });
    
    item.addEventListener('mouseleave', () => {
      cursor.classList.remove('hovered');
      cursor.classList.remove('link-hovered');
      cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
    });
  });

  /* --- HEADER AND SCROLL PROGRESS --- */
  const header = document.getElementById('header');
  const scrollProgressBar = document.getElementById('scroll-progress-bar');
  
  window.addEventListener('scroll', () => {
    // 1. Header background shift on scroll
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    // 2. Update scroll progress indicator
    const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (totalScroll > 0) {
      const percentage = (window.scrollY / totalScroll) * 100;
      scrollProgressBar.style.width = `${percentage}%`;
    }
  });

  /* --- SCROLL REVEAL (INTERSECTION OBSERVER) --- */
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12, // trigger when 12% of the element is visible
    rootMargin: '0px 0px -40px 0px'
  });
  
  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  /* --- SMOOTH HERO SCROLL BUTTON --- */
  const scrollBtn = document.getElementById('scroll-btn');
  if (scrollBtn) {
    scrollBtn.addEventListener('click', () => {
      const nextSection = document.getElementById('philosophy');
      if (nextSection) {
        nextSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
});
