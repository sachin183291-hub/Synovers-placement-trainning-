// SPA Routing Logic
function showView(viewId) {
    // 1. Smoothly scroll to the top of the page first
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // 2. Wait for the scroll animation to almost finish before swapping views
    setTimeout(() => {
        // Hide all views
        document.querySelectorAll('.view-section').forEach(view => {
            view.classList.remove('active');
            // A small delay to allow fade out before setting display to none
            setTimeout(() => {
                if (!view.classList.contains('active')) {
                    view.style.display = 'none';
                }
            }, 400); 
        });

        // Show the selected view
        const activeView = document.getElementById(viewId);
        if (activeView) {
            activeView.style.display = 'block';
            // Small timeout to allow display block to apply before fading in
            setTimeout(() => {
                activeView.classList.add('active');
            }, 50);
        }

        // Update Navigation links based on view
        updateNav(viewId);

        // Re-trigger scroll reveal for new elements
        setTimeout(triggerReveal, 500);
    }, 500); // 500ms delay for smooth scroll
}

function updateNav(viewId) {
    const navContainer = document.getElementById('dynamic-nav');
    if (viewId === 'landing-view') {
        navContainer.innerHTML = `
            <a href="#about" class="nav-link smooth-scroll">About</a>
            <a href="#programs" class="nav-link smooth-scroll">Training Programs</a>
            <a href="#technology" class="nav-link smooth-scroll">Technology</a>
            <a href="#industry-readiness" class="nav-link smooth-scroll">Industry Readiness</a>
            <button class="btn-nav-cta" onclick="document.getElementById('programs').scrollIntoView({behavior: 'smooth', block: 'start'})">EXPLORE PROGRAMS</button>
        `;
    } else if (viewId === 'python-view') {
        navContainer.innerHTML = `
            <span class="back-btn" onclick="showView('landing-view')"><i class="fas fa-arrow-left"></i> Back to Programs</span>
            <a href="#py-week1" class="nav-link smooth-scroll">Week 1</a>
            <a href="#py-week2" class="nav-link smooth-scroll">Week 2</a>
        `;
    } else if (viewId === 'java-view') {
        navContainer.innerHTML = `
            <span class="back-btn" onclick="showView('landing-view')"><i class="fas fa-arrow-left"></i> Back to Programs</span>
            <a href="#jv-week1" class="nav-link smooth-scroll">Week 1</a>
            <a href="#jv-week2" class="nav-link smooth-scroll">Week 2</a>
        `;
    }
    
    // Re-attach smooth scroll listeners to new elements
    attachSmoothScroll();
}

// Scroll Progress Bar
window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
    document.getElementById("scroll-bar").style.width = scrolled + "%";
    
    triggerReveal();
});

// Smooth Scroll attachment
function attachSmoothScroll() {
    document.querySelectorAll('.smooth-scroll').forEach(anchor => {
        anchor.removeEventListener('click', smoothScrollHandler); // Prevent duplicate listeners
        anchor.addEventListener('click', smoothScrollHandler);
    });
}

function smoothScrollHandler(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    if(!targetId || targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
        window.scrollTo({
            top: targetElement.offsetTop - 80, // Adjust for fixed navbar
            behavior: 'smooth'
        });
    }
}

// Scroll Reveal Logic
function triggerReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const windowHeight = window.innerHeight;
    const revealPoint = 100;

    reveals.forEach(reveal => {
        const revealTop = reveal.getBoundingClientRect().top;
        if (revealTop < windowHeight - revealPoint) {
            reveal.classList.add('active');
        }
    });
}

// Initialize on Load
document.addEventListener('DOMContentLoaded', () => {
    showView('landing-view');
});
