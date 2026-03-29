// ===================================
// PAVITHRA CULINARY EVENTS
// Premium Framer Motion-Style Animations
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    // Add page transition class
    document.body.classList.add('page-transition');

    // Navigation scroll effect
    const nav = document.querySelector('.nav');
    let lastScrollY = window.scrollY;
    
    const handleScroll = () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
        
        lastScrollY = currentScrollY;
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Smooth scroll for anchor links with easing
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = nav.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
                
                smoothScrollTo(targetPosition, 800);
            }
        });
    });
    
    // Custom smooth scroll with easing
    function smoothScrollTo(targetPosition, duration) {
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        let startTime = null;
        
        function easeOutCubic(t) {
            return 1 - Math.pow(1 - t, 3);
        }
        
        function animation(currentTime) {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const progress = Math.min(timeElapsed / duration, 1);
            const easeProgress = easeOutCubic(progress);
            
            window.scrollTo(0, startPosition + distance * easeProgress);
            
            if (timeElapsed < duration) {
                requestAnimationFrame(animation);
            }
        }
        
        requestAnimationFrame(animation);
    }
    
    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '-50px',
        threshold: 0.15
    };
    
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                animationObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Apply animations to sections
    const animateSections = () => {
        // About section
        const aboutContent = document.querySelector('.about-content');
        if (aboutContent) {
            aboutContent.classList.add('animate');
            animationObserver.observe(aboutContent);
        }
        
        // Offerings grid with stagger
        const offeringsGrid = document.querySelector('.offerings-grid');
        if (offeringsGrid) {
            offeringsGrid.classList.add('stagger-children');
            animationObserver.observe(offeringsGrid);
        }
        
        // Why us grid with stagger
        const whyGrid = document.querySelector('.why-grid');
        if (whyGrid) {
            whyGrid.classList.add('stagger-children');
            animationObserver.observe(whyGrid);
        }
        
        // Experience section
        const experienceContent = document.querySelector('.experience-content');
        if (experienceContent) {
            experienceContent.classList.add('animate');
            animationObserver.observe(experienceContent);
        }
        
        // Testimonials grid with stagger
        const testimonialsGrid = document.querySelector('.testimonials-grid');
        if (testimonialsGrid) {
            testimonialsGrid.classList.add('stagger-children');
            animationObserver.observe(testimonialsGrid);
        }
        
        // Contact section
        const contactContent = document.querySelector('.contact-content');
        if (contactContent) {
            contactContent.classList.add('animate');
            animationObserver.observe(contactContent);
        }
        
        // Section labels
        document.querySelectorAll('.section-label').forEach(label => {
            animationObserver.observe(label);
        });
    };
    
    // Apply hover effects
    const applyHoverEffects = () => {
        // Cards get lift effect
        document.querySelectorAll('.offering-card, .testimonial-card').forEach(card => {
            card.classList.add('hover-lift');
        });
        
        // Stats get scale effect
        document.querySelectorAll('.stat').forEach(stat => {
            stat.classList.add('hover-scale');
        });
        
        // Why items already have CSS hover
    };
    
    // Initialize animations
    animateSections();
    applyHoverEffects();
    
    // Parallax effect for hero (subtle)
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const heroContent = hero.querySelector('.hero-content');
            if (heroContent && scrolled < window.innerHeight) {
                heroContent.style.transform = `translateY(${scrolled * 0.15}px)`;
                heroContent.style.opacity = 1 - (scrolled * 0.001);
            }
        }, { passive: true });
    }
    
    // Magnetic effect for buttons (subtle)
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            btn.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0)';
        });
    });
    
    // Smooth reveal for stats numbers
    const animateValue = (element, start, end, duration) => {
        let startTime = null;
        const suffix = element.textContent.includes('+') ? '+' : '';
        
        function animation(currentTime) {
            if (startTime === null) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + (end - start) * easeProgress);
            
            element.textContent = current + suffix;
            
            if (progress < 1) {
                requestAnimationFrame(animation);
            }
        }
        
        requestAnimationFrame(animation);
    };
    
    // Observe stats for counter animation
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumber = entry.target.querySelector('.stat-number');
                if (statNumber) {
                    const value = parseInt(statNumber.textContent);
                    animateValue(statNumber, 0, value, 1500);
                }
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    document.querySelectorAll('.stat').forEach(stat => {
        statsObserver.observe(stat);
    });
});
