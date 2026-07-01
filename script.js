AOS.init({ duration: 1200 });

const burgerBtn = document.getElementById('burgerBtn');
const mobileNav = document.getElementById('mobileNav');
const mobileOverlay = document.getElementById('mobileOverlay');
const mLinks = document.querySelectorAll('.m-link');
function toggleMenu() {
    const isActive = mobileNav.classList.contains('active');
    
    if (!isActive) {
        mobileNav.classList.add('active');
        mobileOverlay.style.display = 'block';
        burgerBtn.innerHTML = '<i class="fas fa-times"></i>'; 
    } else {
        mobileNav.classList.remove('active');
        mobileOverlay.style.display = 'none';
        burgerBtn.innerHTML = '<i class="fas fa-bars-staggered"></i>'; 
    }
}

burgerBtn.addEventListener('click', toggleMenu);
mobileOverlay.addEventListener('click', toggleMenu);
mLinks.forEach(link => {
    link.addEventListener('click', toggleMenu);
});
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});
window.addEventListener('load', () => {
    document.querySelector('.reveal-text').style.opacity = '1';
    document.querySelector('.fade-in-p').style.transform = 'translateY(0)';
});