// myjs.js - Portfolio with Left Navigation

console.log("Jerone's Portfolio with Left Navigation - JavaScript initialized!");

// Main initialization function
function initPortfolio() {
  
  // Mobile Menu Toggle
  setupMobileMenu();
  
  // Tab Navigation Functionality
  setupTabNavigation();
  
  // Project Filtering
  setupProjectFilters();
  
  // Contact Form Handling
  setupContactForm();
  
  // Contact Action Buttons
  setupContactActions();
  
  // Initialize animations
  setupAnimations();
  
  // Update footer year
  updateFooterYear();
  
  console.log('Portfolio with left navigation initialized successfully!');
}

// Mobile Menu Setup
function setupMobileMenu() {
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const closeNavBtn = document.querySelector('.close-nav-btn');
  const leftNav = document.querySelector('.left-nav');
  const navLinks = document.querySelectorAll('.nav-link');
  
  // Toggle mobile menu
  function toggleMobileMenu() {
    leftNav.classList.toggle('active');
    document.body.style.overflow = leftNav.classList.contains('active') ? 'hidden' : '';
  }
  
  // Open mobile menu
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
  }
  
  // Close mobile menu
  if (closeNavBtn) {
    closeNavBtn.addEventListener('click', toggleMobileMenu);
  }
  
  // Close menu when clicking on nav links (on mobile)
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      if (window.innerWidth <= 768) {
        toggleMobileMenu();
      }
    });
  });
  
  // Close menu when clicking outside (on mobile)
  document.addEventListener('click', function(event) {
    if (window.innerWidth <= 768 && 
        leftNav.classList.contains('active') &&
        !leftNav.contains(event.target) && 
        !mobileMenuBtn.contains(event.target)) {
      toggleMobileMenu();
    }
  });
  
  // Close menu with Escape key
  document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && leftNav.classList.contains('active')) {
      toggleMobileMenu();
    }
  });
  
  // Update mobile menu button icon based on menu state
  const observer = new MutationObserver(function(mutations) {
    mutations.forEach(function(mutation) {
      if (mutation.attributeName === 'class') {
        const icon = mobileMenuBtn.querySelector('i');
        if (leftNav.classList.contains('active')) {
          icon.className = 'fas fa-times';
        } else {
          icon.className = 'fas fa-bars';
        }
      }
    });
  });
  
  observer.observe(leftNav, { attributes: true });
}

// Tab Navigation Setup
function setupTabNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  const tabContents = document.querySelectorAll('.tab-content');
  const navButtons = document.querySelectorAll('[data-tab]');

  // Function to switch tabs
  function switchTab(tabId) {
    // Remove active class from all tabs and contents
    navLinks.forEach(link => link.classList.remove('active'));
    tabContents.forEach(content => content.classList.remove('active'));
    
    // Add active class to clicked tab
    const activeLink = document.querySelector(`.nav-link[data-tab="${tabId}"]`);
    if (activeLink) {
      activeLink.classList.add('active');
    }
    
    // Show corresponding content
    const activeContent = document.getElementById(`${tabId}-tab`);
    if (activeContent) {
      activeContent.classList.add('active');
    }
    
    // Update URL hash for bookmarking
    window.location.hash = tabId;
    
    // Scroll to top when switching tabs
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Add click event to navigation links
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const tabId = this.getAttribute('data-tab');
      if (tabId) {
        switchTab(tabId);
      }
    });
  });

  // Add click event to navigation buttons (like in hero section)
  navButtons.forEach(button => {
    if (button.hasAttribute('data-tab')) {
      button.addEventListener('click', function() {
        const tabId = this.getAttribute('data-tab');
        if (tabId) {
          switchTab(tabId);
        }
      });
    }
  });

  // Check URL hash on page load
  function checkInitialTab() {
    const hash = window.location.hash.substring(1); // Remove the # symbol
    if (hash && document.getElementById(`${hash}-tab`)) {
      switchTab(hash);
    } else {
      // Default to home tab
      switchTab('home');
    }
  }

  // Initialize tab on page load
  checkInitialTab();

  // Listen for hash changes (when user clicks browser back/forward)
  window.addEventListener('hashchange', function() {
    const hash = window.location.hash.substring(1);
    if (hash && document.getElementById(`${hash}-tab`)) {
      switchTab(hash);
    }
  });
}

// Project Filtering Setup
function setupProjectFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card-large');

  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      // Remove active class from all filter buttons
      filterButtons.forEach(btn => btn.classList.remove('active'));
      
      // Add active class to clicked button
      this.classList.add('active');
      
      const filterValue = this.getAttribute('data-filter');
      
      // Filter project cards
      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

