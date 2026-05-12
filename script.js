// Parallax — translate each layer at a different speed on scroll
const parallaxLayers = [
  { el: document.querySelector('.layer-1'), speed: 0.08 },
  { el: document.querySelector('.layer-2'), speed: 0.20 },
  { el: document.querySelector('.layer-3'), speed: 0.38 },
];

let rafPending = false;

function applyParallax() {
  const y = window.scrollY;
  parallaxLayers.forEach(({ el, speed }) => {
    if (el) el.style.transform = `translateY(${y * speed}px)`;
  });
  rafPending = false;
}

window.addEventListener('scroll', () => {
  if (!rafPending) {
    requestAnimationFrame(applyParallax);
    rafPending = true;
  }
}, { passive: true });


// Active nav — highlight the dot for the section currently in view
const sections  = document.querySelectorAll('section[id]');
const navItems  = document.querySelectorAll('.nav-item');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navItems.forEach(item => item.classList.remove('active'));
    const match = document.querySelector(`.nav-item[data-section="${entry.target.id}"]`);
    if (match) match.classList.add('active');
  });
}, { threshold: 0.45 });

sections.forEach(s => sectionObserver.observe(s));


// Smooth scroll for side-nav links
navItems.forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(item.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});
