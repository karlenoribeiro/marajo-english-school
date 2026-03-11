// Mini carrossel da sessão "Estrutura"
<<<<<<< HEAD
(function () {
  // Elementos principais
  const image = document.getElementById('estruturaImage');
  if (!image) return;

  const dots = document.querySelectorAll('#estrutura .estrutura__dots .dot');

  // Lista de imagens (confira os nomes/paths em assets/)
  const imgs = [
    'assets/imagens/contru1.jpg',
    'assets/imagens/contru2.jpg',
    'assets/imagens/contru3.jpg',
    'assets/imagens/contru4.jpg',
    'assets/imagens/contru5.jpg',
    'assets/imagens/constru6.jpeg'
  ];

  // Fallback caso alguma imagem quebre
  const FALLBACK = 'assets/placeholder.webp';
  image.addEventListener('error', () => {
    if (image.src.indexOf(FALLBACK) === -1) image.src = FALLBACK;
  });

  let current = 0;

  function updateDots(index) {
    dots.forEach((d, i) => {
      d.classList.toggle('is-active', i === index);
      d.setAttribute('aria-selected', String(i === index));
    });
  }

  function goTo(index) {
    current = index;
    image.src = imgs[current];
    updateDots(current);
=======
(function(){
  // Garante que o elemento 'image' exista antes de tentar usá-lo
  const image = document.getElementById('estruturaImage');
  if (!image) return; 

  // Seletor mais específico para evitar conflitos com outros carrosséis
  const dots = document.querySelectorAll('#estrutura .estrutura__dots .dot'); 

  // Todas as imagens reais da pasta assets (Verifique se esses nomes estão corretos)
  const imgs = [
    'assets/contru1.jpg',
    'assets/contru2.jpg',
    'assets/contru3.jpg',
    'assets/contru4.jpg',
    'assets/contru5.jpg',
    'assets/constru6.jpeg'
  ];

  let current = 0;

  function goTo(index){
    current = index;
    // 1. Atualiza a imagem
    image.src = imgs[current]; 
    
    // 2. Atualiza a classe das bolinhas
    dots.forEach(d => d.classList.remove('is-active'));
    // É seguro assumir que 'dots' é um NodeList, então o índice é válido.
    if (dots[current]) {
        dots[current].classList.add('is-active');
    }
>>>>>>> f78b380bdfb8cf5175e6eb3cf165baf855a5f43d
  }

  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
<<<<<<< HEAD
      const idx = Number(e.currentTarget.dataset.index);
      if (!Number.isNaN(idx)) goTo(idx);
    });
  });

  // Autoplay (6s) + pausa no hover
  let timer;
  const startAutoplay = () => {
    clearInterval(timer);
    timer = setInterval(() => {
      const next = (current + 1) % imgs.length;
      goTo(next);
    }, 6000);
  };

  const viewport = document.querySelector('#estrutura .estrutura__viewport');
  if (viewport) {
    viewport.addEventListener('mouseenter', () => clearInterval(timer));
    viewport.addEventListener('mouseleave', startAutoplay);
  }

  // Inicializa
  goTo(0);
  startAutoplay();
})();
=======
      // Garante que o índice seja um número
      const idx = Number(e.currentTarget.dataset.index); 
      goTo(idx);
    });
  });

  // Auto-play opcional (6s)
  let timer; 
  const startAutoplay = () => {
     // Limpa o intervalo anterior antes de criar um novo
     clearInterval(timer); 
     timer = setInterval(() => {
        const next = (current + 1) % imgs.length;
        goTo(next);
      }, 6000);
  }
  
  // Pausa autoplay ao passar o mouse
  const viewport = document.querySelector('#estrutura .estrutura__viewport');
  if (viewport){
    viewport.addEventListener('mouseenter', () => clearInterval(timer));
    viewport.addEventListener('mouseleave', startAutoplay); // Volta a rodar ao tirar o mouse
  }

  // inicia na primeira imagem e define a primeira bolinha como ativa
  goTo(0); 
  startAutoplay();
})();
>>>>>>> f78b380bdfb8cf5175e6eb3cf165baf855a5f43d
