// ==================================================
// HERO SLIDER (Manual Next / Prev)
// ==================================================
let slides = document.querySelectorAll('.hero-slide');
let heroIndex = 0;

document.querySelector('.hero-next').onclick = function () {
  slides[heroIndex].classList.remove('active');
  heroIndex = (heroIndex + 1) % slides.length;
  slides[heroIndex].classList.add('active');
};

document.querySelector('.hero-prev').onclick = function () {
  slides[heroIndex].classList.remove('active');
  heroIndex = (heroIndex - 1 + slides.length) % slides.length;
  slides[heroIndex].classList.add('active');
};