(() => {
  const dialog = document.getElementById('cv-dialog');
  const form = document.getElementById('cv-form');
  const preview = document.getElementById('cv-preview');
  const status = document.getElementById('cv-status');
  const open = document.getElementById('cv-open');
  const art = document.getElementById('cv-open-art');
  const tablist = dialog.querySelector('[role="tablist"]');
  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
  function selectTab(selected, focus = false) {
    for (const tab of tabs) {
      const active = tab === selected;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
    }
    if (focus) selected.focus();
  }
  tablist.addEventListener('click', (event) => {
    const tab = event.target.closest('[role="tab"]');
    if (tab) selectTab(tab);
  });
  tablist.addEventListener('keydown', (event) => {
    const index = tabs.indexOf(event.target);
    if (index === -1) return;
    const next = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectTab(tabs[next], true);
  });
  const labels = {
    objetivo: 'Perfil profissional', formacao: 'Formação', estagio: 'Estágios supervisionados',
    praticas: 'Práticas acadêmicas supervisionadas', experiencia: 'Experiência profissional',
    projetos: 'Projetos e atividades', cursos: 'Cursos complementares',
    habilidades: 'Habilidades', idiomas: 'Idiomas',
  };
  const radiologia = ['formacao', 'estagio', 'praticas', 'experiencia', 'projetos'];
  const geral = ['experiencia', 'projetos', 'formacao'];
  const dicas = {
    radiologia: 'Exemplo de atividade: “Simulei o posicionamento para incidências de tórax em manequim e conferi a centralização com a professora.” Informe se foi prática acadêmica ou estágio em serviço.',
    geral: 'Exemplo de atividade: “Organizei os pedidos recebidos por WhatsApp e conferi a entrega com os clientes.” Vale incluir voluntariado, projetos ou apoio em comércio familiar.',
  };
  function value(key) { return form.elements.namedItem(key).value.trim(); }
  function append(parent, tag, text) {
    const item = document.createElement(tag);
    item.textContent = text;
    parent.append(item);
  }
  function render() {
    const mode = value('modo');
    for (const group of form.querySelectorAll('[data-cv-radiologia]')) group.hidden = mode !== 'radiologia';
    document.getElementById('cv-exemplo').textContent = dicas[mode];
    document.getElementById('cv-cargo').placeholder = mode === 'radiologia' ? 'Ex.: Estágio em Radiologia' : 'Ex.: Auxiliar administrativo';
    preview.replaceChildren();
    append(preview, 'h1', value('nome') || 'Seu nome completo');
    if (value('cargo')) append(preview, 'p', value('cargo'));
    const contacts = ['cidade','telefone','email','perfil'].map(value).filter(Boolean);
    if (contacts.length) append(preview, 'p', contacts.join(' • '));
    let order = mode === 'radiologia' ? radiologia : geral;
    if (value('prioridade') === 'formacao') order = ['formacao', ...order.filter(key => key !== 'formacao')];
    if (value('prioridade') === 'experiencia') order = ['experiencia', ...order.filter(key => key !== 'experiencia')];
    for (const key of ['objetivo', ...order, 'cursos', 'habilidades', 'idiomas']) {
      if (!value(key)) continue;
      const section = document.createElement('section');
      append(section, 'h2', labels[key]);
      const lines = value(key).split('\n');
      for (const line of lines) {
        const body = line.trim();
        if (!body) continue;
        if (/^[-•]\s/.test(body)) {
          if (section.lastElementChild.tagName !== 'UL') section.append(document.createElement('ul'));
          append(section.lastElementChild, 'li', body.slice(2).trim());
        } else append(section, 'p', body);
      }
      preview.append(section);
    }
    const checks = [
      [value('nome'), 'Preencha seu nome.'],
      [value('cargo'), 'Use o nome da vaga em que você tem interesse.'],
      [value('telefone') || value('email'), 'Inclua telefone ou e-mail para contato.'],
      [value('formacao'), 'Informe curso, instituição e conclusão ou previsão.'],
      [value('experiencia') || value('projetos') || (mode === 'radiologia' && (value('estagio') || value('praticas'))),
        'Descreva uma atividade real, incluindo o que fez e em que contexto.'],
    ];
    const review = document.getElementById('cv-review');
    review.replaceChildren();
    for (const [met, tip] of checks) if (!met) append(review, 'li', tip);
    if (!review.children.length) append(review, 'li', 'Os itens básicos estão preenchidos. Revise datas, ortografia e o contato antes de salvar.');
  }
  async function verify() {
    const current = epoch;
    if (!session || !member?.ativo) throw Error('Entre na sala com um acesso autorizado.');
    await refresh();
    const response = await fetch(API + '/functions/v1/meu-curriculo-acesso', {
      headers: { Authorization: 'Bearer ' + session.access_token },
      cache: 'no-store',
    });
    if (current !== epoch) throw Error('Entre novamente na sala.');
    if (!response.ok) throw Error(response.status < 500 ? 'Sua autorização não está ativa. Entre novamente ou fale com a professora.' : 'Não foi possível verificar o acesso. Tente novamente.');
    if (!(await response.json()).allowed || current !== epoch) throw Error('Acesso indisponível.');
  }
  open.addEventListener('click', async () => {
    open.disabled = true;
    status.textContent = 'Conferindo seu acesso…';
    try {
      await verify();
      render();
      dialog.showModal();
      status.textContent = '';
    } catch (error) {
      status.textContent = error.message;
    } finally { open.disabled = false; }
  });
  art.addEventListener('click', () => open.click());
  form.addEventListener('input', render);
  form.addEventListener('change', render);
  document.getElementById('cv-copy').addEventListener('click', async () => {
    const feedback = document.getElementById('cv-print-status');
    if (!value('nome')) {
      form.elements.nome.reportValidity();
      return;
    }
    const resume = Array.from(preview.children, node =>
      node.tagName === 'SECTION'
        ? Array.from(node.children, item => item.tagName === 'UL'
          ? Array.from(item.children, bullet => '- ' + bullet.textContent).join('\n')
          : item.textContent).join('\n')
        : node.textContent).join('\n\n');
    try {
      await navigator.clipboard.writeText(resume);
      feedback.textContent = 'Texto copiado. Você pode colá-lo no formulário da vaga.';
    } catch {
      feedback.textContent = 'A cópia automática não está disponível. Você pode selecionar e copiar o texto da prévia.';
    }
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = value('nome');
    if (!name) {
      form.elements.nome.value = '';
      form.elements.nome.reportValidity();
      return;
    }
    render();
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      document.getElementById('cv-print-status').textContent = 'Permita janelas pop-up para abrir a impressão e salvar em PDF.';
      return;
    }
    printWindow.opener = null;
    const doc = printWindow.document;
    doc.title = 'Currículo - ' + name;
    const style = doc.createElement('style');
    style.textContent = '@page{size:A4;margin:14mm 16mm}body{color:#162135;font:11pt/1.3 Arial,sans-serif;overflow-wrap:anywhere}h1{font-size:24pt;margin:0 0 3mm}h2{font-size:11pt;border-bottom:1px solid #adb9ce;margin:4mm 0 1mm}p{margin:0;white-space:pre-wrap}ul{margin:1mm 0;padding-left:5mm}h2{break-after:avoid}@media screen{body{max-width:175mm;margin:12mm auto;padding:0 5mm}button{display:block;margin-bottom:1.5rem;padding:.65rem}}@media print{button{display:none}}';
    doc.head.append(style);
    const retry = doc.createElement('button');
    retry.type = 'button';
    retry.textContent = 'Imprimir ou salvar como PDF';
    retry.addEventListener('click', () => printWindow.print());
    doc.body.append(retry);
    for (const node of preview.children) doc.body.append(doc.importNode(node, true));
    printWindow.focus();
    printWindow.print();
  });
  dialog.querySelector('[data-cv-close]').addEventListener('click', () => dialog.close());
  document.addEventListener('sala-sessao-encerrada', () => {
    if (dialog.open) dialog.close();
    form.reset();
    selectTab(tabs[0]);
    render();
    status.textContent = '';
    document.getElementById('cv-print-status').textContent = '';
  });
})();
