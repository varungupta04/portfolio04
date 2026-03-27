// Enhanced Animation & Interaction System
document.addEventListener('DOMContentLoaded', function () {
    // Device detection
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Initialize page transition overlay
    initPageTransitions();

    // Mobile hamburger menu functionality
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function () {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        const links = document.querySelectorAll('.nav-link');
        links.forEach(link => {
            link.addEventListener('click', function (e) {
                if (!isSamePageNavigation(link)) {
                    e.preventDefault();
                    const href = this.getAttribute('href');
                    fadeOutAndNavigate(href);
                } else {
                    hamburger.classList.remove('active');
                    navLinks.classList.remove('active');
                }
            });
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', function (event) {
            if (!hamburger.contains(event.target) && !navLinks.contains(event.target)) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    }

    // Set active navigation link based on current page
    setActiveNavLink();

    // Enhanced animations system
    initEnhancedAnimations();

    // Custom cursor (desktop only)
    if (!isTouchDevice && !prefersReducedMotion) {
        initCustomCursor();
    }

    // Enhanced hover effects
    initEnhancedHoverEffects();

    // Parallax effects (desktop only, reduced motion aware)
    if (!isTouchDevice && !prefersReducedMotion) {
        initParallaxEffects();
    }

    // Add ripple effect to buttons
    initRippleEffects();

    // Add loading complete class to body
    setTimeout(() => {
        document.body.classList.add('loaded');

        // Trigger hero animations
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.classList.add('loaded');
        }
    }, 100);

    // Scroll indicator hide functionality
    initScrollIndicator();

    // Contact page functionality
    initContactPage();

    // Work page animations
    initWorkPage();
});

// Contact page functionality
function initContactPage() {
    const emailLink = document.getElementById('emailLink');
    const toast = document.getElementById('toast');
    const currentTimeElement = document.getElementById('currentTime');

    // Initialize time display
    if (currentTimeElement) {
        updateTime();
        setInterval(updateTime, 1000);
    }

    if (!emailLink || !toast) return;

    emailLink.addEventListener('click', async (e) => {
        e.preventDefault();

        const email = 'varunguptaa004@gmail.com';

        try {
            // Copy to clipboard
            await navigator.clipboard.writeText(email);

            // Show toast
            showToast();

            // Also open mailto after a short delay
            setTimeout(() => {
                window.location.href = 'mailto:varunguptaa004@gmail.com';
            }, 500);

        } catch (err) {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = email;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);

            showToast();

            setTimeout(() => {
                window.location.href = 'mailto:varunguptaa004@gmail.com';
            }, 500);
        }
    });

    function showToast() {
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
}

// Update current time in Bangalore
function updateTime() {
    const currentTimeElement = document.getElementById('currentTime');
    if (!currentTimeElement) return;

    const now = new Date();
    const bangaloreTime = new Date(
        now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })
    );

    const hours = bangaloreTime.getHours().toString().padStart(2, '0');
    const minutes = bangaloreTime.getMinutes().toString().padStart(2, '0');
    const seconds = bangaloreTime.getSeconds().toString().padStart(2, '0');

    currentTimeElement.textContent = `${hours}:${minutes}:${seconds}`;
}

