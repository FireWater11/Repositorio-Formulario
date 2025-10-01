const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

const totalSlides = slides.length;
let currentIndex = 0;
let isAnimating = false;

function updateSlides(animate = true) {
  slides.forEach((slide, index) => {
    let position = index - currentIndex;

    if (position > totalSlides / 2) {
      position -= totalSlides;
    } else if (position < -totalSlides / 2) {
      position += totalSlides;
    }

    const spacing = 250;
    const x = position * spacing;

    let rotateY = 0;
    let z = 0;
    let scale = 1;
    let opacity = 1;

    if (position === 0) {
      rotateY = 0;
      z = -230;
      scale = 1.1;
      opacity = 1;
    } else if (Math.abs(position) === 1) {
      rotateY = position > 0 ? -35 : 35;
      z = 100;
      scale = 0.9;
      opacity = 0.9;
    } else if (Math.abs(position) === 2) {
      rotateY = position > 0 ? -45 : 45;
      z = 50;
      scale = 0.8;
      opacity = 0.7;
    } else if (Math.abs(position) === 3) {
      rotateY = position > 0 ? -50 : 50;
      z = 0;
      scale = 0.7;
      opacity = 0.5;
    } else {
      rotateY = position > 0 ? -55 : 55;
      z = -50;
      scale = 0.6;
      opacity = 0;
    }

    const duration = animate ? 0.7 : 0;
    gsap.to(slide, {
      x: x,
      z: z,
      rotateY: rotateY,
      scale: scale,
      opacity: opacity,
      duration: duration,
      ease: 'power3.out'
    });
  });
}

function nextSlide() {
  if (isAnimating) return;
  isAnimating = true;

  currentIndex = (currentIndex + 1) % totalSlides;
  updateSlides();

  setTimeout(() => {
    isAnimating = false;
  }, 700);
}

function prevSlide() {
  if (isAnimating) return;
  isAnimating = true;

  currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
  updateSlides();

  setTimeout(() => {
    isAnimating = false;
  }, 700);
}

prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);

slides.forEach((slide, index) => {
  slide.addEventListener('click', () => {
    if (isAnimating) return;
    isAnimating = true;

    currentIndex = index;
    updateSlides();

    setTimeout(() => {
      isAnimating = false;
    }, 700);
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') prevSlide();
  if (e.key === 'ArrowRight') nextSlide();
});

gsap.from('.header', {
  duration: 1,
  y: -50,
  opacity: 0,
  ease: 'power3.out'
});

gsap.from('.controls', {
  duration: 1,
  y: 50,
  opacity: 0,
  ease: 'power3.out',
  delay: 0.3
});

updateSlides(false);

setTimeout(() => {
  gsap.from(slides, {
    duration: 1,
    scale: 0.5,
    opacity: 0,
    stagger: 0.1,
    ease: 'back.out(1.5)',
    onComplete: () => updateSlides()
  });
}, 500);