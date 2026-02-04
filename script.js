


// ==================================================
// SCROLL TO TOP BUTTON
// ==================================================
let scrollTopBtn = document.getElementById("scrollTopBtn");

window.onscroll = function () {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    scrollTopBtn.style.display = "block";
  } else {
    scrollTopBtn.style.display = "none";
  }
};

scrollTopBtn.onclick = function () {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
};

// ==================================================
// JEWELRY NEWS AUTO SLIDER
// ==================================================

// ==================================================
// TESTIMONIAL SLIDER (Manual)
// ==================================================
document.addEventListener("DOMContentLoaded", () => {
  const testimonials = document.querySelectorAll(".testimonial-content");
  const nextBtn = document.querySelector(".arrow.right");
  const prevBtn = document.querySelector(".arrow.left");
  let testimonialIndex = 0;

  function showTestimonial(i) {
    testimonials.forEach(slide => slide.classList.remove("active"));
    testimonials[i].classList.add("active");
  }

  // Initial active testimonial
  showTestimonial(testimonialIndex);

  nextBtn.addEventListener("click", () => {
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    showTestimonial(testimonialIndex);
  });

  prevBtn.addEventListener("click", () => {
    testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
    showTestimonial(testimonialIndex);
  });
});

// ==================================================
// COUNTRY SLIDER (Manual Left / Right)
// ==================================================
const track = document.getElementById("countryTrack");
let moveIndex = 0;
const visibleCards = 4; // ek bar me 4 dikhne chahiye
const totalCards = document.querySelectorAll(".country-card").length;

function moveLeft() {
  if (moveIndex > 0) {
    moveIndex--;
    updateSlider();
  }
}

function moveRight() {
  if (moveIndex < totalCards - visibleCards) {
    moveIndex++;
    updateSlider();
  }
}

function updateSlider() {
  const cardWidth = document.querySelector(".country-card").offsetWidth + 20; // 20px margin gap
  track.style.transform = `translateX(-${moveIndex * cardWidth}px)`;
}




  