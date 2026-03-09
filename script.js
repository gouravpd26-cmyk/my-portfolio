const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

// Toggle mobile menu
burger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
const links = document.querySelectorAll('.nav-links li a');
links.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});