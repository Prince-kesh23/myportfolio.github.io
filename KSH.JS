// ===============================================
// KESH - Portfolio Website JavaScript
// Broadcast Technician & Media Producer
// ===============================================

// Smooth Scrolling for Navigation Links
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Update active link
            updateActiveLink();
        }
    });
});

// Update Active Navigation Link on Scroll
window.addEventListener('scroll', updateActiveLink);

function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 250) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
}

// Add CSS for active navigation link
const style = document.createElement('style');
style.textContent = `
    nav a.active {
        color: #00d4ff;
        font-weight: 600;
        border-bottom: 2px solid #00d4ff;
        padding-bottom: 0.25rem;
    }
`;
document.head.appendChild(style);

// Form Submission Handler
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const nameInput = form.querySelector('input[placeholder="Your Name"]');
            const emailInput = form.querySelector('input[placeholder="Your Email"]');
            const messageInput = form.querySelector('textarea[placeholder="Your Message"]');
            
            // Validate form
            if (!nameInput.value.trim()) {
                showAlert('Please enter your name', 'error');
                return;
            }
            
            if (!emailInput.value.trim()) {
                showAlert('Please enter your email', 'error');
                return;
            }
            
            if (!isValidEmail(emailInput.value)) {
                showAlert('Please enter a valid email address', 'error');
                return;
            }
            
            if (!messageInput.value.trim()) {
                showAlert('Please enter your message', 'error');
                return;
            }
            
            // Create form data
            const formData = {
                name: nameInput.value.trim(),
                email: emailInput.value.trim(),
                message: messageInput.value.trim(),
                timestamp: new Date().toISOString()
            };
            
            // Log form data (in real implementation, send to server)
            console.log('Form submitted:', formData);
            
            // Save to localStorage as backup
            let submissions = JSON.parse(localStorage.getItem('formSubmissions')) || [];
            submissions.push(formData);
            localStorage.setItem('formSubmissions', JSON.stringify(submissions));
            
            // Show success message
            showAlert('Thank you for your message! I will get back to you soon.', 'success');
            
            // Reset form
            form.reset();
            
            // Clear success message after 5 seconds
            setTimeout(() => {
                removeAlert();
            }, 5000);
        });
    }
});

// Email Validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Alert Notification System
function showAlert(message, type = 'info') {
    removeAlert(); // Remove existing alerts
    
    const alertDiv = document.createElement('div');
    alertDiv.id = 'alert-notification';
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    
    // Add alert styles
    const alertStyle = document.createElement('style');
    alertStyle.textContent = `
        #alert-notification {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 6px;
            font-weight: 500;
            z-index: 1000;
            animation: slideIn 0.3s ease-out;
            max-width: 400px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }
        
        .alert-success {
            background: #4caf50;
            color: white;
        }
        
        .alert-error {
            background: #f44336;
            color: white;
        }
        
        .alert-info {
            background: #2196f3;
            color: white;
        }
        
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
        
        @media (max-width: 600px) {
            #alert-notification {
                left: 20px;
                right: 20px;
                max-width: none;
            }
        }
    `;
    
    if (!document.querySelector('style[data-alert-styles]')) {
        alertStyle.setAttribute('data-alert-styles', 'true');
        document.head.appendChild(alertStyle);
    }
    
    document.body.appendChild(alertDiv);
}

function removeAlert() {
    const alert = document.getElementById('alert-notification');
    if (alert) {
        alert.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => alert.remove(), 300);
    }
}

// Scroll Animation for Elements
function observeElements() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all cards and sections
    document.querySelectorAll('.card, .experience-item, .project-item').forEach(el => {
        observer.observe(el);
    });
}

// Add fade-in animation
const animationStyle = document.createElement('style');
animationStyle.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(animationStyle);

// Initialize observer when DOM is ready
document.addEventListener('DOMContentLoaded', observeElements);

// Mobile Menu Toggle (if hamburger menu is added)
function setupMobileMenu() {
    const header = document.querySelector('header');
    const nav = document.querySelector('nav');
    
    // Create hamburger button
    const hamburger = document.createElement('button');
    hamburger.id = 'hamburger-menu';
    hamburger.innerHTML = '☰';
    hamburger.style.display = 'none';
    hamburger.style.background = 'none';
    hamburger.style.border = 'none';
    hamburger.style.color = 'white';
    hamburger.style.fontSize = '1.5rem';
    hamburger.style.cursor = 'pointer';
    hamburger.style.zIndex = '101';
    
    // Toggle menu on click
    hamburger.addEventListener('click', function() {
        nav.style.display = nav.style.display === 'none' ? 'flex' : 'none';
    });
    
    // Show hamburger on mobile
    const handleResize = () => {
        if (window.innerWidth <= 768) {
            hamburger.style.display = 'block';
            nav.style.display = 'none';
        } else {
            hamburger.style.display = 'none';
            nav.style.display = 'flex';
        }
    };
    
    window.addEventListener('resize', handleResize);
    handleResize();
    
    header.appendChild(hamburger);
    
    // Close menu when link is clicked
    document.querySelectorAll('nav a[href^="#"]').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                nav.style.display = 'none';
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', setupMobileMenu);

// Scroll to Top Button
function setupScrollToTop() {
    const scrollBtn = document.createElement('button');
    scrollBtn.id = 'scroll-to-top';
    scrollBtn.innerHTML = '↑';
    scrollBtn.style.position = 'fixed';
    scrollBtn.style.bottom = '30px';
    scrollBtn.style.right = '30px';
    scrollBtn.style.padding = '12px 16px';
    scrollBtn.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    scrollBtn.style.color = 'white';
    scrollBtn.style.border = 'none';
    scrollBtn.style.borderRadius = '50%';
    scrollBtn.style.cursor = 'pointer';
    scrollBtn.style.fontSize = '1.2rem';
    scrollBtn.style.display = 'none';
    scrollBtn.style.zIndex = '999';
    scrollBtn.style.transition = 'all 0.3s ease';
    scrollBtn.style.width = '50px';
    scrollBtn.style.height = '50px';
    
    document.body.appendChild(scrollBtn);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.style.display = 'block';
        } else {
            scrollBtn.style.display = 'none';
        }
    });
    
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Add hover effect
    scrollBtn.addEventListener('mouseover', () => {
        scrollBtn.style.transform = 'scale(1.1)';
    });
    
    scrollBtn.addEventListener('mouseout', () => {
        scrollBtn.style.transform = 'scale(1)';
    });
}

document.addEventListener('DOMContentLoaded', setupScrollToTop);

// Page Load Animation
window.addEventListener('load', function() {
    document.body.style.opacity = '1';
});

// Initial page opacity
document.body.style.opacity = '0.95';

// Console Message
console.log('%cWelcome to Kesh\'s Portfolio', 'font-size: 20px; color: #667eea; font-weight: bold;');
console.log('%cBroadcast Technician & Media Producer', 'font-size: 14px; color: #764ba2;');
console.log('%cFor inquiries, contact: your.email@example.com', 'font-size: 12px; color: #666;');

// Export functions for external use if needed
window.portfolioApp = {
    showAlert: showAlert,
    removeAlert: removeAlert,
    isValidEmail: isValidEmail,
    updateActiveLink: updateActiveLink
};
