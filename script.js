/**
 * AURA Photography Studio Core Client Logic Engine
 * Architecture: High Performance Optimized Vanilla ES6+
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // Core Infrastructure Instantiations
    initCustomCursor();
    initMobileNavigation();
    initHeaderScrollEffect();
    initHeroSlideshow();
    initGallerySystem();
    initScrollAnimations();
    initImageComparisonSliders();
    initTestimonialCarousel();
    initFaqAccordion();
    initFormValidationEngine();
});

/* ==========================================================================
   1. PREMIUM CUSTOM CURSOR INTERACTION TRAILING
   ========================================================================== */
function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    const dot = document.querySelector('.custom-cursor-dot');
    
    // Deactivate on non-desktop frameworks tracking device features safely
    if (window.innerWidth > 1024) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = `${e.clientX}px`;
            cursor.style.top = `${e.clientY}px`;
            
            dot.style.left = `${e.clientX}px`;
            dot.style.top = `${e.clientY}px`;
        });

        // Add contextual interactive class changes on clickable units
        const interactiveSelectors = 'a, button, input, select, textarea, .filter-btn, .accordion-trigger, .gallery-item';
        document.querySelectorAll(interactiveSelectors).forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.width = '60px';
                cursor.style.height = '60px';
                cursor.style.backgroundColor = 'rgba(214, 175, 55, 0.05)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.width = '40px';
                cursor.style.height = '40px';
                cursor.style.backgroundColor = 'transparent';
            });
        });
    }
}

/* ==========================================================================
   2. MOBILE NAVIGATION MATRIX DRIVER
   ========================================================================== */
function initMobileNavigation() {
    const burger = document.querySelector('.burger-menu');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-link');

    burger.addEventListener('click', () => {
        // Toggle Nav Bar Active Window Matrix
        nav.classList.toggle('nav-active');
        // Burger Visual State Execution
        burger.classList.toggle('toggle');
    });

    // Close menu upon navigation execution
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('nav-active');
            burger.classList.remove('toggle');
        });
    });
}

/* ==========================================================================
   3. HEADER TRANSITION LOGISTICS
   ========================================================================== */
function initHeaderScrollEffect() {
    const header = document.querySelector('.main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

/* ==========================================================================
   4. FULL-SCREEN CINEMATIC HERO SLIDESHOW
   ========================================================================== */
function initHeroSlideshow() {
    const slides = document.querySelectorAll('.hero-slideshow .slide');
    let currentSlideIndex = 0;
    const slideDuration = 6000; // 6 Seconds deep sequence animation cycles

    function nextSlide() {
        slides[currentSlideIndex].classList.remove('active');
        currentSlideIndex = (currentSlideIndex + 1) % slides.length;
        slides[currentSlideIndex].classList.add('active');
    }

    if (slides.length > 0) {
        setInterval(nextSlide, slideDuration);
    }

    // Gentle Mouse Parallax implementation for Hero Content Container
    const heroSection = document.querySelector('#hero');
    const parallaxContent = document.querySelector('.parallax-element');

    if (heroSection && parallaxContent && window.innerWidth > 1024) {
        heroSection.addEventListener('mousemove', (e) => {
            const moveX = (e.clientX - window.innerWidth / 2) * 0.02;
            const moveY = (e.clientY - window.innerHeight / 2) * 0.02;
            parallaxContent.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
        });
    }
}

/* ==========================================================================
   5. FEATURED GALLERY SHOWCASE ENGINE & LIGHTBOX LOGISTICS
   ========================================================================== */
function initGallerySystem() {
    const filters = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');
    const prevBtn = document.querySelector('.lightbox-prev');
    const nextBtn = document.querySelector('.lightbox-next');
    
    let activeItemsArray = [];
    let currentActiveLightboxIndex = 0;

    // A. Filter execution system layout logic
    filters.forEach(filter => {
        filter.addEventListener('click', (e) => {
            filters.forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');

            const selectedCategory = e.target.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                if (selectedCategory === 'all' || itemCategory === selectedCategory) {
                    item.classList.remove('hide-item');
                } else {
                    item.classList.add('hide-item');
                }
            });
            // Update active visible items tracking for correct sequential Lightbox behavior
            updateActiveItemsCache();
        });
    });

    function updateActiveItemsCache() {
        activeItemsArray = Array.from(galleryItems).filter(item => !item.classList.contains('hide-item'));
    }
    updateActiveItemsCache();

    // B. Lightbox Core Operations
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const displayImg = item.querySelector('img');
            currentActiveLightboxIndex = activeItemsArray.indexOf(item);
            
            lightboxImg.src = displayImg.src || displayImg.getAttribute('data-src');
            lightbox.style.display = 'flex';
            setTimeout(() => lightbox.classList.add('active'), 10);
        });
    });

    function navigateLightbox(direction) {
        currentActiveLightboxIndex = (currentActiveLightboxIndex + direction + activeItemsArray.length) % activeItemsArray.length;
        const nextTargetImg = activeItemsArray[currentActiveLightboxIndex].querySelector('img');
        lightboxImg.src = nextTargetImg.src || nextTargetImg.getAttribute('data-src');
    }

    if(prevBtn && nextBtn) {
        prevBtn.addEventListener('click', (e) => { e.stopPropagation(); navigateLightbox(-1); });
        nextBtn.addEventListener('click', (e) => { e.stopPropagation(); navigateLightbox(1); });
    }

    if(lightboxClose) {
        lightboxClose.addEventListener('click', () => {
            lightbox.classList.remove('active');
            setTimeout(() => lightbox.style.display = 'none', 400);
        });
    }

    if(lightbox) {
        lightbox.addEventListener('click', () => {
            lightbox.classList.remove('active');
            setTimeout(() => lightbox.style.display = 'none', 400);
        });
    }
}

