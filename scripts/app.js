// Core App Logic

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initCounters();
    initAdmissionDate();
});

function initAdmissionDate() {
    const dynamicDateElements = document.querySelectorAll('.dynamic-admission-year');
    const savedDate = localStorage.getItem('admissionDate');
    
    if (savedDate) {
        dynamicDateElements.forEach(el => {
            el.textContent = savedDate;
        });
    }
}

function initNavigation() {
    const navbar = document.getElementById('navbar');
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    if (mobileBtn && mobileMenu) {
        let isMenuOpen = false;
        
        mobileBtn.addEventListener('click', () => {
            isMenuOpen = !isMenuOpen;
            
            if (isMenuOpen) {
                mobileMenu.classList.remove('translate-x-full');
                mobileBtn.innerHTML = '<i class="ri-close-line"></i>';
                document.body.style.overflow = 'hidden'; // Prevent scrolling
            } else {
                mobileMenu.classList.add('translate-x-full');
                mobileBtn.innerHTML = '<i class="ri-menu-line"></i>';
                document.body.style.overflow = '';
            }
        });
        
        // Close menu when clicking a link
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('translate-x-full');
                mobileBtn.innerHTML = '<i class="ri-menu-line"></i>';
                document.body.style.overflow = '';
                isMenuOpen = false;
            });
        });
    }
}

function initCounters() {
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // The lower the slower

    const animateCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(animateCounters, 1);
            } else {
                counter.innerText = target;
            }
        });
    }

    // Only run when in view
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
        observer.observe(counter);
    });
}
