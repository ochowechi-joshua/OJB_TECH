// ===== Mobile Navigation Toggle =====
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuToggle.addEventListener('click', () => {
  nav.classList.toggle('active');
  menuToggle.setAttribute('aria-expanded', nav.classList.contains('active'));
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  if (!nav.contains(e.target) && !menuToggle.contains(e.target)) {
    nav.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
});

// ===== Header Scroll Effect =====
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.4)';
  } else {
    header.style.boxShadow = 'none';
  }
});

// ===== Smooth Active Nav Highlight =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav a');

function highlightNavLink() {
  let scrollY = window.pageYOffset;
  
  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 150;
    const sectionId = section.getAttribute('id');
    
    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', highlightNavLink);
window.addEventListener('load', highlightNavLink);

// ===== Contact Form Handling =====
const contactForm = document.getElementById('contact-form');
const submitBtn = contactForm.querySelector('button[type="submit"]');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  // Disable submit button
  const originalText = submitBtn.textContent;
  submitBtn.innerHTML = '<span class="loading"></span> Sending...';
  submitBtn.disabled = true;
  
  // Get form data
  const formData = new FormData(contactForm);
  const data = Object.fromEntries(formData);
  
  // Simple validation
  if (!data.name || !data.email) {
    alert('Please fill in your name and email.');
    resetSubmitButton(originalText);
    return;
  }
  
  // Simulate API call (replace with real backend integration)
  try {
    // This would be replaced with actual fetch to your backend
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay
    
    // Success feedback
    showNotification(`Thanks ${data.name}! OJB TECH will contact you soon 🚀`, 'success');
    
    // Reset form
    contactForm.reset();
    
  } catch (error) {
    showNotification('Oops! Something went wrong. Please try again.', 'error');
  } finally {
    resetSubmitButton(originalText);
  }
});

function resetSubmitButton(originalText) {
  submitBtn.innerHTML = originalText;
  submitBtn.disabled = false;
}

function showNotification(message, type) {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${type === 'success' ? '#10b981' : '#ef4444'};
    color: white;
    padding: 15px 25px;
    border-radius: 8px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    z-index: 10000;
    animation: slideIn 0.3s ease;
  `;
  
  document.body.appendChild(notification);
  
  // Remove after 4 seconds
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 4000);
}

// Add keyframes for notifications
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// ===== Scroll Reveal Animation =====
const reveals = document.querySelectorAll('.reveal');

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  const revealPoint = 100;
  
  reveals.forEach((el, index) => {
    const elementTop = el.getBoundingClientRect().top;
    
    if (elementTop < windowHeight - revealPoint) {
      // Add delay based on index for staggered effect
      setTimeout(() => {
        el.classList.add('active');
      }, index * 100);
    }
  });
}

// Throttle scroll events for better performance
let scrollTimeout;
window.addEventListener('scroll', () => {
  if (!scrollTimeout) {
    scrollTimeout = setTimeout(() => {
      revealOnScroll();
      scrollTimeout = null;
    }, 50);
  }
});

// Initial reveal on load
window.addEventListener('load', () => {
  revealOnScroll();
});

// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (!targetElement) return;
    
    // Close mobile menu if open
    nav.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    
    // Calculate scroll position (account for fixed header)
    const headerHeight = header.offsetHeight;
    const targetPosition = targetElement.offsetTop - headerHeight;
    
    // Smooth scroll
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  });
});

// ===== Intersection Observer for better performance =====
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, observerOptions);

// Observe all reveal elements
reveals.forEach(el => observer.observe(el));

// ===== Form Input Enhancements =====
const formInputs = contactForm.querySelectorAll('input, textarea');

formInputs.forEach(input => {
  // Add focus styles
  input.addEventListener('focus', () => {
    input.parentElement.classList.add('focused');
  });
  
  input.addEventListener('blur', () => {
    if (!input.value) {
      input.parentElement.classList.remove('focused');
    }
  });
  
  // Auto-resize textarea
  if (input.tagName === 'TEXTAREA') {
    input.addEventListener('input', function() {
      this.style.height = 'auto';
      this.style.height = (this.scrollHeight) + 'px';
    });
  }
});

// ===== Initialize on DOM Content Loaded =====
document.addEventListener('DOMContentLoaded', () => {
  // Set current year in footer
  const yearSpan = document.querySelector('.footer-bottom p');
  if (yearSpan) {
    yearSpan.textContent = yearSpan.textContent.replace('2024', new Date().getFullYear());
  }
  
  // Add keyboard navigation for menu
  menuToggle.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      menuToggle.click();
    }
  });
  
  // Log for debugging (remove in production)
  console.log('OJB TECH website loaded successfully!');
});