/**
 * Ethereal Union - Wedding Landing Page Interaction Script
 */

document.addEventListener('DOMContentLoaded', () => {
    initCountdown();
    initScrollNavbar();
    initMobileNav();
    initScrollAnimations();
    initGalleryLightbox();
    initRSVPForm();
});

/**
 * 1. Countdown Timer
 */
function initCountdown() {
    const weddingDate = new Date("Sep 18, 2026 16:00:00").getTime();
    
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    
    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = weddingDate - now;
        
        if (distance < 0) {
            clearInterval(timerInterval);
            daysEl.textContent = '00';
            hoursEl.textContent = '00';
            minutesEl.textContent = '00';
            secondsEl.textContent = '00';
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        daysEl.textContent = String(days).padStart(2, '0');
        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');
    }
    
    // Run immediately once, then every second
    updateCountdown();
    const timerInterval = setInterval(updateCountdown, 1000);
}

/**
 * 2. Sticky Navbar scroll behavior
 */
function initScrollNavbar() {
    const nav = document.getElementById('mainNav');
    if (!nav) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
}

/**
 * 3. Mobile Navigation Menu Drawer
 */
function initMobileNav() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const closeBtn = document.getElementById('mobileNavCloseBtn');
    const drawer = document.getElementById('mobileNav');
    const overlay = document.getElementById('mobileNavOverlay');
    const links = document.querySelectorAll('.mobile-nav-link');
    
    if (!menuBtn || !closeBtn || !drawer || !overlay) return;
    
    function openMenu() {
        drawer.classList.add('open');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Stop page scroll
    }
    
    function closeMenu() {
        drawer.classList.remove('open');
        overlay.classList.remove('active');
        document.body.style.overflow = ''; // Resume scroll
    }
    
    menuBtn.addEventListener('click', openMenu);
    closeBtn.addEventListener('click', closeMenu);
    overlay.addEventListener('click', closeMenu);
    
    // Close menu when clicking links
    links.forEach(link => {
        link.addEventListener('click', closeMenu);
    });
}

/**
 * 4. Scroll Animations
 */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    if (animatedElements.length === 0) return;
    
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px', // Trigger slightly before entering viewport
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

/**
 * 5. Photo Gallery Lightbox
 */
function initGalleryLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');
    
    if (galleryItems.length === 0 || !lightbox || !lightboxImg || !lightboxClose) return;
    
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const imgSrc = item.getAttribute('data-src');
            const imgAlt = item.querySelector('img').getAttribute('alt');
            
            lightboxImg.setAttribute('src', imgSrc);
            lightboxImg.setAttribute('alt', imgAlt);
            
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
    
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(() => {
            lightboxImg.setAttribute('src', ''); // Clear source
        }, 300);
    }
    
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Escape key closes lightbox
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
}

/**
 * 6. RSVP Form Submission and Toggles
 */
function initRSVPForm() {
    const form = document.getElementById('rsvpForm');
    if (!form) return;
    
    const attendanceRadios = form.querySelectorAll('input[name="attendance"]');
    const guestsGroup = document.getElementById('guestsCountGroup');
    const mealGroup = document.getElementById('mealPreferenceGroup');
    
    // Toggle fields based on attendance choice
    attendanceRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            if (e.target.value === 'decline') {
                // Smoothly hide guest count and meal options
                guestsGroup.style.display = 'none';
                mealGroup.style.display = 'none';
                // Remove required flags if any
            } else {
                // Show fields
                guestsGroup.style.display = 'flex';
                mealGroup.style.display = 'flex';
            }
        });
    });
    
    // Handle form submit
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        
        // Extract values
        const nameVal = document.getElementById('fullName').value;
        const attending = form.querySelector('input[name="attendance"]:checked').value === 'accept';
        
        // Mock API transmission delay
        setTimeout(() => {
            // Replace form with gorgeous success state card
            const container = form.parentElement;
            
            let successHTML = '';
            if (attending) {
                successHTML = `
                    <div class="rsvp-success-message animate-fade-in-up">
                        <span class="material-symbols-outlined success-icon">favorite</span>
                        <h3 class="success-title">Thank You, ${escapeHtml(nameVal)}!</h3>
                        <p class="success-text">Your response has been joyfully received. We look forward to celebrating our special day with you in Sonoma Valley!</p>
                    </div>
                `;
            } else {
                successHTML = `
                    <div class="rsvp-success-message animate-fade-in-up">
                        <span class="material-symbols-outlined success-icon">sentiment_satisfied</span>
                        <h3 class="success-title">Thank You, ${escapeHtml(nameVal)}!</h3>
                        <p class="success-text">We are sorry you can't make it and will miss you, but we truly appreciate you letting us know. Warmest wishes!</p>
                    </div>
                `;
            }
            
            // Fade out the current form and insert success block
            form.style.opacity = '0';
            form.style.transition = 'opacity 0.5s ease';
            
            setTimeout(() => {
                container.innerHTML = successHTML;
            }, 500);
            
        }, 1200);
    });
}

// Utility to escape HTML and prevent potential injection
function escapeHtml(str) {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
