const newsSlider = document.querySelector('.news-slider');
const newsTrack = document.querySelector('#newsTrack');

let isDown = false;
let startX;
let scrollLeft;

newsSlider.addEventListener('mousedown', (e) => {
  isDown = true;
  newsSlider.classList.add('active');
  startX = e.pageX - newsSlider.offsetLeft;
  scrollLeft = newsTrack.scrollLeft;
});

newsSlider.addEventListener('mouseleave', () => {
  isDown = false;
  newsSlider.classList.remove('active');
});

newsSlider.addEventListener('mouseup', () => {
  isDown = false;
  newsSlider.classList.remove('active');
});

newsSlider.addEventListener('mousemove', (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - newsSlider.offsetLeft;
  const walk = (x - startX) * 1.2; // Scroll speed
  newsTrack.scrollLeft = scrollLeft - walk;
});

// ✅ Touch support (for mobile)
newsSlider.addEventListener('touchstart', (e) => {
  isDown = true;
  startX = e.touches[0].pageX - newsSlider.offsetLeft;
  scrollLeft = newsTrack.scrollLeft;
});

newsSlider.addEventListener('touchend', () => {
  isDown = false;
});

newsSlider.addEventListener('touchmove', (e) => {
  if (!isDown) return;
  const x = e.touches[0].pageX - newsSlider.offsetLeft;
  const walk = (x - startX) * 1.2;
  newsTrack.scrollLeft = scrollLeft - walk;
});