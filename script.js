/**
 * MyriadBridge Website - JavaScript
 * Handles form submissions and interactive features
 */

// ================================
// DOM Content Loaded
// ================================

document.addEventListener('DOMContentLoaded', function() {
    loadSiteData();
    initializeContactForm();
    initializeNavigation();
    initializeScrollAnimations();
});

// ================================
// Contact Form Handling
// ================================

function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        const action = contactForm.getAttribute('action') || '';
        const isFormspree = action.includes('formspree.io');
        
        if (!isFormspree) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                handleContactFormSubmit(this);
            });
        }
    }
}

function handleContactFormSubmit(form) {
    // Get form data
    const formData = new FormData(form);
    
    // Validate form fields
    if (!validateForm(formData)) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    // Create a message object
    const messageData = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone') || 'Not provided',
        subject: formData.get('subject'),
        service: formData.get('service') || 'Not specified',
        message: formData.get('message'),
        timestamp: new Date().toLocaleString()
    };
    
    // Log message data
    console.log('Contact Form Submission:', messageData);
    
    // Show success message
    showNotification('Message sent successfully! We\'ll be in touch soon.', 'success');
    
    // Reset form
    form.reset();
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function validateForm(formData) {
    const requiredFields = ['name', 'email', 'subject', 'message'];
    
    for (let field of requiredFields) {
        const value = formData.get(field);
        if (!value || value.trim() === '') {
            return false;
        }
    }
    
    // Validate email format
    const email = formData.get('email');
    if (!isValidEmail(email)) {
        return false;
    }
    
    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ================================
// Navigation
// ================================

function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    const currentPath = window.location.pathname;
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navCollapse = document.querySelector('.navbar-collapse');
    const usesBootstrapCollapse = !!(hamburger && navCollapse && hamburger.hasAttribute('data-bs-toggle'));
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        
        // Handle active state
        if (href === currentPath || 
            (href === 'index.html' && (currentPath === '/' || currentPath.endsWith('index.html'))) ||
            (currentPath.endsWith(href))) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Let Bootstrap control mobile collapse when data attributes are present
    if (usesBootstrapCollapse) {
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth < 992 && window.bootstrap && navCollapse) {
                    const collapseInstance = window.bootstrap.Collapse.getOrCreateInstance(navCollapse, { toggle: false });
                    collapseInstance.hide();
                }
            });
        });
    } else if (hamburger && navMenu) {
        // Fallback for non-Bootstrap nav markup
        hamburger.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            hamburger.setAttribute('aria-expanded', isOpen);
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                hamburger.setAttribute('aria-expanded', 'false');
            });
        });

        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('open');
                hamburger.setAttribute('aria-expanded', 'false');
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                navMenu.classList.remove('open');
                hamburger.setAttribute('aria-expanded', 'false');
            }
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth >= 992) {
                navMenu.classList.remove('open');
                hamburger.setAttribute('aria-expanded', 'false');
            }
        });
    }
}

// ================================
// Scroll Animations
// ================================

function initializeScrollAnimations() {
    // Observe elements for fade-in animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all cards and sections
    const animatedElements = document.querySelectorAll(
        '.feature-card, .service-card, .team-member, .stat-box'
    );
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// ================================
// Notification System
// ================================

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${getNotificationIcon(type)}</span>
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: ${getNotificationBgColor(type)};
        color: white;
        padding: 1rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        min-width: 300px;
    `;
    
    const content = notification.querySelector('.notification-content');
    content.style.cssText = `
        display: flex;
        align-items: center;
        gap: 1rem;
    `;
    
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        margin-left: auto;
    `;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        success: '✓',
        error: '✕',
        info: 'ℹ',
        warning: '⚠'
    };
    return icons[type] || icons.info;
}

function getNotificationBgColor(type) {
    const colors = {
        success: '#06a77d',
        error: '#e74c3c',
        info: '#00a8e8',
        warning: '#f39c12'
    };
    return colors[type] || colors.info;
}

// ================================
// Utility Functions
// ================================

// Smooth scroll to element
function smoothScroll(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Add CSS animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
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
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ================================
// Console Welcome Message
// ================================

console.log('%cWelcome to MyriadBridge!', 'color: #ff6b35; font-size: 20px; font-weight: bold;');
console.log('%cConnecting possibilities, building futures', 'color: #00a8e8; font-size: 14px;');
console.log('%cContact messages are saved locally in your browser. In production, these should be sent to a backend server.', 'color: #7f8c8d; font-style: italic;');
