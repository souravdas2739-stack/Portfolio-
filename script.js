/**
 * Sourav Das - Business Growth Professional Portfolio
 * Premium Client-Side Interactions (script.js)
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileMenu();
  initScrollSpy();
  initScrollReveal();
  initStatsCounters();
  initSkillsFilter();
  initTestimonialsCarousel();
  initResumeActions();
  initContactForm();
});

/* ==========================================
   1. Light / Dark Theme Management
   ========================================== */
function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  const sunIcon = themeToggle.querySelector('.sun-icon');
  const moonIcon = themeToggle.querySelector('.moon-icon');
  
  // Check local storage or system preference
  const savedTheme = localStorage.getItem('theme');
  let currentTheme = 'dark'; // Default to dark
  
  if (savedTheme) {
    currentTheme = savedTheme;
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    currentTheme = 'light';
  }
  
  setTheme(currentTheme);

  themeToggle.addEventListener('click', () => {
    const activeTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  });

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    if (theme === 'dark') {
      sunIcon.style.display = 'block';
      moonIcon.style.display = 'none';
    } else {
      sunIcon.style.display = 'none';
      moonIcon.style.display = 'block';
    }
  }
}

/* ==========================================
   2. Mobile Hamburger Navigation Menu
   ========================================== */
function initMobileMenu() {
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  const links = navLinks.querySelectorAll('a');

  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', !isExpanded);
    navLinks.classList.toggle('open');
  });

  // Close menu when clicking outside or clicking any nav link
  document.addEventListener('click', (e) => {
    if (!menuToggle.contains(e.target) && !navLinks.contains(e.target)) {
      menuToggle.setAttribute('aria-expanded', 'false');
      navLinks.classList.remove('open');
    }
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      navLinks.classList.remove('open');
    });
  });
}

/* ==========================================
   3. Active Navigation Link ScrollSpy
   ========================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 180; // Offset for fixed navbar

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ==========================================
   4. Scroll Reveal Animations (Intersection Observer)
   ========================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Reveal once
      }
    });
  };

  const revealObserver = new IntersectionObserver(revealCallback, {
    root: null,
    threshold: 0.12,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));
}

/* ==========================================
   5. Animated Counter Stats Grid
   ========================================== */
function initStatsCounters() {
  const statNumbers = document.querySelectorAll('.stat-number');
  
  const countUp = (element) => {
    const target = parseInt(element.getAttribute('data-target'), 10);
    const suffix = element.getAttribute('data-suffix') || '';
    const prefix = element.getAttribute('data-prefix') || '';
    const duration = 1800; // Total duration in ms
    const frameRate = 1000 / 60; // 60fps
    const totalFrames = Math.round(duration / frameRate);
    let frame = 0;

    const animate = () => {
      frame++;
      const progress = frame / totalFrames;
      // Use quad ease out for premium deceleration feel
      const easeProgress = 1 - Math.pow(1 - progress, 2.5);
      const currentValue = Math.floor(easeProgress * target);
      
      element.textContent = `${prefix}${currentValue}${suffix}`;

      if (frame < totalFrames) {
        requestAnimationFrame(animate);
      } else {
        element.textContent = `${prefix}${target}${suffix}`;
      }
    };

    requestAnimationFrame(animate);
  };

  const counterCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        observer.unobserve(entry.target);
      }
    });
  };

  const counterObserver = new IntersectionObserver(counterCallback, {
    root: null,
    threshold: 0.5
  });

  statNumbers.forEach(num => counterObserver.observe(num));
}

/* ==========================================
   6. Interactive Skills Tab Classification
   ========================================== */
function initSkillsFilter() {
  const filterBtns = document.querySelectorAll('.skills-tab-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active status
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-category');

      skillCards.forEach(card => {
        const cardCat = card.getAttribute('data-skill-cat');
        
        if (category === 'all' || category === cardCat) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px) scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/* ==========================================
   7. Testimonials/Recommendations Carousel
   ========================================== */
function initTestimonialsCarousel() {
  const wrapper = document.getElementById('testimonial-wrapper');
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.carousel-dot');
  let currentIndex = 0;
  let intervalId;

  if (slides.length <= 1) return;

  function showSlide(index) {
    currentIndex = index;
    wrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
    
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentIndex);
    });
  }

  function startAutoPlay() {
    intervalId = setInterval(() => {
      let nextIndex = (currentIndex + 1) % slides.length;
      showSlide(nextIndex);
    }, 6000);
  }

  function stopAutoPlay() {
    clearInterval(intervalId);
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      stopAutoPlay();
      const index = parseInt(dot.getAttribute('data-index'), 10);
      showSlide(index);
      startAutoPlay();
    });
  });

  // Pause on hover
  const carouselContainer = document.querySelector('.testimonials-carousel');
  carouselContainer.addEventListener('mouseenter', stopAutoPlay);
  carouselContainer.addEventListener('mouseleave', startAutoPlay);

  startAutoPlay();
}

