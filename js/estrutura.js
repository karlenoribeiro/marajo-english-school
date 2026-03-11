/**
 * Carrossel da sessão "Estrutura"
 * Funcionalidades: navegação por dots, autoplay, pause on hover, fallback de imagem
 */
(function () {
  'use strict';

  // ===== ELEMENTOS =====
  const image = document.getElementById('estruturaImage');
  if (!image) return; // Segurança: sai se o elemento não existir

  const dots = document.querySelectorAll('#estrutura .estrutura__dots .dot');
  const viewport = document.querySelector('#estrutura .estrutura__viewport');

  // ===== CONFIGURAÇÃO =====
  const imgs = [
    'assets/imagens/contru1.jpg',
    'assets/imagens/contru2.jpg',
    'assets/imagens/contru3.jpg',
    'assets/imagens/contru4.jpg',
    'assets/imagens/contru5.jpg',
    'assets/imagens/constru6.jpeg'
  ];
  
  const FALLBACK = 'assets/placeholder.webp';
  const AUTOPLAY_INTERVAL = 6000; // 6 segundos

  // ===== ESTADO =====
  let current = 0;
  let timer = null;

  // ===== FUNÇÕES =====

  /**
   * Atualiza o estado visual dos dots
   */
  function updateDots(index) {
    dots.forEach(function (dot, i) {
      const isActive = i === index;
      dot.classList.toggle('is-active', isActive);
      dot.setAttribute('aria-selected', String(isActive));
    });
  }

  /**
   * Navega para um slide específico
   */
  function goTo(index) {
    // Validação de índice
    if (index < 0) index = imgs.length - 1;
    if (index >= imgs.length) index = 0;
    
    current = index;
    
    // Atualiza imagem com transição suave
    image.style.opacity = '0';
    setTimeout(function () {
      image.src = imgs[current];
      image.style.opacity = '1';
    }, 150);
    
    updateDots(current);
  }

  /**
   * Próximo slide (para autoplay)
   */
  function next() {
    goTo((current + 1) % imgs.length);
  }

  /**
   * Inicia/reinicia o autoplay
   */
  function startAutoplay() {
    if (timer) clearInterval(timer);
    timer = setInterval(next, AUTOPLAY_INTERVAL);
  }

  /**
   * Para o autoplay
   */
  function stopAutoplay() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  // ===== EVENTOS =====

  // Clique nos dots
  dots.forEach(function (dot) {
    dot.addEventListener('click', function (e) {
      const idx = Number(e.currentTarget.dataset.index);
      if (!Number.isNaN(idx) && idx >= 0 && idx < imgs.length) {
        goTo(idx);
        stopAutoplay(); // Pausa autoplay ao interagir manualmente
        setTimeout(startAutoplay, AUTOPLAY_INTERVAL); // Retoma após intervalo
      }
    });

    // Acessibilidade: navegação por teclado
    dot.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const idx = Number(e.currentTarget.dataset.index);
        if (!Number.isNaN(idx)) goTo(idx);
      }
    });
  });

  // Pause no hover (desktop)
  if (viewport) {
    viewport.addEventListener('mouseenter', stopAutoplay);
    viewport.addEventListener('mouseleave', startAutoplay);
  }

  // Fallback para imagem quebrada
  image.addEventListener('error', function () {
    if (image.src.indexOf(FALLBACK) === -1) {
      console.warn('Imagem não carregou, usando fallback:', image.src);
      image.src = FALLBACK;
    }
  });

  // Pré-carrega próxima imagem para smoother transition
  function preloadNext() {
    const nextIdx = (current + 1) % imgs.length;
    const img = new Image();
    img.src = imgs[nextIdx];
  }

  // ===== INICIALIZAÇÃO =====
  function init() {
    // Define imagem inicial
    image.src = imgs[0];
    updateDots(0);
    
    // Inicia autoplay
    startAutoplay();
    
    // Pré-carrega segunda imagem
    preloadNext();
    
    console.log('✅ Carrossel "Estrutura" inicializado');
  }

  // Executa quando DOM estiver pronto
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();