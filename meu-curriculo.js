(() => {
  const dialog = document.getElementById('cv-dialog');
  const form = document.getElementById('cv-form');
  const preview = document.getElementById('cv-preview');
  const status = document.getElementById('cv-status');
  const open = document.getElementById('cv-open');
  const art = document.getElementById('cv-open-art');
  const fields = [
    ['objetivo','Objetivo profissional'], ['formacao','Formação'],
    ['estagio','Estágios e práticas supervisionadas'], ['experiencia','Experiência profissional'],
    ['cursos','Cursos complementares'], ['habilidades','Habilidades'],
  ];
  function value(key) { return form.elements.namedItem(key).value.trim(); }
  function append(parent, tag, text) {
    const item = document.createElement(tag);
    item.textContent = text;
    parent.append(item);
  }
  function render() {
    preview.replaceChildren();
    append(preview, 'h1', value('nome') || 'Seu nome completo');
    const contacts = ['cidade','telefone','email'].map(value).filter(Boolean);
    if (contacts.length) append(preview, 'p', contacts.join(' • '));
    for (const [key, label] of fields) {
      if (!value(key)) continue;
      const section = document.createElement('section');
      append(section, 'h2', label);
      append(section, 'p', value(key));
      preview.append(section);
    }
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
    style.textContent = '@page{size:A4;margin:14mm 16mm}body{color:#162135;font:11pt/1.3 Arial,sans-serif;overflow-wrap:anywhere}h1{font-size:24pt;margin:0 0 3mm}h2{font-size:11pt;border-bottom:1px solid #adb9ce;margin:4mm 0 1mm}p{margin:0;white-space:pre-wrap}h2{break-after:avoid}@media screen{body{max-width:175mm;margin:12mm auto;padding:0 5mm}button{display:block;margin-bottom:1.5rem;padding:.65rem}}@media print{button{display:none}}';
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
    render();
    status.textContent = '';
    document.getElementById('cv-print-status').textContent = '';
  });
})();