/* ==========================================
   8. Resume Print and Link Copy Actions
   ========================================== */
function initResumeActions() {
  const printBtn = document.getElementById('btn-print-resume');
  const copyBtn = document.getElementById('btn-copy-resume-link');

  printBtn.addEventListener('click', () => {
    window.print();
  });

  copyBtn.addEventListener('click', () => {
    const resumeUrl = window.location.origin + window.location.pathname + '#resume';
    
    navigator.clipboard.writeText(resumeUrl).then(() => {
      const originalText = copyBtn.innerHTML;
      copyBtn.innerHTML = `
        <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" width="16" height="16" xmlns="http://www.w3.org/2000/svg"><polyline points="20 6 9 17 4 12"></polyline></svg>
        Link Copied!
      `;
      copyBtn.style.borderColor = 'var(--accent-teal)';
      copyBtn.style.color = 'var(--accent-teal)';
      
      setTimeout(() => {
        copyBtn.innerHTML = originalText;
        copyBtn.style.borderColor = '';
        copyBtn.style.color = '';
      }, 2500);
    }).catch(err => {
      console.error('Failed to copy link: ', err);
      alert('Could not copy link. Feel free to copy from the address bar!');
    });
  });
}

/* ==========================================
   9. Interactive Contact Form with Validation
   ========================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const nameInput = document.getElementById('form-name');
  const emailInput = document.getElementById('form-email');
  const subjectInput = document.getElementById('form-subject');
  const messageInput = document.getElementById('form-message');
  const statusBanner = document.getElementById('form-status');
  const submitBtn = form.querySelector('button[type="submit"]');

  // Input listeners to clear errors on keypress
  [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
    input.addEventListener('input', () => {
      const group = input.parentElement;
      group.classList.remove('error');
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    statusBanner.style.display = 'none';

    let isValid = true;

    // Validate Name
    if (!nameInput.value.trim()) {
      showError(nameInput);
      isValid = false;
    }

    // Validate Email
    if (!validateEmail(emailInput.value.trim())) {
      showError(emailInput);
      isValid = false;
    }

    // Validate Subject
    if (!subjectInput.value.trim()) {
      showError(subjectInput);
      isValid = false;
    }

    // Validate Message
    if (!messageInput.value.trim()) {
      showError(messageInput);
      isValid = false;
    }

    if (!isValid) return;

    // Show sending state
    const originalBtnHTML = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="spinner" style="animation: spin 1s linear infinite;" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" width="16" height="16" xmlns="http://www.w3.org/2000/svg"><line x1="12" x2="12" y1="2" y2="6"></line><line x1="12" x2="12" y1="18" y2="22"></line><line x1="4.93" x2="7.76" y1="4.93" y2="7.76"></line><line x1="16.24" x2="19.07" y1="16.24" y2="19.07"></line><line x1="2" x2="6" y1="12" y2="12"></line><line x1="18" x2="22" y1="12" y2="12"></line><line x1="4.93" x2="7.76" y1="19.07" y2="16.24"></line><line x1="16.24" x2="19.07" y1="7.76" y2="4.93"></line></svg>
      Sending Message...
    `;

    // Real API submission to Web3Forms
    const formData = new FormData(form);
    
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData
    })
      .then(async (response) => {
        const json = await response.json();
        if (response.status === 200) {
          statusBanner.className = 'form-status success';
          statusBanner.textContent = 'Thank you! Your message has been sent successfully. I will get back to you shortly.';
          form.reset();
        } else {
          console.error(json);
          statusBanner.className = 'form-status error';
          statusBanner.textContent = json.message || 'Something went wrong. Please try again later.';
        }
      })
      .catch((error) => {
        console.error(error);
        statusBanner.className = 'form-status error';
        statusBanner.textContent = 'Something went wrong. Please check your network connection and try again.';
      })
      .finally(() => {
        statusBanner.style.display = 'block';
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
        statusBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
  });

  function showError(input) {
    const group = input.parentElement;
    group.classList.add('error');
  }

  function validateEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  }
}

// Inline CSS for spinner animation if not present
const spinnerStyle = document.createElement('style');
spinnerStyle.textContent = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;
document.head.appendChild(spinnerStyle);
