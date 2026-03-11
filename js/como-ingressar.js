/* ===== Formulario de Contato - Como Ingressar ===== */
(function () {
  const form = document.getElementById('formContato');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const whatsapp = document.getElementById('whatsapp').value.trim();
    const curso = document.getElementById('curso').value;

    if (!nome || !whatsapp || !curso) {
      alert('Por favor, preencha todos os campos.');
      return;
    }

    // Monta a mensagem para WhatsApp
    const cursoNomes = {
      kids: "Kid's (6-10 anos)",
      teen: 'Teen (11-14 anos)',
      young: 'Young (15+ anos)',
      instrumental: 'Ingles Instrumental',
      outro: 'Outro / Nao sei ainda'
    };

    const mensagem = encodeURIComponent(
      `Ola! Vim pelo site e gostaria de informacoes sobre matricula.\n\n` +
        `*Nome:* ${nome}\n` +
        `*WhatsApp:* ${whatsapp}\n` +
        `*Curso de interesse:* ${cursoNomes[curso] || curso}\n\n` +
        `Aguardo retorno. Obrigado!`
    );

    const numeroWhatsApp = '5591992748899';
    const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensagem}`;

    // Abre o WhatsApp
    window.open(urlWhatsApp, '_blank');

    // Limpa o formulario
    form.reset();
  });

  // Mascara simples para WhatsApp
  const whatsappInput = document.getElementById('whatsapp');
  if (whatsappInput) {
    whatsappInput.addEventListener('input', function (e) {
      let value = e.target.value.replace(/\D/g, '');
      if (value.length > 11) value = value.slice(0, 11);

      if (value.length > 6) {
        value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
      } else if (value.length > 2) {
        value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
      } else if (value.length > 0) {
        value = `(${value}`;
      }

      e.target.value = value;
    });
  }
})();