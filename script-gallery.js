/* script-gallery.js */

// 1. Initialize GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// 2. Animate Header Text on Load
gsap.from(".anim-title", {
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    delay: 0.2
});

gsap.from(".anim-text", {
    y: 20,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    delay: 0.4
});

// 3. Loop through each Gallery Item for Scroll Animations
const items = document.querySelectorAll('.gallery-item');

items.forEach(item => {
    const imgWrapper = item.querySelector('.image-wrapper');
    const img = item.querySelector('img');

    // A. Card Fade In & Slide Up
    gsap.to(item, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
            trigger: item,
            start: "top 85%", // Starts animation when top of card hits 85% of viewport
        }
    });

    // B. Parallax Effect (Image moves inside the wrapper)
    gsap.fromTo(img, 
        { y: -30, scale: 1.1 }, // Start position (slightly zoomed and moved up)
        { 
            y: 30, // End position (moves down)
            scale: 1.1,
            ease: "none",
            scrollTrigger: {
                trigger: imgWrapper,
                start: "top bottom", // Start when wrapper hits bottom of screen
                end: "bottom top",   // End when wrapper leaves top of screen
                scrub: true          // Links animation to scroll speed (smooth scrubbing)
            }
        }
    );
});


// --- LIGHTBOX LOGIC (Same as before) ---
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const closeBtn = document.querySelector('.close-btn');

function openLightbox(element) {
    lightboxImg.src = element.src;
    lightboxCaption.innerText = element.alt;
    lightbox.classList.add('active');
}

function closeLightbox() {
    lightbox.classList.remove('active');
}

closeBtn.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
}); 