// Custom Cursor
function initCustomCursor() {
    console.log("cursor init");

    // Disable on touch devices
    if ('ontouchstart' in window) {
        console.log("touch device detected, cursor disabled");
        return;
    }

    // Remove any existing cursor elements first
    const existingDot = document.querySelector('.cursor-dot');
    const existingOutline = document.querySelector('.cursor-outline');
    if (existingDot) existingDot.remove();
    if (existingOutline) existingOutline.remove();

    // Create cursor elements
    const cursorDot = document.createElement('div');
    const cursorRing = document.createElement('div');
    cursorDot.id = 'cursor-dot';
    cursorRing.id = 'cursor-ring';
    document.body.appendChild(cursorDot);
    document.body.appendChild(cursorRing);

    // Inject CSS via style tag
    const cursorStyle = document.createElement('style');
    cursorStyle.textContent = `
        * { cursor: none !important; }  
        #cursor-dot {
            width: 6px;
            height: 6px;
            background: #ff4500;
            border-radius: 50%;
            position: fixed;
            pointer-events: none;
            z-index: 99999;
            transform: translate(-50%, -50%);
            transition: width 0.2s, height 0.2s, opacity 0.2s;
        }  
        #cursor-ring {
            width: 32px;
            height: 32px;
            border: 1.5px solid #ff4500;
            border-radius: 50%;
            position: fixed;
            pointer-events: none;
            z-index: 99998;
            transform: translate(-50%, -50%);
            transition: width 0.3s, height 0.3s, 
                border-color 0.3s, opacity 0.3s;
            opacity: 0.6;
        }

        #cursor-dot.hovering {
            width: 0px;
            height: 0px;
            opacity: 0;
        }

        #cursor-ring.hovering {
            width: 48px;
            height: 48px;
            opacity: 0.3;
            background: rgba(255,69,0,0.1);
        }
    `;
    document.head.appendChild(cursorStyle);

    // Track real mouse position (dot follows instantly)
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Dot follows instantly — set directly
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';
    });

    // Ring follows with very slight lerp (0.15 factor = almost instant)
    function animateRing() {
        ringX += (mouseX - ringX) * 0.15;
        ringY += (mouseY - ringY) * 0.15;

        cursorRing.style.left = ringX + 'px';
        cursorRing.style.top = ringY + 'px';

        requestAnimationFrame(animateRing);
    }
    animateRing();

    // Hover state on interactive elements
    const interactives = document.querySelectorAll(
        'a, button, [data-hover]'
    );
    interactives.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorDot.classList.add('hovering');
            cursorRing.classList.add('hovering');
        });
        el.addEventListener('mouseleave', () => {
            cursorDot.classList.remove('hovering');
            cursorRing.classList.remove('hovering');
        });
    });

    // Hide on mobile/touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
        cursorDot.style.display = 'none';
        cursorRing.style.display = 'none';
        document.documentElement.style.cursor = 'auto';
    }

    console.log("cursor fully initialized");
}

// Work Page functionality
function initWorkPage() {
    const projectRows = document.querySelectorAll('.project-row');

    if (projectRows.length === 0) return;

    // Staggered fade-in animation on page load
    setTimeout(() => {
        projectRows.forEach((row, index) => {
            setTimeout(() => {
                row.classList.add('loaded');
            }, index * 100);
        });
    }, 300);

    // Mobile touch fallback - tap to expand/collapse
    if ('ontouchstart' in window) {
        projectRows.forEach(row => {
            row.addEventListener('touchstart', (e) => {
                // Prevent link clicks from expanding
                if (e.target.tagName === 'A' || e.target.closest('a')) {
                    return;
                }

                const isTouchOpen = row.classList.contains('touch-open');

                // Close all other rows
                projectRows.forEach(otherRow => {
                    if (otherRow !== row) {
                        otherRow.classList.remove('touch-open');
                    }
                });

                // Toggle current row
                if (isTouchOpen) {
                    row.classList.remove('touch-open');
                } else {
                    row.classList.add('touch-open');
                }
            });
        });
    }
}

// Scroll indicator functionality
function initScrollIndicator() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (!scrollIndicator) return;

    const heroSection = document.querySelector('.hero');
    if (!heroSection) return;

    function updateScrollIndicator() {
        const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
        const scrollPosition = window.pageYOffset;

        if (scrollPosition > heroBottom - 100) {
            scrollIndicator.classList.add('hidden');
        } else {
            scrollIndicator.classList.remove('hidden');
        }
    }

    window.addEventListener('scroll', updateScrollIndicator);
    updateScrollIndicator(); // Check initial state
}

// Page transition system
function initPageTransitions() {
    // Create overlay if it doesn't exist
    if (!document.querySelector('.page-transition-overlay')) {
        const overlay = document.createElement('div');
        overlay.className = 'page-transition-overlay';
        document.body.appendChild(overlay);
    }

    // Fade in on page load
    setTimeout(() => {
        document.body.classList.add('page-loaded');
    }, 50);
}

function fadeOutAndNavigate(href) {
    const overlay = document.querySelector('.page-transition-overlay');
    if (overlay) {
        overlay.classList.add('fade-out');
        setTimeout(() => {
            window.location.href = href;
        }, 300);
    } else {
        window.location.href = href;
    }
}

function isSamePageNavigation(link) {
    const href = link.getAttribute('href');
    return href.startsWith('#') || href === window.location.pathname.split('/').pop();
}

