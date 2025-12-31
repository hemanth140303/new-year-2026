/* script-inversa.js 
   Handles the "Scroll to Reveal" animations for Friend Pages
*/

document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Find all elements that should be hidden initially
    const reveals = document.querySelectorAll(".reveal");

    // 2. Function to check if element is on screen
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 250; // How much of the element must be visible (tweaked for later reveal)

        reveals.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;

            // If element is within view, add 'active' class to show it
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add("active");
            } else {
                // Optional: remove this else block if you want them to STAY visible once scrolled
                reveal.classList.remove("active");
            }
        });
    };

    // 3. Listen for scroll events
    window.addEventListener("scroll", revealOnScroll);
    
    // 4. Trigger once on load (in case user is already scrolled down)
    revealOnScroll();
});