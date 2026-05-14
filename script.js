// navbar toggle for mobile
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('nav ul');

if(menuBtn) {
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// typing text effect
const textElement = document.querySelector('.typing-text');
const words = ["Web Developer", "College Student", "Problem Solver"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    if(!textElement) return;

    const currentWord = words[wordIndex];
    const displayText = isDeleting 
        ? currentWord.substring(0, charIndex - 1) 
        : currentWord.substring(0, charIndex + 1);

    textElement.textContent = displayText;
    charIndex = isDeleting ? charIndex - 1 : charIndex + 1;

    let typeSpeed = isDeleting ? 100 : 200;

    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 1500; // wait at end
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500;
    }

    setTimeout(typeEffect, typeSpeed);
}

// start the typing after load
window.onload = () => {
    typeEffect();
    
    // nice message in console
    console.log("Portfolio loaded correctly!");

    // theme toggle logic
    const themeBtn = document.getElementById('theme-toggle');
    const body = document.body;
    const icon = themeBtn.querySelector('i');

    // check saved theme
    if(localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-theme');
        icon.classList.replace('fa-moon', 'fa-sun');
    }

    themeBtn.addEventListener('click', () => {
        body.classList.toggle('dark-theme');
        
        if(body.classList.contains('dark-theme')) {
            localStorage.setItem('theme', 'dark');
            icon.classList.replace('fa-moon', 'fa-sun');
        } else {
            localStorage.setItem('theme', 'light');
            icon.classList.replace('fa-sun', 'fa-moon');
        }
    });
};

// dynamic year for footer
const yearSpan = document.getElementById('year');
if(yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

// smooth scroll reveal (basic version)
window.addEventListener('scroll', () => {
    const reveals = document.querySelectorAll('.edu-card, .project-card, .about-content');
    
    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const revealTop = reveals[i].getBoundingClientRect().top;
        const revealPoint = 150;
        
        if (revealTop < windowHeight - revealPoint) {
            reveals[i].style.opacity = "1";
            // Check if it's currently being translated by parallax
            if (!reveals[i].classList.contains('parallax-active')) {
                reveals[i].style.transform = "translateY(0)";
            }
        }
    }
});

// basic parallax effect on scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    // Parallax background in hero
    const heroBg = document.querySelector('.parallax-bg');
    if(heroBg) {
        heroBg.style.transform = `translateY(${scrolled * 0.3}px)`;
    }

    // Parallax items
    const parallaxItems = document.querySelectorAll('.parallax-item');
    parallaxItems.forEach(item => {
        const speed = item.getAttribute('data-speed') || 0.1;
        const yPos = -(scrolled * speed);
        item.classList.add('parallax-active');
        item.style.transform = `translateY(${yPos}px)`;
    });
});

// contact form alert
const contactForm = document.querySelector('.contact-form');
if(contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert("Thanks for your message! I will get back to you soon.");
        contactForm.reset();
    });
}
