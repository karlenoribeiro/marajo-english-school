/* ===========================
   MES - QUIZ LOGIC
   =========================== */

// Utilitário: embaralhar array (Fisher–Yates)
function shuffle(array) {
  const arr = array.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(crypto.getRandomValues(new Uint32Array(1))[0] / 2**32 * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Banco de perguntas (10). Imagens: /assets/01.jpg ... /assets/10.jpg
const QUESTION_BANK = [
<<<<<<< HEAD
  { image: "assets/imagens/01.jpg",  q: "Qual é o plural correto de 'child'?", options: ["childs","childes","children","childrens"], answer: "children" },
  { image: "assets/imagens/02.jpg",  q: "Traduza: 'She is looking for her keys.'", options: ["Ela está procurando suas chaves.","Ela está olhando para as chaves.","Ela encontrou as chaves.","Ela perdeu as chaves agora."], answer: "Ela está procurando suas chaves." },
  { image: "assets/imagens/03.jpg",  q: "Complete: 'I ____ to the gym every morning.'", options: ["go","goes","am going","went"], answer: "go" },
  { image: "assets/imagens/04.jpg",  q: "Qual preposição completa melhor: 'I’m interested ___ learning English.'", options: ["on","at","in","for"], answer: "in" },
  { image: "assets/imagens/05.jpg",  q: "Escolha o sinônimo de 'happy':", options: ["sad","glad","angry","tired"], answer: "glad" },
  { image: "assets/imagens/06.jpg",  q: "Qual frase está gramaticalmente correta?", options: ["He don’t like coffee.","She doesn’t likes tea.","They doesn’t play soccer.","She doesn’t like tea."], answer: "She doesn’t like tea." },
  { image: "assets/imagens/07.jpg",  q: "Traduza: 'How much does it cost?'", options: ["Quanto tempo isso leva?","Quanto isso custa?","Onde isso fica?","Qual tamanho você usa?"], answer: "Quanto isso custa?" },
  { image: "assets/imagens/08.jpg",  q: "Complete: 'There ____ some books on the table.'", options: ["is","are","be","been"], answer: "are" },
  { image: "assets/imagens/09.jpg",  q: "Qual é a forma correta do passado de 'buy'?", options: ["buyed","bought","buys","buy"], answer: "bought" },
  { image: "assets/imagens/10.jpg",  q: "Qual frase está adequada para fazer um pedido educado?", options: ["Give me water.","I want water now.","Could I have some water, please?","You must bring me water."], answer: "Could I have some water, please?" }
=======
  { image: "assets/01.jpg",  q: "Qual é o plural correto de 'child'?", options: ["childs","childes","children","childrens"], answer: "children" },
  { image: "assets/02.jpg",  q: "Traduza: 'She is looking for her keys.'", options: ["Ela está procurando suas chaves.","Ela está olhando para as chaves.","Ela encontrou as chaves.","Ela perdeu as chaves agora."], answer: "Ela está procurando suas chaves." },
  { image: "assets/03.jpg",  q: "Complete: 'I ____ to the gym every morning.'", options: ["go","goes","am going","went"], answer: "go" },
  { image: "assets/04.jpg",  q: "Qual preposição completa melhor: 'I’m interested ___ learning English.'", options: ["on","at","in","for"], answer: "in" },
  { image: "assets/05.jpg",  q: "Escolha o sinônimo de 'happy':", options: ["sad","glad","angry","tired"], answer: "glad" },
  { image: "assets/06.jpg",  q: "Qual frase está gramaticalmente correta?", options: ["He don’t like coffee.","She doesn’t likes tea.","They doesn’t play soccer.","She doesn’t like tea."], answer: "She doesn’t like tea." },
  { image: "assets/07.jpg",  q: "Traduza: 'How much does it cost?'", options: ["Quanto tempo isso leva?","Quanto isso custa?","Onde isso fica?","Qual tamanho você usa?"], answer: "Quanto isso custa?" },
  { image: "assets/08.jpg",  q: "Complete: 'There ____ some books on the table.'", options: ["is","are","be","been"], answer: "are" },
  { image: "assets/09.jpg",  q: "Qual é a forma correta do passado de 'buy'?", options: ["buyed","bought","buys","buy"], answer: "bought" },
  { image: "assets/10.jpg",  q: "Qual frase está adequada para fazer um pedido educado?", options: ["Give me water.","I want water now.","Could I have some water, please?","You must bring me water."], answer: "Could I have some water, please?" }
>>>>>>> f78b380bdfb8cf5175e6eb3cf165baf855a5f43d
];

// ======= Estado do quiz =======
let state = {
  questions: [],
  current: 0,
  score: 0,
  selected: null,   // alternativa escolhida na questão atual
  finished: false   // está na tela de resultado?
};

// ======= Elementos =======
const elProgress = document.querySelector('.quiz-progress');
const elCard     = document.getElementById('quiz-card');
const elImg      = document.getElementById('quiz-image');
const elQ        = document.getElementById('quiz-question');
const elOpts     = document.getElementById('quiz-options');
const elNext     = document.getElementById('btn-proxima');
const elRefazer  = document.getElementById('btn-refazer');   // topo (oculto permanentemente)
const elRefazer2 = document.getElementById('btn-refazer-2'); // bloco externo (mantido oculto)
const elResult   = document.getElementById('quiz-result');   // bloco externo (permanece oculto)

// ======= Utilitários =======

// Pré-carrega imagens (não bloqueante)
function preloadImages(urls, onDone) {
  let loaded = 0;
  const total = urls.length;
  if (!total) return onDone?.();
  urls.forEach(src => {
    const img = new Image();
    img.onload = img.onerror = () => { loaded++; if (loaded >= total) onDone?.(); };
    img.src = src;
  });
}

// Carregamento RESILIENTE de imagem (tenta várias variações antes do placeholder)
function safeSetImage(src) {
  const candidates = [];

  // original
  candidates.push(src);

  const ext = src.split('.').pop().toLowerCase();
  const base = src.slice(0, -(ext.length + 1));

  // variações de extensão
  const order = ["jpg","jpeg","png","webp"];
  order.forEach(e => { if (e !== ext) candidates.push(`${base}.${e}`); });

  // tenta sem zero à esquerda (ex.: 09.jpg -> 9.jpg)
  const m = src.match(/\/0(\d)\.(jpg|jpeg|png|webp)$/i);
  if (m) {
    const noZero = src.replace(/\/0(\d)\./i, '/$1.');
    candidates.push(noZero);
    ["jpg","jpeg","png","webp"].forEach(e => candidates.push(noZero.replace(/\.(jpg|jpeg|png|webp)$/i, `.${e}`)));
  }

  // tenta em assets/quiz/
  const fileName = src.split('/').pop();
  candidates.push(`assets/quiz/${fileName}`);

  // fallback final
  candidates.push("assets/placeholder.webp");

  let idx = 0;
  const tryNext = () => {
    const next = candidates[idx++];
    if (!next) return;
    elImg.onerror = () => tryNext();
    elImg.src = next;
  };

  elImg.alt = "Ilustração do quiz";
  elImg.style.objectFit = "cover";
  tryNext();
}

// Ilustração SVG para o resultado
function makeResultSVG(level = "mid") {
  const maps = {
    low:    { bg: "#fee2e2", fg: "#ef4444", emoji: "😅" },
    midlow: { bg: "#fef3c7", fg: "#d97706", emoji: "🙂" },
    mid:    { bg: "#dcfce7", fg: "#16a34a", emoji: "👍" },
    high:   { bg: "#e0e7ff", fg: "#4f46e5", emoji: "🏆" }
  };
  const { bg, fg, emoji } = maps[level] || maps.mid;
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'>
      <rect width='100%' height='100%' rx='24' fill='${bg}'/>
      <text x='80' y='340' font-size='200'>${emoji}</text>
      <circle cx='700' cy='110' r='40' fill='${fg}' opacity='0.25'/>
      <circle cx='640' cy='210' r='22' fill='${fg}' opacity='0.18'/>
      <circle cx='740' cy='240' r='16' fill='${fg}' opacity='0.18'/>
    </svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

// ======= Fluxo =======
function initQuiz() {
  state.questions = shuffle(QUESTION_BANK).map(q => ({ ...q, options: shuffle(q.options) }));
  state.current = 0;
  state.score = 0;
  state.selected = null;
  state.finished = false;

  if (elResult) elResult.hidden = true;   // bloco externo segue oculto
  elCard.hidden   = false;

  // Mantém o contador e o "Refazer" do topo sempre ocultos
  if (elProgress) elProgress.hidden = true;
  if (elRefazer)  elRefazer.hidden  = true;

  // restaura botão inferior (Próxima)
  elNext.hidden = false;
  elNext.disabled = true;
  elNext.classList.remove('btn-ghost');
  elNext.classList.add('btn-primary');
  elNext.textContent = "Próxima";
  elNext.removeAttribute('aria-label');
  elNext.style.removeProperty('color');
  elNext.style.removeProperty('font-size');

  preloadImages(state.questions.map(q => q.image));
  renderQuestion();
}

function renderQuestion() {
  const total = state.questions.length;
  const i = state.current;
  const current = state.questions[i];

  if (elProgress) elProgress.textContent = `${i + 1}/${total}`;

  safeSetImage(current.image);
  elImg.alt = `Ilustração da pergunta ${i + 1}`;
  elQ.textContent = current.q;

  // Render alternativas (sem revelar correto)
  elOpts.innerHTML = "";
  current.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.type = "button";
    btn.className = "quiz-option";
    btn.setAttribute('aria-pressed', 'false');
    btn.dataset.value = opt;
    btn.innerHTML = `
      <span class="letter">${String.fromCharCode(65 + idx)}</span>
      <span class="text">${opt}</span>
      <span class="state-dot" aria-hidden="true"></span>
    `;
    btn.addEventListener('click', () => onChoose(btn));
    elOpts.appendChild(btn);
  });

  // Estado do botão "Próxima"/"Finalizar"
  elNext.hidden = false;
  elNext.disabled = true;
  elNext.textContent = i === total - 1 ? "Finalizar" : "Próxima";

  state.selected = null;
}

function onChoose(btn) {
  // Permite trocar a escolha — sem revelar resposta
  document.querySelectorAll('.quiz-option').forEach(b => {
    b.classList.remove('selected');
    b.setAttribute('aria-pressed', 'false');
  });

  btn.classList.add('selected');
  btn.setAttribute('aria-pressed', 'true');

  state.selected = btn.dataset.value;
  elNext.disabled = false;
}

elNext?.addEventListener('click', () => {
  // Se estamos na tela de resultado, este botão vira "Refazer"
  if (state.finished) {
    initQuiz();
    return;
  }

  const i = state.current;
  const lastIndex = state.questions.length - 1;
  const current = state.questions[i];

  if (state.selected != null && state.selected === current.answer) {
    state.score++;
  }

  if (i >= lastIndex) {
    showResultInCard(); // resultado no mesmo card
  } else {
    state.current++;
    renderQuestion();
  }
});

// ======= Resultado NO MESMO CARD =======
function showResultInCard() {
  const total = state.questions.length;
  const hits  = state.score;

  // Atualiza e oculta quaisquer indícios do contador/Refazer de topo
  if (elProgress) { elProgress.textContent = `${hits}/${total}`; elProgress.hidden = true; }
  if (elRefazer)  { elRefazer.hidden = true; }

  // Define nível + título + texto (inclui número de acertos)
  let title = "", text = "", level = "mid";
  if (hits <= 3) {
    level = "low";
    title = "Tudo bem, é só o começo!";
    text  = `Você acertou ${hits} e marcou poucos pontos desta vez. Que tal dar o primeiro passo rumo à fluência? Inscreva-se em um curso da MES e comece a evoluir com a gente!`;
  } else if (hits <= 5) {
    level = "midlow";
    title = "Bom começo — dá para ir além!";
    text  = `Você acertou ${hits}. Sua base está formada, e com o acompanhamento da MES sua evolução será consistente e mais rápida.`;
  } else if (hits <= 7) {
    level = "mid";
    title = "Muito bem — você está no caminho certo!";
    text  = `Você acertou ${hits}. A base está firme. Continue com a MES para ganhar confiança e transformar isso em fluência no dia a dia.`;
  } else {
    level = "high";
    title = "Excelente — quase fluente!";
    text  = `Você acertou ${hits}. Mandou muito bem! Junte-se à MES para avançar ainda mais e alcançar um novo nível de segurança na comunicação.`;
  }

  // Troca a IMAGEM do card por uma ilustração do desempenho
  elImg.onerror = null;
  elImg.src = makeResultSVG(level);
  elImg.alt = "Ilustração do desempenho";
  elImg.style.objectFit = "contain";

  // Substitui o conteúdo da coluna da direita pelo resultado (sem botões extras)
  elQ.textContent = title;
  elOpts.innerHTML = `
    <div class="result-badge">${hits}/${total}</div>
    <p class="result-text" style="margin-top:6px">${text}</p>
  `;

  // Converte o botão inferior no "Refazer" (mesma posição do antigo "Finalizar")
  elNext.hidden = false;
  elNext.disabled = false;
  elNext.classList.remove('btn-primary');
  elNext.classList.add('btn-ghost');

  // >>> Força explicitamente o rótulo do botão a ser "Refazer"
  elNext.setAttribute('aria-label', 'Refazer');
  elNext.replaceChildren(document.createTextNode('Refazer'));
  elNext.style.removeProperty('color');
  elNext.style.removeProperty('font-size');
  elNext.style.color = '#111827';
  elNext.style.fontSize = '0.95rem';

  // Marca estado finalizado para o handler trocar de comportamento
  state.finished = true;
}

// ======= Botões "Refazer" (topo e externo) =======
function bindRefazer() {
  const ref = () => { initQuiz(); };
  elRefazer?.addEventListener('click', ref);
  elRefazer2?.addEventListener('click', ref);
}

document.addEventListener('DOMContentLoaded', () => {
  bindRefazer();
  initQuiz();
<<<<<<< HEAD
});
=======
});
>>>>>>> f78b380bdfb8cf5175e6eb3cf165baf855a5f43d
