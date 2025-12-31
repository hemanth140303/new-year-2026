/* main.js - COMPLETE CODE */

// --- PART 1: HOVER EFFECT ---
const bgLayer = document.getElementById('bg-layer');

function changeBg(imageSrc) {
    if(bgLayer) {
        bgLayer.style.backgroundImage = `url('${imageSrc}')`;
        bgLayer.style.opacity = '0.6'; 
        bgLayer.style.transform = 'scale(1.05)';
    }
}

function resetBg() {
    if(bgLayer) {
        bgLayer.style.opacity = '0'; 
        bgLayer.style.transform = 'scale(1)';
    }
}

// --- PART 2: STARFIELD ANIMATION ---
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');

let width = window.innerWidth;
let height = window.innerHeight;
canvas.width = width;
canvas.height = height;

// Resize handling
window.addEventListener('resize', () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    initStars();
});

const stars = [];
const numStars = 100;

class Star {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2;
        this.speedY = Math.random() * 0.5 + 0.1;
        this.opacity = Math.random();
    }

    update() {
        this.y -= this.speedY;
        if (this.y < 0) {
            this.y = height;
            this.x = Math.random() * width;
        }
    }

    draw() {
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initStars() {
    stars.length = 0;
    for (let i = 0; i < numStars; i++) {
        stars.push(new Star());
    }
}

function animate() {
    ctx.clearRect(0, 0, width, height);
    stars.forEach(star => {
        star.update();
        star.draw();
    });
    requestAnimationFrame(animate);
}

// Start Animation
initStars();
animate();