/**
 * Quiz "Desafio de Inglês MES"
 * Funcionalidades: perguntas aleatórias, seleção de alternativas, 
 * cálculo de pontuação, resultado personalizado, fallback de imagens
 */
(function () {
  'use strict';

  // ===== UTILITÁRIOS =====
  
  /**
   * Embaralha array usando Fisher-Yates com crypto.getRandomValues
   */
  function shuffle(array) {
    const arr = array.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const randomBuffer = new Uint32Array(1);
      crypto.getRandomValues(randomBuffer);
      const j = Math.floor(randomBuffer[0] / (2 ** 32) * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // ===== BANCO DE PERGUNTAS =====
  // Paths padronizados: assets/imagens/XX.jpg
  const QUESTION_BANK = [
    { 
      image: "assets/imagens/01.jpg", 
      q: "Qual é o plural correto de 'child'?", 
      options: ["childs", "childes", "children", "childrens"], 
      answer: "children" 
    },
    { 
      image: "assets/imagens/02.jpg", 
      q: "Traduza: 'She is looking for her keys.'", 
      options: [
        "Ela está procurando suas chaves.",
        "Ela está olhando para as chaves.",
        "Ela encontrou as chaves.",
        "Ela perdeu as chaves agora."
      ], 
      answer: "Ela está procurando suas chaves." 
    },
    { 
      image: "assets/imagens/03.jpg", 
      q: "Complete: 'I ____ to the gym every morning.'", 
      options: ["go", "goes", "am going", "went"], 
      answer: "go" 
    },
    { 
      image: "assets/imagens/04.jpg", 
      q: "Qual preposição completa melhor: 'I'm interested ___ learning English.'", 
      options: ["on", "at", "in", "for"], 
      answer: "in" 
    },
    { 
      image: "assets/imagens/05.jpg", 
      q: "Escolha o sinônimo de 'happy':", 
      options: ["sad", "glad", "angry", "tired"], 
      answer: "glad" 
    },
    { 
      image: "assets/imagens/06.jpg", 
      q: "Qual frase está gramaticalmente correta?", 
      options: [
        "He don't like coffee.",
        "She doesn't likes tea.",
        "They doesn't play soccer.",
        "She doesn't like tea."
      ], 
      answer: "She doesn't like tea." 
    },
    { 
      image: "assets/imagens/07.jpg", 
      q: "Traduza: 'How much does it cost?'", 
      options: [
        "Quanto tempo isso leva?",
        "Quanto isso custa?",
        "Onde isso fica?",
        "Qual tamanho você usa?"
      ], 
      answer: "Quanto isso custa?" 
    },
    { 
      image: "assets/imagens/08.jpg", 
      q: "Complete: 'There ____ some books on the table.'", 
      options: ["is", "are", "be", "been"], 
      answer: "are" 
    },
    { 
      image: "assets/imagens/09.jpg", 
      q: "Qual é a forma correta do passado de 'buy'?", 
      options: ["buyed", "bought", "buys", "buy"], 
      answer: "bought" 
    },
    { 
      image: "assets/imagens/10.jpg", 
      q: "Qual frase está adequada para fazer um pedido educado?", 
      options: [
        "Give me water.",
        "I want water now.",
        "Could I have some water, please?",
        "You must bring me water."
      ], 
      answer: "Could I have some water, please?" 
    }
  ];

  // ===== ESTADO DO QUIZ =====
  const state = {
    questions: [],
    current: 0,
    score: 0,
    selected: null,
    finished: false
  };

  // ===== ELEMENTOS DOM =====
  const els = {
    progress: document.querySelector('.quiz-progress'),
    card: document.getElementById('quiz-card'),
    img: document.getElementById('quiz-image'),
    question: document.getElementById('quiz-question'),
    options: document.getElementById('quiz-options'),
    nextBtn: document.getElementById('btn-proxima'),
    refazerTop: document.getElementById('btn-refazer'),
    refazerBottom: document.getElementById('btn-refazer-2')
  };

  // ===== CONFIGURAÇÃO =====
  const CONFIG = {
    imagePath: 'assets/imagens/',
    fallbackImage: 'assets/placeholder.webp',
    autoplayResult: false
  };

  // ===== FUNÇÕES DE IMAGEM =====

  /**
   * Define a imagem com fallback resiliente
   */
  function setImage(src) {
    if (!els.img) return;
    
    const tryLoad = (url) => {
      return new Promise((resolve, reject) => {
        const testImg = new Image();
        testImg.onload = () => resolve(url);
        testImg.onerror = reject;
        testImg.src = url;
      });
    };

    // Lista de tentativas em ordem de prioridade
    const candidates = [
      src,
      src.replace('assets/', 'assets/imagens/'),
      src.replace(/\/0?(\d+)\./, '/$1.'), // remove zero à esquerda
      CONFIG.fallbackImage
    ].filter((v, i, arr) => arr.indexOf(v) === i); // remove duplicatas

    let idx = 0;
    const attempt = () => {
      if (idx >= candidates.length) {
        els.img.src = CONFIG.fallbackImage;
        return;
      }
      tryLoad(candidates[idx++])
        .then(url => { els.img.src = url; })
        .catch(attempt);
    };
    
    els.img.alt = "Ilustração do quiz";
    els.img.style.objectFit = "cover";
    attempt();
  }

  /**
   * Gera SVG ilustrativo para tela de resultado
   */
  function getResultSVG(level) {
    const themes = {
      low:    { bg: "#fee2e2", fg: "#ef4444", emoji: "😅" },
      midlow: { bg: "#fef3c7", fg: "#d97706", emoji: "🙂" },
      mid:    { bg: "#dcfce7", fg: "#16a34a", emoji: "👍" },
      high:   { bg: "#e0e7ff", fg: "#4f46e5", emoji: "🏆" }
    };
    const { bg, fg, emoji } = themes[level] || themes.mid;
    
    return `data:image/svg+xml;utf8,${encodeURIComponent(
      `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'>
        <rect width='100%' height='100%' rx='24' fill='${bg}'/>
        <text x='50%' y='55%' text-anchor='middle' font-size='180' font-family='system-ui'>${emoji}</text>
        <circle cx='700' cy='110' r='40' fill='${fg}' opacity='0.2'/>
        <circle cx='640' cy='210' r='22' fill='${fg}' opacity='0.15'/>
      </svg>`
    )}`;
  }

  // ===== LÓGICA DO QUIZ =====

  /**
   * Inicializa/reinicia o quiz
   */
  function initQuiz() {
    // Embaralha perguntas e opções
    state.questions = shuffle(QUESTION_BANK).map(q => ({
      ...q,
      options: shuffle(q.options)
    }));
    
    state.current = 0;
    state.score = 0;
    state.selected = null;
    state.finished = false;

    // Restaura UI
    if (els.card) els.card.hidden = false;
    if (els.nextBtn) {
      els.nextBtn.hidden = false;
      els.nextBtn.disabled = true;
      els.nextBtn.className = 'btn btn-primary';
      els.nextBtn.textContent = 'Próxima';
    }

    // Pré-carrega imagens (não bloqueante)
    preloadImages();
    
    renderQuestion();
  }

  /**
   * Pré-carrega imagens das perguntas
   */
  function preloadImages() {
    state.questions.forEach(q => {
      const img = new Image();
      img.src = q.image;
    });
  }

  /**
   * Renderiza a pergunta atual na tela
   */
  function renderQuestion() {
    const total = state.questions.length;
    const current = state.questions[state.current];

    // Atualiza progresso
    if (els.progress) {
      els.progress.textContent = `${state.current + 1}/${total}`;
    }

    // Atualiza imagem e pergunta
    setImage(current.image);
    if (els.question) {
      els.question.textContent = current.q;
    }

    // Renderiza alternativas
    if (els.options) {
      els.options.innerHTML = '';
      current.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-option';
        btn.setAttribute('aria-pressed', 'false');
        btn.dataset.value = opt;
        btn.innerHTML = `
          <span class="letter">${String.fromCharCode(65 + idx)}</span>
          <span class="text">${opt}</span>
          <span class="state-dot" aria-hidden="true"></span>
        `;
        btn.addEventListener('click', () => handleOptionSelect(btn));
        els.options.appendChild(btn);
      });
    }

    // Atualiza botão "Próxima/Finalizar"
    if (els.nextBtn) {
      els.nextBtn.disabled = true;
      els.nextBtn.textContent = state.current === total - 1 ? 'Finalizar' : 'Próxima';
    }

    state.selected = null;
  }

  /**
   * Manipula seleção de alternativa
   */
  function handleOptionSelect(selectedBtn) {
    // Remove seleção anterior
    document.querySelectorAll('.quiz-option').forEach(btn => {
      btn.classList.remove('selected');
      btn.setAttribute('aria-pressed', 'false');
    });

    // Marca nova seleção
    selectedBtn.classList.add('selected');
    selectedBtn.setAttribute('aria-pressed', 'true');
    
    state.selected = selectedBtn.dataset.value;
    
    // Habilita botão "Próxima"
    if (els.nextBtn) {
      els.nextBtn.disabled = false;
    }
  }

  /**
   * Processa avanço para próxima pergunta ou finalização
   */
  function handleNext() {
    if (state.finished) {
      initQuiz();
      return;
    }

    const current = state.questions[state.current];
    
    // Conta acerto
    if (state.selected === current.answer) {
      state.score++;
    }

    const isLast = state.current >= state.questions.length - 1;
    
    if (isLast) {
      showResult();
    } else {
      state.current++;
      renderQuestion();
    }
  }

  /**
   * Exibe tela de resultado personalizada
   */
  function showResult() {
    const total = state.questions.length;
    const hits = state.score;
    
    // Define nível e mensagens
    let level, title, message;
    
    if (hits <= 3) {
      level = 'low';
      title = 'Tudo bem, é só o começo!';
      message = `Você acertou ${hits} de ${total}. Que tal dar o primeiro passo rumo à fluência? Inscreva-se na MES e comece a evoluir!`;
    } else if (hits <= 5) {
      level = 'midlow';
      title = 'Bom começo — dá para ir além!';
      message = `Você acertou ${hits} de ${total}. Sua base está formada. Com a MES, sua evolução será consistente e mais rápida.`;
    } else if (hits <= 7) {
      level = 'mid';
      title = 'Muito bem — você está no caminho certo!';
      message = `Você acertou ${hits} de ${total}. A base está firme. Continue com a MES para ganhar confiança e fluência.`;
    } else {
      level = 'high';
      title = 'Excelente — quase fluente!';
      message = `Você acertou ${hits} de ${total}. Mandou muito bem! Junte-se à MES para alcançar um novo nível.`;
    }

    // Atualiza imagem para SVG de resultado
    if (els.img) {
      els.img.onerror = null;
      els.img.src = getResultSVG(level);
      els.img.alt = `Resultado: ${hits} de ${total} acertos`;
      els.img.style.objectFit = 'contain';
    }

    // Atualiza conteúdo textual
    if (els.question) {
      els.question.textContent = title;
    }
    
    if (els.options) {
      els.options.innerHTML = `
        <div class="result-badge">${hits}/${total}</div>
        <p class="result-text">${message}</p>
      `;
    }

    // Transforma botão em "Refazer"
    if (els.nextBtn) {
      els.nextBtn.className = 'btn btn-ghost';
      els.nextBtn.textContent = '⟳ Refazer';
      els.nextBtn.disabled = false;
      els.nextBtn.setAttribute('aria-label', 'Refazer quiz');
    }

    state.finished = true;
  }

  // ===== EVENT LISTENERS =====

  function bindEvents() {
    // Botão "Próxima/Finalizar/Refazer"
    if (els.nextBtn) {
      els.nextBtn.addEventListener('click', handleNext);
    }

    // Botões "Refazer" (topo e externo, se existirem)
    const refazerHandler = () => initQuiz();
    if (els.refazerTop) {
      els.refazerTop.addEventListener('click', refazerHandler);
    }
    if (els.refazerBottom) {
      els.refazerBottom.addEventListener('click', refazerHandler);
    }

    // Acessibilidade: navegação por teclado nas opções
    if (els.options) {
      els.options.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (e.target.classList.contains('quiz-option')) {
            handleOptionSelect(e.target);
          }
        }
      });
    }
  }

  // ===== INICIALIZAÇÃO =====

  function init() {
    bindEvents();
    initQuiz();
    console.log('✅ Quiz "Desafio de Inglês MES" inicializado');
  }

  // Executa quando DOM estiver pronto
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();