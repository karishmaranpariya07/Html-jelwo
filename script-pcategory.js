
// AUTO CATEGORY SLIDER (Infinite Loop)
// ==================================================
const categoryTrack = document.getElementById("pcTrack");
const categoryCards = document.querySelectorAll(".pc-card");
let categoryIndex = 0;
const categoryCardWidth = categoryCards[0].offsetWidth + 28; // width + gap

// Clone for smooth loop
categoryCards.forEach(card => {
  const clone = card.cloneNode(true);
  categoryTrack.appendChild(clone);
});

function autoCategorySlide() {
  categoryIndex++;
  categoryTrack.style.transition = "transform 0.6s ease";
  categoryTrack.style.transform = `translateX(-${categoryIndex * categoryCardWidth}px)`;

  if (categoryIndex === categoryCards.length) {
    setTimeout(() => {
      categoryTrack.style.transition = "none";
      categoryTrack.style.transform = "translateX(0)";
      categoryIndex = 0;
    }, 600);
  }
}
setInterval(autoCategorySlide, 2500);
