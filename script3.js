const toggleBtn = document.getElementById("toggleReviewBtn");
const reviewForm = document.getElementById("reviewForm");
const cancelBtn = document.getElementById("cancelReviewBtn");

toggleBtn.addEventListener("click", function () {
  reviewForm.classList.add("active");   // open with animation
  toggleBtn.style.display = "none";     // hide button
});

cancelBtn.addEventListener("click", function () {
  reviewForm.classList.remove("active");   // close with animation
  toggleBtn.style.display = "inline-block"; // show button again
  // optional: reset form fields
  reviewForm.querySelector("form")?.reset();
  
});


const fileInput = document.getElementById("fileUpload");
const uploadBox = document.querySelector(".product-1234-upload-box");

fileInput.addEventListener("change", function () {
  if (fileInput.files.length > 0) {
    uploadBox.querySelector("p").innerText = fileInput.files[0].name;
  } else {
    uploadBox.querySelector("p").innerText = "Picture/Video (optional)";
  }
});

 const mainImages = document.querySelectorAll('.product-1-left-main-slide img');
  const thumbs = document.querySelectorAll('.product-1-left-thumbnails img');
  const prevBtn = document.querySelector('.product-1-left-prev');
  const nextBtn = document.querySelector('.product-1-left-next');
  let currentIndex = 0;

  function showSlide(index) {
    mainImages.forEach(img => img.classList.remove('active'));
    thumbs.forEach(t => t.classList.remove('active'));
    mainImages[index].classList.add('active');
    thumbs[index].classList.add('active');
    currentIndex = index;
  }

  thumbs.forEach((thumb, index) => {
    thumb.addEventListener('click', () => showSlide(index));
  });

  prevBtn.addEventListener('click', () => {
    let prevIndex = (currentIndex - 1 + mainImages.length) % mainImages.length;
    showSlide(prevIndex);
  });

  nextBtn.addEventListener('click', () => {
    let nextIndex = (currentIndex + 1) % mainImages.length;
    showSlide(nextIndex);
  });


  document.addEventListener("DOMContentLoaded", function () {
  let openBtn = document.getElementById("openQuestion");
  let modal = document.getElementById("questionModal");
  let closeBtn = document.getElementById("closeModal");

  // Open modal
  openBtn.onclick = function () {
    modal.style.display = "flex";
  };

  // Close modal
  closeBtn.onclick = function () {
    modal.style.display = "none";
  };

  // Close when clicking outside
  window.onclick = function (event) {
    if (event.target === modal) {
      modal.style.display = "none";
    }
  };
});



//earrings dropdown
 const toggle = document.querySelector(".earrings-1-dropdown-toggle");
    const menu = document.querySelector(".earrings-1-dropdown-menu");
    const options = document.querySelectorAll(".earrings-1-dropdown-menu li");

    // Toggle open/close
    toggle.addEventListener("click", () => {
      menu.style.display = menu.style.display === "block" ? "none" : "block";
    });

    // Select option
    options.forEach(option => {
      option.addEventListener("click", () => {
        // Update text
        toggle.textContent = option.textContent + " ▼";

        // Remove old active
        options.forEach(opt => opt.classList.remove("earrings-1-active"));

        // Add active to clicked
        option.classList.add("earrings-1-active");

        // Close menu
        menu.style.display = "none";
      });
    });

    // Close if click outside
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".earrings-1-custom-dropdown")) {
        menu.style.display = "none";
      }
    });

// earrings color tick
const earrings4Circles = document.querySelectorAll(".earrings-4-color-circle");
const earrings4SelectedCount = document.getElementById("earrings-4-selected-count");
const earrings4ResetBtn = document.getElementById("earrings-4-reset-btn");

function updateEarrings4Count() {
  let count = document.querySelectorAll(".earrings-4-color-circle.earrings-4-selected").length;
  earrings4SelectedCount.textContent = `${count} selected`;
}

earrings4Circles.forEach(circle => {
  circle.addEventListener("click", () => {
    circle.classList.toggle("earrings-4-selected");
    updateEarrings4Count();
  });
});

earrings4ResetBtn.addEventListener("click", () => {
  earrings4Circles.forEach(c => c.classList.remove("earrings-4-selected"));
  updateEarrings4Count();
});

// ==================================================
// REVIEWS SLIDER (Auto + Drag)
// ==================================================

const reviewTrack = document.getElementById("reviewTrack");
const reviewCards = document.querySelectorAll("#reviewTrack .review-card");

let reviewIndex = 0;
let cardWidth = reviewCards[0].offsetWidth;
let isDragging = false, startX, scrollLeft;

// Auto Slide
function autoReviewSlide() {
  reviewIndex++;
  if (reviewIndex > reviewCards.length - 2) { // 2 cards ek saath
    reviewIndex = 0;
  }
  reviewTrack.style.transition = "transform 0.6s ease";
  reviewTrack.style.transform = `translateX(-${reviewIndex * cardWidth}px)`;
}
setInterval(autoReviewSlide, 4000);

// Go to slide
function goToSlide(index) {
  reviewTrack.style.transition = "transform 0.4s ease";
  reviewTrack.style.transform = `translateX(-${index * cardWidth}px)`;
  reviewIndex = index;
}

// Mouse Drag
reviewTrack.addEventListener("mousedown", (e) => {
  isDragging = true;
  startX = e.pageX;
  scrollLeft = reviewIndex * cardWidth;
  reviewTrack.style.transition = "none";
});

reviewTrack.addEventListener("mouseup", (e) => {
  isDragging = false;
  const x = e.pageX - startX;
  if (x < -50 && reviewIndex < reviewCards.length - 2) {
    goToSlide(reviewIndex + 1);
  } else if (x > 50 && reviewIndex > 0) {
    goToSlide(reviewIndex - 1);
  } else {
    goToSlide(reviewIndex);
  }
});

reviewTrack.addEventListener("mousemove", (e) => {
  if (!isDragging) return;
  const x = e.pageX - startX;
  reviewTrack.style.transform = `translateX(${-(scrollLeft - x)}px)`;
});

// Touch (Mobile)
reviewTrack.addEventListener("touchstart", (e) => {
  isDragging = true;
  startX = e.touches[0].pageX;
  scrollLeft = reviewIndex * cardWidth;
  reviewTrack.style.transition = "none";
});

reviewTrack.addEventListener("touchend", (e) => {
  isDragging = false;
  const x = e.changedTouches[0].pageX - startX;
  if (x < -50 && reviewIndex < reviewCards.length - 2) {
    goToSlide(reviewIndex + 1);
  } else if (x > 50 && reviewIndex > 0) {
    goToSlide(reviewIndex - 1);
  } else {
    goToSlide(reviewIndex);
  }
});

reviewTrack.addEventListener("touchmove", (e) => {
  if (!isDragging) return;
  const x = e.touches[0].pageX - startX;
  reviewTrack.style.transform = `translateX(${-(scrollLeft - x)}px)`;
});