// Enhanced animations with stagger
function initEnhancedAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const delay = element.dataset.delay || 0;
                const staggerDelay = calculateStaggerDelay(element, index);

                setTimeout(() => {
                    element.classList.add('visible');
                    element.classList.add('fade-up');
                }, delay + staggerDelay);

                observer.unobserve(element);
            }
        });
    }, observerOptions);

    // Observe all fade-in elements
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach((element, index) => {
        element.dataset.index = index;
        observer.observe(element);
    });
}

function calculateStaggerDelay(element, index) {
    const parent = element.closest('.work-grid, .skills-grid, .about-content, .contact-content');
    if (parent) {
        const siblings = Array.from(parent.querySelectorAll('.fade-in'));
        const siblingIndex = siblings.indexOf(element);
        return siblingIndex * 100;
    }
    return index * 50;
}

// Enhanced hover effects
function initEnhancedHoverEffects() {
    // Work cards enhanced hover
    const workCards = document.querySelectorAll('.work-card');
    workCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-12px) scale(1.02)';
            this.style.boxShadow = '0 25px 50px rgba(255, 77, 0, 0.15)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '';
        });
    });

    // Navigation links animated underline
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function () {
            this.style.background = 'linear-gradient(90deg, #FF4D00 0%, #FF4D00 100%)';
            this.style.backgroundSize = '0% 2px';
            this.style.backgroundRepeat = 'no-repeat';
            this.style.backgroundPosition = 'left bottom';

            setTimeout(() => {
                this.style.backgroundSize = '100% 2px';
            }, 10);
        });

        link.addEventListener('mouseleave', function () {
            if (!this.classList.contains('active')) {
                this.style.backgroundSize = '0% 2px';
            }
        });
    });

    // CTA buttons sliding background
    const ctaButtons = document.querySelectorAll('.contact-btn');
    ctaButtons.forEach(button => {
        button.addEventListener('mouseenter', function () {
            const bg = this.querySelector('.btn-bg') || createButtonBackground(this);
            bg.style.transform = 'translateX(0)';
        });

        button.addEventListener('mouseleave', function () {
            const bg = this.querySelector('.btn-bg');
            if (bg) {
                bg.style.transform = 'translateX(-100%)';
            }
        });
    });

    // Social links rotate and scale
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function () {
            this.style.transform = 'rotate(5deg) scale(1.1)';
        });

        link.addEventListener('mouseleave', function () {
            this.style.transform = 'rotate(0) scale(1)';
        });
    });
}

function createButtonBackground(button) {
    const bg = document.createElement('span');
    bg.className = 'btn-bg';
    button.appendChild(bg);
    return bg;
}

