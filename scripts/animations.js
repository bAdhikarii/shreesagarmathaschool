// Animation System

document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initParallax();
    initMagneticButtons();
    initLogoReveal();
});

// Scroll Reveal via Intersection Observer
function initScrollReveal() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Run once
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-up');
    revealElements.forEach(el => observer.observe(el));
}

// Simple Parallax Effect
function initParallax() {
    const parallaxElements = document.querySelectorAll('.parallax-element');
    
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (!prefersReducedMotion && parallaxElements.length > 0) {
        window.addEventListener('scroll', () => {
            requestAnimationFrame(() => {
                const scrolled = window.scrollY;
                parallaxElements.forEach(el => {
                    const speed = el.getAttribute('data-speed') || 0.1;
                    // Calculate relative to element's position to prevent jumping
                    const rect = el.getBoundingClientRect();
                    const elementTop = rect.top + window.scrollY;
                    const relativeScroll = scrolled - elementTop + window.innerHeight;
                    
                    if (relativeScroll > 0) {
                         const yPos = -(relativeScroll * speed);
                         el.style.transform = `translateY(${yPos}px)`;
                    }
                });
            });
        });
    }
}

// Magnetic Button Effect
function initMagneticButtons() {
    const buttons = document.querySelectorAll('.magnetic-btn');
    
    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            // Subtle movement
            btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = `translate(0px, 0px)`;
        });
    });
}
// Logo Cinematic Reveal on Hover
function initLogoReveal() {
    const navLogo = document.querySelector('#nav-logo');
    const logoOverlay = document.querySelector('#logo-overlay');
    const logoImg = document.querySelector('#logo-overlay-img');
    
    if (!navLogo || !logoOverlay || !logoImg) return;
    
    let revealTimeout;
    
    navLogo.addEventListener('mouseenter', () => {
        // 1. Show background immediately
        logoOverlay.classList.remove('opacity-0');
        logoOverlay.classList.add('opacity-100');
        
        // 2. Sequenced delay for the logo zoom
        clearTimeout(revealTimeout);
        revealTimeout = setTimeout(() => {
            logoImg.classList.remove('scale-50', 'opacity-0');
            logoImg.classList.add('scale-100', 'opacity-100');
        }, 50); 
    });
    
    navLogo.addEventListener('mouseleave', () => {
        // 1. Hide logo immediately
        logoImg.classList.remove('scale-100', 'opacity-100');
        logoImg.classList.add('scale-50', 'opacity-0');
        
        // 2. Delay hiding the background for a smooth exit
        clearTimeout(revealTimeout);
        revealTimeout = setTimeout(() => {
            logoOverlay.classList.remove('opacity-100');
            logoOverlay.classList.add('opacity-0');
        }, 150);
    });
}
