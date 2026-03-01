/**
 * Threadx - Professional Immersive UI (3dX Edition)
 * Removed cursor effects. Implemented scroll-based 3D depth and luxury reveal animations.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll-Driven 3D & Parallax Logic
    const progress = document.createElement('div');
    progress.className = 'scroll-progress';
    document.body.appendChild(progress);

    const nav = document.querySelector('nav');
    const heroTypography = document.querySelector('.hero-typography-container');

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;

        // Progress bar
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progressWidth = (scrolled / height) * 100;
        progress.style.width = progressWidth + "%";

        // Luxury Nav Transition
        if (scrolled > 50) {
            nav.style.background = "rgba(255, 255, 255, 0.95)";
            nav.style.height = "80px";
            nav.style.boxShadow = "var(--shadow-xl)";
        } else {
            nav.style.background = "white";
            nav.style.height = "var(--nav-height)";
            nav.style.boxShadow = "none";
        }

        // 3dX - Immersive Typography Depth
        if (heroTypography) {
            const rotationY = scrolled * 0.04;
            const rotationX = scrolled * -0.01;
            const translateZ = scrolled * 0.15;
            const opacity = 1 - (scrolled / 500);

            heroTypography.style.transform = `rotateY(${rotationY}deg) rotateX(${rotationX}deg) translateZ(${translateZ}px)`;
            heroTypography.style.opacity = Math.max(opacity, 0);
        }
    });

    // 2. Powerful Reveal Intersection Observer
    // Handles .reveal, .reveal-mask, and standard animations
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -100px 0px"
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal, .reveal-mask').forEach(el => revealObserver.observe(el));

    // 3. Smooth Branding interaction
    // Logo "Powerful" feel when page loads
    const logo = document.querySelector('.logo');
    if (logo) {
        setTimeout(() => {
            logo.style.letterSpacing = "0px";
            logo.style.opacity = "1";
        }, 300);
    }
});
