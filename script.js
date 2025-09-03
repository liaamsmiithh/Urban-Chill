// Mobile Navigation Toggle
function initMobileNav() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
            
            // Update ARIA state
            const isExpanded = navMenu.classList.contains('active');
            navToggle.setAttribute('aria-expanded', isExpanded);
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });

        // Close mobile menu when pressing escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }
}

// Animated Counters
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                animateCounter(counter, target);
                counterObserver.unobserve(counter);
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50; // 50 steps
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 30);

    // Add animation class to parent for entrance effect
    element.closest('.stat-item').classList.add('animate');
}

// Scroll Reveal Animation
function initScrollReveal() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -20px 0px'
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                scrollObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    elements.forEach(element => {
        scrollObserver.observe(element);
    });
}

// FAQ Accordion
function initFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const isExpanded = question.getAttribute('aria-expanded') === 'true';
            const answer = question.nextElementSibling;

            // Close all other FAQs
            faqQuestions.forEach(otherQuestion => {
                if (otherQuestion !== question) {
                    otherQuestion.setAttribute('aria-expanded', 'false');
                    const otherAnswer = otherQuestion.nextElementSibling;
                    otherAnswer.classList.remove('show');
                }
            });

            // Toggle current FAQ
            question.setAttribute('aria-expanded', !isExpanded);
            if (!isExpanded) {
                answer.classList.add('show');
            } else {
                answer.classList.remove('show');
            }
        });

        // Keyboard navigation
        question.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                question.click();
            }
        });
    });
}

// Energy Calculator
function initEnergyCalculator() {
    const calculateBtn = document.getElementById('calculate-energy');
    const resultsDiv = document.getElementById('energy-results');

    if (calculateBtn) {
        calculateBtn.addEventListener('click', calculateEnergy);
    }
}

function calculateEnergy() {
    const unitCount = parseInt(document.getElementById('unit-count').value) || 1;
    const dailyHours = parseInt(document.getElementById('daily-hours').value) || 8;
    const unitAge = document.getElementById('unit-age').value;

    // Energy consumption estimates (kW per hour per unit)
    const consumptionRates = {
        'new': 0.8,      // Modern inverter units
        'medium': 1.1,   // Standard efficiency
        'old': 1.4,      // Aging units
        'very-old': 1.8  // Inefficient old units
    };

    const hourlyConsumption = consumptionRates[unitAge] || 1.1;
    const dailyKWh = unitCount * dailyHours * hourlyConsumption;
    const monthlyKWh = dailyKWh * 30;
    
    // Singapore electricity rate estimate (S$ per kWh)
    const electricityRate = 0.25;
    const monthlyCost = (monthlyKWh * electricityRate).toFixed(0);

    // Display results
    document.getElementById('monthly-kwh').textContent = Math.round(monthlyKWh);
    document.getElementById('monthly-cost').textContent = monthlyCost;

    // Generate recommendations
    const recommendationsDiv = document.getElementById('recommendations');
    let recommendations = '';

    if (unitAge === 'very-old' || unitAge === 'old') {
        recommendations += '<p><strong>Recommendation:</strong> Consider upgrading to modern inverter units for 30-40% energy savings.</p>';
    }
    
    if (monthlyKWh > 500) {
        recommendations += '<p><strong>High Usage Detected:</strong> Schedule a professional energy audit to identify optimization opportunities.</p>';
    }
    
    if (dailyHours > 16) {
        recommendations += '<p><strong>Optimization Tip:</strong> Consider programmable controls to reduce usage during unoccupied periods.</p>';
    } else {
        recommendations += '<p><strong>Usage Appears Normal:</strong> Regular maintenance will help maintain current efficiency levels.</p>';
    }

    recommendationsDiv.innerHTML = recommendations;

    // Show results with animation
    resultsDiv.style.display = 'block';
    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Contact Form Validation
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
        
        // Real-time validation
        const requiredFields = ['name', 'email', 'service-type', 'message'];
        requiredFields.forEach(fieldName => {
            const field = document.getElementById(fieldName);
            if (field) {
                field.addEventListener('blur', () => validateField(fieldName));
                field.addEventListener('input', () => clearFieldError(fieldName));
            }
        });
    }
}

