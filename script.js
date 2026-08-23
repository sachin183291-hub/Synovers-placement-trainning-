document.addEventListener('DOMContentLoaded', () => {
    
    // Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0
    };

    const revealElements = document.querySelectorAll('.reveal');
    const revealCards = document.querySelectorAll('.reveal-card');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        observer.observe(el);
    });

    revealCards.forEach((el, index) => {
        // Add a slight stagger effect to cards if multiple appear at once
        el.style.transitionDelay = `${(index % 3) * 0.1}s`;
        observer.observe(el);
    });

    // Handle Parallax Effect for Background Glows
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const glow1 = document.querySelector('.glow-1');
        const glow2 = document.querySelector('.glow-2');
        
        if (glow1) {
            glow1.style.transform = `translateY(${scrollY * 0.2}px)`;
        }
        if (glow2) {
            glow2.style.transform = `translateY(-${scrollY * 0.1}px)`;
        }
    });
});
