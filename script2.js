
// ==================================================
// COUNTDOWN TIMER
// ==================================================
function pro07StartCountdown() {
  const countdowns = document.querySelectorAll(".pro-07-countdown");
  countdowns.forEach(cd => {
    const daysEl = cd.querySelector(".pro-07-days");
    const hoursEl = cd.querySelector(".pro-07-hours");
    const minsEl = cd.querySelector(".pro-07-minutes");
    const secsEl = cd.querySelector(".pro-07-seconds");
    const endtime = new Date(cd.dataset.time).getTime();

    function updateTimer() {
      const now = Date.now();
      let distance = endtime - now;
      if (distance <= 0) {
        cd.innerHTML = "<div>EXPIRED</div>";
        return;
      }
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      daysEl.textContent = days;
      hoursEl.textContent = hours;
      minsEl.textContent = minutes;
      secsEl.textContent = seconds;
    }

    updateTimer();
    setInterval(updateTimer, 1000);
  });
}

document.addEventListener("DOMContentLoaded", pro07StartCountdown);



// drop gold earrings rating
  const stars = document.querySelectorAll(".product-1-star");
  const reviewText = document.querySelector(".product-1-review-text");

  stars.forEach((star, index) => {
    // Hover effect
    star.addEventListener("mouseover", () => {
      stars.forEach((s, i) => {
        s.classList.toggle("hover", i <= index);
      });
    });

    star.addEventListener("mouseout", () => {
      stars.forEach((s) => s.classList.remove("hover"));
    });

    // Click to select rating
    star.addEventListener("click", () => {
      stars.forEach((s, i) => {
        s.classList.toggle("active", i <= index);
      });
      reviewText.textContent = `You rated ${index + 1} star(s)`;
    });
  });


// timer 
      function startCountdown() {
    const countdowns = document.querySelectorAll(".countdown-1");

    countdowns.forEach(cd => {
      const endtime = new Date(cd.dataset.endtime).getTime();

      function updateTimer() {
        const now = new Date().getTime();
        const distance = endtime - now;

        if (distance <= 0) {
          cd.innerHTML = "<div>EXPIRED</div>";
          return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        cd.querySelector(".days").textContent = String(days).padStart(2, "0");
        cd.querySelector(".hours").textContent = String(hours).padStart(2, "0");
        cd.querySelector(".minutes").textContent = String(minutes).padStart(2, "0");
        cd.querySelector(".seconds").textContent = String(seconds).padStart(2, "0");
      }

      updateTimer();
      setInterval(updateTimer, 1000);
    });
  }
  startCountdown();


// 3 button color  active 

const buttons = document.querySelectorAll(".color-buttons button");
    const selectedColor = document.getElementById("selected-color");

    buttons.forEach(btn => {
      btn.addEventListener("click", () => {
        buttons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        selectedColor.textContent = btn.dataset.color;
      });
    });



    // +  -
    const quantityInput = document.getElementById("quantity");
    const decreaseBtn = document.getElementById("decrease");
    const increaseBtn = document.getElementById("increase");

    decreaseBtn.addEventListener("click", () => {
      let value = parseInt(quantityInput.value);
      if (value > 1) {
        quantityInput.value = value - 1;
      }
    });

    increaseBtn.addEventListener("click", () => {
      let value = parseInt(quantityInput.value);
      quantityInput.value = value + 1;
    });

    // Button actions
    document.querySelector(".product-1-cart").addEventListener("click", () => {
      alert("✅ Product added to cart!");
    });

    document.querySelector(".product-1-buy").addEventListener("click", () => {
      alert("🛒 Redirecting to Buy Now page...");
    });

    // Wishlist button toggle
    
  const wishlistBtn = document.getElementById("product-12-wishlistBtn");

  wishlistBtn.addEventListener("click", function () {
    this.classList.toggle("active");

    const icon = this.querySelector("i");

    if (this.classList.contains("active")) {
      icon.classList.remove("fa-regular");
      icon.classList.add("fa-solid");
      icon.style.color = "black";   // 👈 force black color
    } else {
      icon.classList.remove("fa-solid");
      icon.classList.add("fa-regular");
      icon.style.color = "";        // 👈 reset default color
    }
  });


// products slider

 var swiper7 = new Swiper(".mySwiper7", {
  slidesPerView: 2,
  spaceBetween: 20,
  slidesPerGroup: 2,
  loop: true,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});