function validateField(fieldName) {
    const field = document.getElementById(fieldName);
    const errorDiv = document.getElementById(`${fieldName}-error`);
    const value = field.value.trim();

    let isValid = true;
    let errorMessage = '';

    switch (fieldName) {
        case 'name':
            if (!value) {
                errorMessage = 'Name is required';
                isValid = false;
            } else if (value.length < 2) {
                errorMessage = 'Name must be at least 2 characters';
                isValid = false;
            }
            break;

        case 'email':
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!value) {
                errorMessage = 'Email is required';
                isValid = false;
            } else if (!emailPattern.test(value)) {
                errorMessage = 'Please enter a valid email address';
                isValid = false;
            }
            break;

        case 'service-type':
            if (!value) {
                errorMessage = 'Please select a service type';
                isValid = false;
            }
            break;

        case 'message':
            if (!value) {
                errorMessage = 'Message is required';
                isValid = false;
            } else if (value.length < 10) {
                errorMessage = 'Message must be at least 10 characters';
                isValid = false;
            }
            break;
    }

    if (isValid) {
        field.classList.remove('error');
        errorDiv.classList.remove('show');
    } else {
        field.classList.add('error');
        errorDiv.textContent = errorMessage;
        errorDiv.classList.add('show');
    }

    return isValid;
}

function clearFieldError(fieldName) {
    const field = document.getElementById(fieldName);
    const errorDiv = document.getElementById(`${fieldName}-error`);
    
    field.classList.remove('error');
    errorDiv.classList.remove('show');
}

function handleFormSubmit(e) {
    e.preventDefault();

    // Validate all required fields
    const requiredFields = ['name', 'email', 'service-type', 'message'];
    let isFormValid = true;

    requiredFields.forEach(fieldName => {
        if (!validateField(fieldName)) {
            isFormValid = false;
        }
    });

    if (isFormValid) {
        // Prepare mailto link
        const formData = new FormData(e.target);
        const name = formData.get('name');
        const email = formData.get('email');
        const phone = formData.get('phone') || 'Not provided';
        const serviceType = formData.get('service-type');
        const preferredDateTime = formData.get('preferred-datetime') || 'Flexible';
        const message = formData.get('message');

        const subject = encodeURIComponent(`AC Service Request - ${serviceType}`);
        const body = encodeURIComponent(`
Service Request from Urban Chill Website

Name: ${name}
Email: ${email}
Phone: ${phone}
Service Type: ${serviceType}
Preferred Date/Time: ${preferredDateTime}

Message:
${message}

---
Sent via Urban Chill contact form
        `);

        const mailtoLink = `mailto:info@urbanchill.sg?subject=${subject}&body=${body}`;
        window.location.href = mailtoLink;

        // Show success message
        document.getElementById('contact-form').style.display = 'none';
        document.getElementById('form-success').style.display = 'block';
    } else {
        // Focus on first invalid field
        const firstError = document.querySelector('.form-input.error, .form-select.error');
        if (firstError) {
            firstError.focus();
        }
    }
}

// Smooth scrolling for anchor links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initMobileNav();
    initCounters();
    initScrollReveal();
    initFAQ();
    initEnergyCalculator();
    initContactForm();
    initSmoothScroll();

    // Add animate-on-scroll class to elements for scroll reveal
    const revealElements = document.querySelectorAll('.intro-content, .case-study, .highlight-card, .checklist-item');
    revealElements.forEach(element => {
        element.classList.add('animate-on-scroll');
    });
});

// Handle reduced motion preference
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Disable complex animations for users who prefer reduced motion
    document.documentElement.style.setProperty('--transition-slow', '0.1s');
    document.documentElement.style.setProperty('--transition-medium', '0.1s');
}