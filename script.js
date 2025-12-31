/* main.js
   Handles the background image switch on the Main Menu
*/

// 1. Select the background layer
const bgLayer = document.getElementById('bg-layer');

// 2. Function to change background on Hover
function changeBg(imageSrc) {
    // Set the background image to the friend's photo
    bgLayer.style.backgroundImage = `url('${imageSrc}')`;
    
    // Make it visible and zoom in slightly
    bgLayer.style.opacity = '0.6'; 
    bgLayer.style.transform = 'scale(1.05)';
}

// 3. Function to reset background on Mouse Leave
function resetBg() {
    // Hide the image (fade back to black)
    bgLayer.style.opacity = '0'; 
    bgLayer.style.transform = 'scale(1)';
}