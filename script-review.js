const reviewTrack = document.getElementById("review-1-track");
const reviewCards = document.querySelectorAll("#review-1-track .review-1-card");
let reviewIndex = 0;
let isDragging = false, startX;
let reviewCardWidth = reviewCards[0].offsetWidth + 15;

function updateCardWidth() {
  reviewCardWidth = reviewCards[0].offsetWidth + 15;
}

window.addEventListener('resize', updateCardWidth);
updateCardWidth();

// Auto-slide
function autoReviewSlide() {
  reviewIndex++;
  reviewTrack.style.transition = "transform 0.6s ease-in-out";
  reviewTrack.style.transform = `translateX(-${reviewIndex * reviewCardWidth}px)`;

  if (reviewIndex >= reviewCards.length - 1) {
    setTimeout(() => {
      reviewTrack.style.transition = "none";
      reviewTrack.style.transform = "translateX(0)";
      reviewIndex = 0;
    }, 600);
  }
}
setInterval(autoReviewSlide, 5000);

// Drag support
reviewTrack.addEventListener("mousedown", (e) => {
  isDragging = true;
  startX = e.pageX;
  reviewTrack.style.cursor = "grabbing";
});

reviewTrack.addEventListener("mouseleave", () => {
  isDragging = false;
  reviewTrack.style.cursor = "grab";
});

reviewTrack.addEventListener("mouseup", () => {
  isDragging = false;
  reviewTrack.style.cursor = "grab";
});

reviewTrack.addEventListener("mousemove", (e) => {
  if (!isDragging) return;
  e.preventDefault();
  const x = e.pageX;
  const walk = x - startX;
  reviewTrack.style.transform = `translateX(${walk - reviewIndex * reviewCardWidth}px)`;
});

// Touch support
reviewTrack.addEventListener("touchstart", (e) => {
  isDragging = true;
  startX = e.touches[0].pageX;
});

reviewTrack.addEventListener("touchend", () => {
  isDragging = false;
});

reviewTrack.addEventListener("touchmove", (e) => {
  if (!isDragging) return;
  const x = e.touches[0].pageX;
  const walk = x - startX;
  reviewTrack.style.transform = `translateX(${walk - reviewIndex * reviewCardWidth}px)`;
});