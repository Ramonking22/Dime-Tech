// Responsive navigation menu toggle with animation
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('nav ul');
if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navMenu.style.transition = 'all 0.3s cubic-bezier(.4,0,.2,1)';
  });
}

// Scroll reveal animation for sections and cards
function revealOnScroll() {
  const reveals = document.querySelectorAll('.card, section, .hero-section');
  for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const elementTop = reveals[i].getBoundingClientRect().top;
    const elementVisible = 100;
    if (elementTop < windowHeight - elementVisible) {
      reveals[i].classList.add('active-reveal');
    } else {
      reveals[i].classList.remove('active-reveal');
    }
  }
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('DOMContentLoaded', revealOnScroll);

// Button hover ripple effect
document.querySelectorAll('.button, .btn').forEach(btn => {
  btn.addEventListener('mouseenter', function(e) {
    let ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.left = e.offsetX + 'px';
    ripple.style.top = e.offsetY + 'px';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});


document.querySelector("#swiper-wrapper-cfc529b5d4054287 > div:nth-child(5) > a > div")