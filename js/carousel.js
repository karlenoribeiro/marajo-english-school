// === CARROSSEL (auto-play + setas + dots + swipe)
const carouselContainer = document.querySelector('.banner-carousel');
const track = document.querySelector('.banner-carousel__track');
const slides = Array.from(track.children);
const dots = document.querySelectorAll('.banner-carousel__dots .dot');
const prevBtn = document.querySelector('.banner-carousel__btn--prev');
const nextBtn = document.querySelector('.banner-carousel__btn--next');

let idx = 0;

function updateDots(){
  dots.forEach((dot, i) => {
    dot.classList.toggle('is-active', i === idx);
    dot.setAttribute('aria-label', `Ir para o slide ${i + 1}`);
    dot.setAttribute('aria-selected', String(i === idx));
  });
}

function goTo(i){ 
  idx = (i + slides.length) % slides.length; // Garante que o índice esteja dentro dos limites
  track.style.transform = `translateX(-${idx * 100}%)`; 
  updateDots();
}

function next(){ goTo(idx + 1); }
function prev(){ goTo(idx - 1); }

// Navegação por setas
nextBtn.addEventListener('click', next);
prevBtn.addEventListener('click', prev);

// Navegação por dots
dots.forEach((dot, i) => {
  dot.addEventListener('click', () => goTo(i));
});

// Auto-play (mantido)
let timer = setInterval(next, 5000);
const viewport = document.querySelector('.banner-carousel__viewport');
viewport.addEventListener('mouseenter', ()=> clearInterval(timer));
viewport.addEventListener('mouseleave', ()=> { timer = setInterval(next, 5000); });

// Suporte a Swipe/Touch
let touchStartX = 0;
let touchEndX = 0;
const minSwipeDistance = 50; // Distância mínima para registrar um swipe

viewport.addEventListener('touchstart', (e) => {
  touchStartX = e.touches[0].clientX;
}, { passive: true });

viewport.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].clientX;
  const diff = touchStartX - touchEndX;

  if (Math.abs(diff) >= minSwipeDistance) {
    // Swipe para a esquerda (próximo slide)
    if (diff > 0) next();
    // Swipe para a direita (slide anterior)
    else prev();
  }
});

// Inicialização
updateDots(); // Garantir que o primeiro dot esteja ativo ao carregar