// Parallax effects
function initParallaxEffects() {
    const heroSection = document.querySelector('.hero');
    if (!heroSection) return;

    let ticking = false;

    function updateParallax() {
        const scrolled = window.pageYOffset;
        const heroContent = document.querySelector('.hero-content');
        const scrollIndicator = document.querySelector('.scroll-indicator');
        const sectionTitles = document.querySelectorAll('.section-title');

        if (heroContent) {
            const parallaxSpeed = 0.4;
            heroContent.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
            heroContent.style.opacity = 1 - (scrolled * 0.0008);
        }

        if (scrollIndicator) {
            scrollIndicator.style.opacity = 1 - (scrolled * 0.002);
            scrollIndicator.style.transform = `translateY(${-scrolled * 0.3}px)`;
        }

        // Section titles slide-in effect
        sectionTitles.forEach(title => {
            const rect = title.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

            if (isVisible && !title.classList.contains('slid-in')) {
                title.classList.add('slid-in');
                title.style.transform = 'translateX(0)';
                title.style.opacity = '1';
            }
        });

        ticking = false;
    }

    function requestTick() {
        if (!ticking) {
            window.requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }

    window.addEventListener('scroll', requestTick);

    // Initialize section titles
    const sectionTitles = document.querySelectorAll('.section-title');
    sectionTitles.forEach(title => {
        title.style.transform = 'translateX(-30px)';
        title.style.opacity = '0';
        title.style.transition = 'transform 0.8s ease, opacity 0.8s ease';
    });
}

// Ripple effects
function initRippleEffects() {
    const buttons = document.querySelectorAll('.contact-btn, .work-link');
    buttons.forEach(button => {
        button.addEventListener('click', function (e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');

            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Navigation active state
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');

        if (href === currentPage ||
            (currentPage === '' && href === 'index.html') ||
            (currentPage === '/' && href === 'index.html')) {
            link.classList.add('active');
            // Set active state background
            link.style.backgroundSize = '100% 2px';
        }
    });
}

// Add CSS for enhanced animations
const enhancedStyles = document.createElement('style');
enhancedStyles.textContent = `
/* Page Transitions */
.page-transition-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: #0A0A0A;
    z-index: 9999;
    pointer-events: none;
    transform: translateX(-100%);
    transition: transform 0.4s ease;
}

.page-transition-overlay.fade-out {
    transform: translateX(0);
}

body:not(.page-loaded) {
    opacity: 0;
}

body.page-loaded {
    opacity: 1;
    transition: opacity 0.5s ease;
}

/* Enhanced Fade Animations */
.fade-in {
    opacity: 0;
    transform: translateY(40px);
    transition: opacity 0.8s ease, transform 0.8s ease;
}

.fade-in.visible {
    opacity: 1;
    transform: translateY(0);
}

.fade-up {
    transform: translateY(40px);
}

.fade-in.visible.fade-up {
    transform: translateY(0);
}

/* Custom Cursor */
.custom-cursor {
    position: fixed;
    width: 20px;
    height: 20px;
    border: 2px solid #FF4D00;
    border-radius: 50%;
    pointer-events: none;
    z-index: 9998;
    transition: transform 0.15s ease, border-color 0.3s ease;
    transform: translate(-50%, -50%);
}

.custom-cursor-dot {
    position: fixed;
    width: 4px;
    height: 4px;
    background: #FF4D00;
    border-radius: 50%;
    pointer-events: none;
    z-index: 9998;
    transform: translate(-50%, -50%);
}

.custom-cursor.hover {
    transform: translate(-50%, -50%) scale(1.5);
    border-color: #ff6633;
}

.custom-cursor-dot.hover {
    transform: translate(-50%, -50%) scale(2);
    background: #ff6633;
}

/* Enhanced Hover Effects */
.work-card {
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.nav-link {
    position: relative;
    background: linear-gradient(90deg, transparent 0%, transparent 100%);
    background-size: 0% 2px;
    background-repeat: no-repeat;
    background-position: left bottom;
    transition: background-size 0.4s ease;
}

.nav-link.active {
    background: linear-gradient(90deg, #FF4D00 0%, #FF4D00 100%);
    background-size: 100% 2px;
}

.btn-bg {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(255, 77, 0, 0.1);
    transform: translateX(-100%);
    transition: transform 0.4s ease;
    z-index: -1;
}

.contact-btn {
    position: relative;
    overflow: hidden;
}

.social-link {
    transition: transform 0.3s ease;
}

/* Section Title Animations */
.section-title {
    transform: translateX(-30px);
    opacity: 0;
    transition: transform 0.8s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.8s ease;
}

.section-title.slid-in {
    transform: translateX(0);
    opacity: 1;
}

/* Ripple Effect */
.ripple {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.3);
    transform: scale(0);
    animation: ripple-animation 0.6s ease-out;
    pointer-events: none;
}

@keyframes ripple-animation {
    to {
        transform: scale(4);
        opacity: 0;
    }
}

/* Mobile Optimizations */
@media (max-width: 768px) {
    .custom-cursor,
    .custom-cursor-dot {
        display: none;
    }
    
    .fade-in {
        transform: translateY(20px);
    }
    
    .section-title {
        transform: translateX(-15px);
    }
}

/* Reduced Motion */
@media (prefers-reduced-motion: reduce) {
    .custom-cursor,
    .custom-cursor-dot {
        display: none;
    }
    
    .fade-in,
    .work-card,
    .nav-link,
    .contact-btn,
    .social-link,
    .section-title {
        transition: none !important;
        animation: none !important;
    }
    
    .fade-in.visible {
        opacity: 1;
        transform: none;
    }
}
`;
document.head.appendChild(enhancedStyles);

// Utility functions
const portfolio = {
    debounce: function (func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    isInViewport: function (element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    },

    getScrollPercent: function () {
        const h = document.documentElement,
            b = document.body,
            st = 'scrollTop',
            sh = 'scrollHeight';
        return (h[st] || b[st]) / ((h[sh] || b[sh]) - h.clientHeight) * 100;
    }
};

// Console welcome message
console.log('%c🚀 Enhanced Portfolio Loaded!', 'color: #FF4D00; font-size: 20px; font-weight: bold;');
console.log('%cAdvanced animations & interactions enabled', 'color: #666; font-size: 14px;');