// Contact Form Setup
function setupContactForm() {
  const contactForm = document.getElementById('contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(this);
      const formObject = Object.fromEntries(formData.entries());
      
      // Basic validation
      if (!formObject.name || !formObject.email || !formObject.subject || !formObject.message) {
        showNotification('Please fill in all fields', 'error');
        return;
      }
      
      // Show loading state
      const submitBtn = this.querySelector('.submit-btn');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;
      
      // Simulate sending (in a real app, you would send to a server)
      setTimeout(() => {
        // Reset form
        this.reset();
        
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Show success message
        showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
        
        // Log the message (in production, send to backend)
        console.log('Contact form submission:', formObject);
        
      }, 1500);
    });
  }
}

// Contact Action Buttons Setup
function setupContactActions() {
  const contactActions = document.querySelectorAll('.contact-action');
  
  contactActions.forEach(action => {
    action.addEventListener('click', function() {
      const actionType = this.getAttribute('data-action');
      
      switch(actionType) {
        case 'call':
          if (confirm('Call +63994-510-9865?')) {
            window.location.href = 'tel:+639945109865';
          }
          break;
          
        case 'email':
          window.location.href = 'mailto:jerone.gondong@bisu.edu.ph';
          break;
          
        case 'message':
          window.open('https://www.facebook.com/share/19i3Put3NF/', '_blank');
          break;
      }
    });
  });
}

// Animation Setup
function setupAnimations() {
  // Initialize skill bars animation
  const skillBars = document.querySelectorAll('.skill-level');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Get the width from style attribute
        const width = entry.target.style.width;
        entry.target.style.width = '0%';
        
        // Animate to the actual width
        setTimeout(() => {
          entry.target.style.transition = 'width 1.5s ease-in-out';
          entry.target.style.width = width;
        }, 300);
        
        // Stop observing after animation
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  
  skillBars.forEach(bar => observer.observe(bar));
  
  // Add hover animations to cards
  const cards = document.querySelectorAll('.stat-card, .detail-card, .contact-method-card, .project-card-large');
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)';
    });
  });
}

// Notification System
function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.textContent = message;
  
  // Add styles
  notification.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    padding: 15px 25px;
    border-radius: 8px;
    color: ${type === 'error' ? 'white' : 'white'};
    background-color: ${type === 'error' ? '#ff6b6b' : '#2ca9e0'};
    font-weight: 600;
    z-index: 9999;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    animation: slideIn 0.3s ease, fadeOut 0.3s ease 2.7s;
    max-width: 300px;
  `;
  
  document.body.appendChild(notification);
  
  // Remove after 3 seconds
  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// Update Footer Year
function updateFooterYear() {
  const currentYear = new Date().getFullYear();
  const yearElement = document.getElementById('current-year');
  
  if (yearElement) {
    yearElement.textContent = currentYear;
  }
  
  // Also update any other year elements
  const yearElements = document.querySelectorAll('small');
  yearElements.forEach(element => {
    if (element.textContent.includes('2025')) {
      element.textContent = element.textContent.replace('2025', currentYear);
    }
  });
}

// Add Global Styles for JavaScript Features
function addGlobalStyles() {
  const styles = `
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
    
    @keyframes fadeOut {
      from { opacity: 1; }
      to { opacity: 0; }
    }
    
    .tab-content {
      transition: opacity 0.3s ease;
    }
    
    .project-card-large {
      transition: all 0.3s ease;
    }
    
    /* Overlay for mobile menu */
    body::after {
      content: '';
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.7);
      z-index: 1000;
      opacity: 0;
      visibility: hidden;
      transition: all 0.3s ease;
    }
    
    body.menu-open::after {
      opacity: 1;
      visibility: visible;
    }
    
    @media (max-width: 768px) {
      .left-nav.active + main::after {
        opacity: 1;
        visibility: visible;
      }
    }
  `;
  
  const styleEl = document.createElement('style');
  styleEl.textContent = styles;
  document.head.appendChild(styleEl);
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  addGlobalStyles();
  initPortfolio();
  
  // Add keyboard navigation for tabs
  document.addEventListener('keydown', function(e) {
    const activeLink = document.querySelector('.nav-link.active');
    const navLinks = document.querySelectorAll('.nav-link');
    const currentIndex = Array.from(navLinks).indexOf(activeLink);
    
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIndex = (currentIndex + 1) % navLinks.length;
      navLinks[nextIndex].click();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prevIndex = (currentIndex - 1 + navLinks.length) % navLinks.length;
      navLinks[prevIndex].click();
    }
  });
  
  // Page load completion
  setTimeout(() => {
    console.log('Page fully loaded and interactive');
  }, 500);
});

// Error handling
window.addEventListener('error', function(e) {
  console.error('JavaScript Error:', e.message, e.filename, e.lineno);
});

// Export functions for debugging
if (typeof window !== 'undefined') {
  window.portfolioUtils = {
    switchTab: function(tabId) {
      const link = document.querySelector(`.nav-link[data-tab="${tabId}"]`);
      if (link) link.click();
    },
    showNotification,
    updateFooterYear,
    toggleMenu: function() {
      document.querySelector('.mobile-menu-btn').click();
    }
  };
}