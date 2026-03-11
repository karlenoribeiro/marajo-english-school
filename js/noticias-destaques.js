// Arquivo: js/noticias-destaques.js
document.addEventListener('DOMContentLoaded', () => {
  const track = document.getElementById('rotinaTrack');
  if (!track) return;

  let currentIndex = 0;
  const slides = Array.from(track.children);
  const slideCount = slides.length;
  const intervalTime = 5000;

  const updateCarousel = () => {
    const offset = -currentIndex * 100;
    track.style.transform = `translateX(${offset}%)`;
  };

  const nextSlide = () => {
    currentIndex = (currentIndex + 1) % slideCount;
    updateCarousel();
  };

  setInterval(nextSlide, intervalTime);
  updateCarousel();
});