/* ==========================================================================
   6. HIGH-PERFORMANCE INTERSECTION OBSERVER ANIMATION ENGINE
   ========================================================================== */
function initScrollAnimations() {
    const revealTargets = document.querySelectorAll('.reveal');
    const counterTargets = document.querySelectorAll('.counter-number');
    
    // A. General Section Entrance Fade Transitions
    const revealObserverOptions = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" };
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, revealObserverOptions);

    revealTargets.forEach(target => revealObserver.observe(target));

    // B. Accelerated Numeric Counter Ticker Logic
    const counterObserverOptions = { threshold: 0.5 };
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounterIncrement(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, counterObserverOptions);

    counterTargets.forEach(counter => counterObserver.observe(counter));

    function animateCounterIncrement(counterElement) {
        const targetValue = parseInt(counterElement.getAttribute('data-target'), 10);
        const processingSpeed = 40;
        const progressionStep = Math.ceil(targetValue / processingSpeed);
        let currentCountValue = 0;

        const countingTimer = setInterval(() => {
            currentCountValue += progressionStep;
            if (currentCountValue >= targetValue) {
                counterElement.textContent = targetValue;
                clearInterval(countingTimer);
            } else {
                counterElement.textContent = currentCountValue;
            }
        }, 30);
    }
}

function initImageComparisonSliders() {
    const sliders = document.querySelectorAll('.comparison-slider-instance');

    sliders.forEach((slider) => {
        const rangeInput = slider.querySelector('.slider-input');
        const beforeWrapper = slider.querySelector('.img-before-wrapper');

        if (!rangeInput || !beforeWrapper) return;

        rangeInput.addEventListener('input', () => {
            const value = rangeInput.value;
            beforeWrapper.style.width = `${value}%`;
        });

        // Set initial width for the before layer
        beforeWrapper.style.width = `${rangeInput.value}%`;
    });
}

function initTestimonialCarousel() {
    const track = document.querySelector('.testimonial-track');
    const slides = document.querySelectorAll('.testimonial-slide');
    let currentIndex = 0;

    if (!track || slides.length === 0) return;

    function updateCarousel() {
        const offset = currentIndex * -100;
        track.style.transform = `translateX(${offset}%)`;
    }

    setInterval(() => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateCarousel();
    }, 6000);
}

function initFaqAccordion() {
    const accordionTriggers = document.querySelectorAll('.accordion-trigger');

    accordionTriggers.forEach((trigger) => {
        const content = trigger.nextElementSibling;

        trigger.addEventListener('click', () => {
            const isOpen = trigger.classList.toggle('active');
            if (content) {
                content.style.maxHeight = isOpen ? `${content.scrollHeight}px` : '0px';
            }
        });
    });
}

function initFormValidationEngine() {
    const form = document.getElementById('portfolio-contact-form');
    const successMessage = document.getElementById('formSuccessAlert');

    if (!form) return;

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = document.getElementById('form-name');
        const email = document.getElementById('form-email');
        const phone = document.getElementById('form-phone');
        const message = document.getElementById('form-message');

        const isValid = [name, email, phone, message].every((element) => {
            if (!element) return false;
            element.classList.remove('input-error');
            return element.value.trim().length > 0;
        });

        if (!isValid) {
            form.querySelectorAll('.err-msg').forEach((msg) => msg.classList.add('visible'));
            return;
        }

        if (successMessage) {
            successMessage.classList.add('visible');
        }

        form.reset();
        setTimeout(() => {
            if (successMessage) {
                successMessage.classList.remove('visible');
            }
        }, 5000);
    });
}