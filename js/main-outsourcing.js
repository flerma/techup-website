// Main JavaScript functionality for Outsourcing Page
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initScrollEffects();
    initContactFormOutsourcing();
    initFloatingCTA();
    initCountdown();
    initPriceCalculator();
    initProfessionalSelection();
});

// Navigation functionality
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }

    // Smooth scroll for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#')) {
                scrollToSection(targetId.substring(1));
            }
            
            // Close mobile menu if open
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navbar.contains(e.target)) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });
}

// Scroll to section function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80; // Account for fixed navbar
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Scroll effects
function initScrollEffects() {
    // Add scroll reveal to elements
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    // Observe elements for scroll reveal
    const elementsToReveal = document.querySelectorAll('.advantage-card, .professional-card, .testimonial-card, .process-step');
    elementsToReveal.forEach(el => observer.observe(el));
}

// Countdown for urgency
function initCountdown() {
    const counterElement = document.querySelector('.counter-number');
    if (counterElement && counterElement.textContent === '12') {
        // Simulate decreasing counter
        let count = 12;
        setInterval(() => {
            if (count > 3) {
                count--;
                counterElement.textContent = count;
            }
        }, 15000); // Decrease every 15 seconds
    }
}

// Price Calculator
function initPriceCalculator() {
    const salaryInputs = document.querySelectorAll('.salary-input');
    
    salaryInputs.forEach(input => {
        input.addEventListener('change', function() {
            const baseSalary = parseFloat(this.value);
            const savings = baseSalary * 0.3; // 30% savings
            const finalPrice = baseSalary - savings;
            
            // Update display
            const priceElement = this.closest('.professional-card').querySelector('.our-price');
            const economyElement = this.closest('.professional-card').querySelector('.economy');
            
            if (priceElement && economyElement) {
                priceElement.textContent = `Nosso: R$ ${finalPrice.toLocaleString()}/mês`;
                economyElement.textContent = `Economia: R$ ${savings.toLocaleString()}/mês`;
            }
        });
    });
}

// Professional Selection
function initProfessionalSelection() {
    // Add click handlers to professional cards
    const professionalCards = document.querySelectorAll('.professional-card');
    
    professionalCards.forEach(card => {
        const button = card.querySelector('.btn');
        if (button) {
            button.addEventListener('click', function() {
                // Add selection animation
                card.style.transform = 'scale(1.02)';
                setTimeout(() => {
                    card.style.transform = '';
                }, 200);
                
                // Track selection
                const professionalType = this.getAttribute('onclick').match(/'([^']+)'/)[1];
                trackEvent('professional_selected', { type: professionalType });
            });
        }
    });
}

// Solicitar Profissional Function
function solicitarProfissional(tipo) {
    // Pre-fill the form with professional type
    const professionalSelect = document.getElementById('professionals');
    if (professionalSelect) {
        professionalSelect.value = tipo;
        
        // Scroll to contact form
        scrollToSection('contato');
        
        // Show notification
        showNotification(`Você selecionou: ${tipo}. Preencha o formulário para receber currículos!`, 'success');
        
        // Track conversion
        trackEvent('professional_intent', { type: tipo });
    }
}

// Contact Form Handling for Outsourcing
function initContactFormOutsourcing() {
    const contactForm = document.getElementById('contact-form-outsourcing');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            // Show loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando Solicitação...';
            submitBtn.disabled = true;
            
            // Simulate form submission
            setTimeout(function() {
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Show success message
                showNotification('Solicitação enviada com sucesso! Entraremos em contato em até 2 horas.', 'success');
                
                // Track conversion
                trackEvent('outsourcing_lead', {
                    company: data.company,
                    professionals: data.professionals,
                    quantity: data.quantity,
                    budget: data.budget,
                    urgency: data.urgency
                });
                
                // Clear form
                contactForm.reset();
                
                // Show next steps
                setTimeout(() => {
                    showNotification('Você receberá currículos por email em até 24 horas. Verifique sua caixa de entrada!', 'info');
                }, 3000);
                
            }, 3000);
        });
    }
}

// Floating CTA
function initFloatingCTA() {
    const floatingCTA = document.getElementById('floating-cta-outsourcing');
    
    if (floatingCTA) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                floatingCTA.classList.add('show');
            } else {
                floatingCTA.classList.remove('show');
            }
        });
    }
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(n => n.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'times-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add styles based on type
    let bgColor, iconColor;
    switch(type) {
        case 'success':
            bgColor = 'var(--success-500)';
            iconColor = 'white';
            break;
        case 'error':
            bgColor = 'var(--error-500)';
            iconColor = 'white';
            break;
        default:
            bgColor = 'var(--accent-500)';
            iconColor = 'white';
    }
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 16px 20px;
        border-radius: 12px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        z-index: 10000;
        max-width: 400px;
        display: flex;
        align-items: center;
        gap: 12px;
        animation: slideInRight 0.3s ease-out;
    `;
    
    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        gap: 12px;
        flex: 1;
    `;
    
    notification.querySelector('.notification-close').style.cssText = `
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 4px;
        border-radius: 4px;
        transition: background-color 0.2s;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Track Events
function trackEvent(eventName, properties = {}) {
    // Google Analytics 4
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, properties);
    }
    
    // Facebook Pixel
    if (typeof fbq !== 'undefined') {
        fbq('track', eventName, properties);
    }
    
    // LinkedIn Insight Tag
    if (typeof liq !== 'undefined') {
        liq('track', eventName, properties);
    }
    
    // Console log for debugging
    console.log('Event tracked:', eventName, properties);
}

// Utility Functions
function calculateSavings(marketPrice, ourPrice) {
    const savings = marketPrice - ourPrice;
    const savingsPercentage = (savings / marketPrice) * 100;
    return {
        savings: savings,
        percentage: Math.round(savingsPercentage)
    };
}

function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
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
    
    .fade-in-up {
        animation: fadeInUp 0.6s ease-out;
    }
    
    .nav-menu.active {
        display: flex;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: white;
        box-shadow: var(--shadow-lg);
        padding: var(--spacing-4);
        gap: var(--spacing-4);
    }
    
    .nav-toggle.active .bar:nth-child(1) {
        transform: rotate(-45deg) translate(-5px, 6px);
    }
    
    .nav-toggle.active .bar:nth-child(2) {
        opacity: 0;
    }
    
    .nav-toggle.active .bar:nth-child(3) {
        transform: rotate(45deg) translate(-5px, -6px);
    }
    
    .floating-cta {
        position: fixed;
        bottom: 20px;
        right: 20px;
        z-index: 999;
        transform: translateY(100px);
        transition: transform 0.3s ease-in-out;
    }
    
    .floating-cta.show {
        transform: translateY(0);
    }
    
    .floating-cta .btn {
        box-shadow: 0 10px 25px rgba(245, 158, 11, 0.3);
        animation: pulse-orange 2s infinite;
    }
    
    @keyframes pulse-orange {
        0% {
            box-shadow: 0 10px 25px rgba(245, 158, 11, 0.3);
        }
        50% {
            box-shadow: 0 10px 35px rgba(245, 158, 11, 0.5);
        }
        100% {
            box-shadow: 0 10px 25px rgba(245, 158, 11, 0.3);
        }
    }
`;

document.head.appendChild(style);

// Export functions for global use
window.scrollToSection = scrollToSection;
window.showNotification = showNotification;
window.solicitarProfissional = solicitarProfissional;