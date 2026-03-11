// js/por-que-escolher.js
(function () {
  const track = document.getElementById('beneficiosTrack');
  const prev  = document.querySelector('.beneficios-nav--prev');
  const next  = document.querySelector('.beneficios-nav--next');

  if (!track || !prev || !next) return;

  // função auxiliar para descobrir o passo ideal (largura do card visível)
  function getStep() {
    // pega o primeiro card visível
    const card = track.querySelector('.beneficios-card');
    if (card) return Math.round(card.getBoundingClientRect().width + 14); // 14px = gap mobile
    // fallback: 80% da largura do container
    return Math.round(track.clientWidth * 0.8);
  }

  function scrollByStep(direction = 1) {
    const step = getStep();
    track.scrollBy({ left: step * direction, behavior: 'smooth' });
  }

  // só habilita setas quando viewport <= 520px (igual ao breakpoint do CSS)
  function toggleArrows() {
    const isMobile = window.matchMedia('(max-width: 520px)').matches;
    prev.style.display = isMobile ? 'inline-flex' : 'none';
    next.style.display = isMobile ? 'inline-flex' : 'none';
  }

  prev.addEventListener('click', () => scrollByStep(-1));
  next.addEventListener('click', () => scrollByStep(1));
  window.addEventListener('resize', toggleArrows);

  // inicializa estado correto
  toggleArrows();
})();
