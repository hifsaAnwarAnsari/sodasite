const list = [...document.querySelectorAll('.carousel .list .item')];
const carousel = document.querySelector('.carousel');
const next = document.getElementById('next');
const prev = document.getElementById('prev');
const mockup = document.querySelector('.mockup');
const currentFlavor = document.getElementById('currentFlavor');
const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');

const count = list.length;
let active = 0;
let leftMockup = 0;
const leftEachItem = 100 / (list.length - 1);
let refreshInterval = null;
let isAnimating = false;

function setTheme() {
  const activeItem = list[active];
  const background = activeItem.style.getPropertyValue('--background');
  carousel.style.background = background;
  currentFlavor.textContent = activeItem.dataset.name;
}

function changeCarousel(direction = 'next') {
  if (isAnimating) return;
  isAnimating = true;
  carousel.classList.toggle('right', direction === 'prev');

  const hiddenOld = document.querySelector('.item.hidden');
  if (hiddenOld) hiddenOld.classList.remove('hidden');

  const activeOld = document.querySelector('.item.active');
  activeOld.classList.remove('active');
  activeOld.classList.add('hidden');

  list[active].classList.add('active');
  mockup.style.setProperty('--left', `${leftMockup}%`);
  setTheme();

  clearInterval(refreshInterval);
  refreshInterval = setInterval(goNext, 4200);
  setTimeout(() => { isAnimating = false; }, 760);
}

function goNext() {
  active = active >= count - 1 ? 0 : active + 1;
  leftMockup = active * leftEachItem;
  changeCarousel('next');
}

function goPrev() {
  active = active <= 0 ? count - 1 : active - 1;
  leftMockup = active * leftEachItem;
  changeCarousel('prev');
}

next.addEventListener('click', goNext);
prev.addEventListener('click', goPrev);

menuToggle.addEventListener('click', () => {
  const isOpen = header.classList.toggle('menu-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.site-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    header.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight') goNext();
  if (event.key === 'ArrowLeft') goPrev();
});

setTheme();
refreshInterval = setInterval(goNext, 4200);

const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach((item) => revealObserver.observe(item));

// GSAP motion layer: premium soda feel
if (window.gsap) {
  gsap.registerPlugin(window.ScrollTrigger);

  gsap.from('.site-header', {
    y: -28,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out'
  });

  gsap.from('.hero-copy > *', {
    y: 34,
    opacity: 0,
    duration: 0.9,
    stagger: 0.08,
    ease: 'power3.out',
    delay: 0.15
  });

  gsap.to('.mockup', {
    y: -18,
    rotate: 2,
    duration: 2.4,
    yoyo: true,
    repeat: -1,
    ease: 'sine.inOut'
  });

  gsap.utils.toArray('.gsap-fade').forEach((item) => {
    gsap.from(item, {
      scrollTrigger: { trigger: item, start: 'top 82%' },
      y: 44,
      opacity: 0,
      duration: 0.95,
      ease: 'power3.out'
    });
  });

  gsap.utils.toArray('.gsap-card').forEach((card, index) => {
    gsap.from(card, {
      scrollTrigger: { trigger: card, start: 'top 86%' },
      y: 60,
      opacity: 0,
      rotate: index % 2 ? 2 : -2,
      duration: 0.9,
      ease: 'power3.out'
    });
  });

  gsap.from('.lab-can', {
    scrollTrigger: { trigger: '.soda-lab', start: 'top 68%', end: 'bottom 42%', scrub: 1 },
    y: 90,
    rotate: -12,
    scale: 0.86,
    ease: 'none'
  });

  gsap.to('.fruit-one', {
    scrollTrigger: { trigger: '.soda-lab', start: 'top bottom', end: 'bottom top', scrub: 1 },
    x: 90,
    y: -45,
    rotate: 18,
    ease: 'none'
  });

  gsap.to('.fruit-two', {
    scrollTrigger: { trigger: '.soda-lab', start: 'top bottom', end: 'bottom top', scrub: 1 },
    x: -90,
    y: 38,
    rotate: -18,
    ease: 'none'
  });

  gsap.utils.toArray('.gsap-stack-card').forEach((card, index) => {
    gsap.from(card, {
      scrollTrigger: { trigger: '.signature-showcase', start: 'top 72%' },
      x: 120,
      opacity: 0,
      rotate: 10 - index * 5,
      duration: 1,
      delay: index * 0.08,
      ease: 'back.out(1.4)'
    });
  });

  gsap.utils.toArray('.gsap-product-card').forEach((card, index) => {
    gsap.from(card, {
      scrollTrigger: { trigger: card, start: 'top 84%' },
      y: 74,
      opacity: 0,
      duration: 0.85,
      delay: index * 0.06,
      ease: 'power3.out'
    });

    const visual = card.querySelector('.premium-image img');
    if (visual) {
      gsap.to(visual, {
        scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: 1 },
        y: -34,
        rotate: 4,
        ease: 'none'
      });
    }
  });

  gsap.from('.metric-card strong', {
    scrollTrigger: { trigger: '.experience-panel', start: 'top 75%' },
    textContent: 0,
    duration: 1.2,
    snap: { textContent: 1 },
    stagger: 0.08,
    ease: 'power2.out'
  });
}
