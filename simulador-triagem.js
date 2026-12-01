/* Simulador de Triagem — telas, login e preenchimento.
   Usa o mesmo login da Sala de Aulas. Não grava nada: o currículo do Meu Currículo é só LIDO
   deste aparelho, e as tentativas ficam na memória da página (somem ao fechar). */
(() => {
  'use strict';
  const API = 'https://gmhktklyyqlxaomlpspr.supabase.co';
  const KEY = 'sb_publishable_t9FTY7pLp2BswKsGN39Hsw_VT3vphgl';
  const SESSION = 'patricia-sala-session-v1'; // a mesma chave da Sala de Aulas
  const VAGAS = window.SIMULADOR_VAGAS;
  const M = window.SimuladorMotor;
  const $ = (id) => document.getElementById(id);
  const TESTE_LOCAL = ['localhost', '127.0.0.1'].includes(location.hostname) && new URLSearchParams(location.search).has('teste');

  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    if (props) for (const [k, v] of Object.entries(props)) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false && kid !== '') el.append(kid.nodeType ? kid : String(kid));
    return el;
  }

  /* ---------------- Telas ---------------- */
  const TELAS = ['st-carregando', 'st-login', 'st-vagas', 'st-form-tela', 'st-analise', 'st-resultado'];
  function mostrar(id) {
    for (const t of TELAS) $(t).hidden = t !== id;
    window.scrollTo(0, 0);
  }

  /* ---------------- Login (o mesmo da Sala de Aulas) ---------------- */
  const lerSessao = () => { try { return JSON.parse(sessionStorage.getItem(SESSION) || 'null'); } catch { return null; } };
  function guardar(data, anterior) {
    const s = { access_token: data.access_token, refresh_token: data.refresh_token, expires_at: Math.floor(Date.now() / 1000) + data.expires_in };
    const uid = data.user?.id || anterior?.user?.id; if (uid) s.user = { id: uid };
    sessionStorage.setItem(SESSION, JSON.stringify(s));
    return s;
  }
  async function pedir(path, { method = 'GET', body, token } = {}) {
    const r = await fetch(API + path, { method, cache: 'no-store', headers: { apikey: KEY, Authorization: 'Bearer ' + (token || KEY), 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
    const data = await r.json().catch(() => null);
    if (!r.ok) {
      const e = Error(r.status === 400 ? 'Confira o e-mail e a senha. Se o problema continuar, fale com a professora.' : 'Não foi possível conferir seu acesso. Confira sua conexão e tente novamente.');
      if (data?.code === 'email_not_confirmed') e.message = 'Confirme seu e-mail pelo link recebido antes de entrar.';
      e.status = r.status; throw e;
    }
    return data;
  }
  let papel = '';
  async function conferirAcesso() {
    let s = lerSessao();
    if (!s?.access_token) return false;
    if (Number(s.expires_at || 0) < Date.now() / 1000 + 60) s = guardar(await pedir('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: { refresh_token: s.refresh_token } }), s);
    const user = await pedir('/auth/v1/user', { token: s.access_token });
    const rows = await pedir('/rest/v1/sala_membros?select=papel,ativo&user_id=eq.' + encodeURIComponent(user.id), { token: s.access_token });
    if (!rows?.[0]?.ativo) throw Error('Seu cadastro ainda não tem autorização ativa. Fale com a professora.');
    papel = rows[0].papel;
    return true;
  }
  function sair() {
    const s = lerSessao();
    sessionStorage.removeItem(SESSION);
    if (s?.access_token) fetch(API + '/auth/v1/logout', { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + s.access_token } }).catch(() => {});
    esquecerTudo();
    $('st-sair').hidden = true;
    $('st-login-msg').textContent = 'Você saiu.';
    mostrar('st-login');
  }
  $('st-sair').addEventListener('click', sair);
  $('st-login-form').addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const btn = $('st-entrar'); btn.disabled = true; $('st-login-msg').textContent = 'Conferindo seu acesso…';
    try {
      guardar(await pedir('/auth/v1/token?grant_type=password', { method: 'POST', body: { email: $('st-email').value.trim(), password: $('st-senha').value } }));
      $('st-senha').value = '';
      await conferirAcesso();
      liberar();
    } catch (e) {
      $('st-login-msg').textContent = e.message;
    } finally { btn.disabled = false; }
  });

  /* ---------------- Dados do Meu Currículo (só leitura) ---------------- */
  function curriculoSalvo() {
    try {
      const token = lerSessao()?.access_token || '';
      const payload = JSON.parse(decodeURIComponent(escape(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')))));
      const raw = payload.sub ? localStorage.getItem('meu-curriculo-v4:' + payload.sub) : null;
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  }
  function doGerador(d) {
    const forms = Array.isArray(d.formacao) ? d.formacao : [];
    const f = forms.find((x) => /radiolog/i.test(x?.curso || '')) || forms[0] || {};
    const crtr = { ativo: 'ativo', andamento: 'andamento' }[d.crtr] || ''; // "ainda concluindo o curso": o aluno escolhe
    return {
      nome: d.nome || '', telefone: d.telefone || '', email: d.email || '', cargo: d.cargo || '',
      formacao: { curso: f.curso || '', instituicao: f.instituicao || '', situacao: f.situacao === 'cursando' ? 'cursando' : 'concluido', fim: f.fim || '' },
      crtr,
      experiencias: (Array.isArray(d.experiencias) ? d.experiencias : []).map((e) => ({ local: e.local || '', setor: e.setor || '', inicio: e.inicio || '', fim: e.fim || '', atual: !!e.atual, descricao: e.atividades || '' })),
      cursos: (Array.isArray(d.cursos) ? d.cursos : []).map((c) => [c.titulo, c.instituicao, c.ano, c.carga].filter(Boolean).join(' — ')).filter(Boolean),
      habilidades: [].concat(d.tecnicas || [], d.equipamentos || [], d.comportamentais || []).filter((x) => typeof x === 'string'),
    };
  }

  /* ---------------- Exemplos para a aula (só aparecem para a professora) ---------------- */
  const FORM_EX = { curso: 'Técnico em Radiologia', instituicao: 'Escola técnica', situacao: 'concluido', fim: '2026-12' };
  const EXEMPLOS = {
    julia: { nome: 'Júlia (exemplo)', cargo: 'Atuar na área da saúde', formacao: FORM_EX, crtr: 'andamento',
      experiencias: [{ local: '', setor: '', inicio: '', fim: '', atual: false, descricao: 'Estágio em radiologia. Realizei exames e atendi pacientes.' }],
      cursos: [], habilidades: ['Proativa', 'Comunicativa', 'Trabalho em equipe'] },
    marcos: { nome: 'Marcos (exemplo)', cargo: 'Técnico em Radiologia', formacao: FORM_EX, crtr: 'andamento',
      experiencias: [{ local: 'Hospital-escola', setor: 'Pronto-socorro', inicio: '2026-03', fim: '2026-11', atual: false, descricao: 'Raio-X digital no pronto-socorro, exames no leito com aparelho portátil, posicionamento de pacientes politraumatizados, aplicação das normas de radioproteção e registro no PACS.' }],
      cursos: [], habilidades: ['Radioproteção', 'Posicionamento radiológico', 'PACS', 'Atendimento humanizado'] },
  };

  /* ---------------- Escolher vaga ---------------- */
  let vaga = null;
  const historico = {}; // por vaga: [{ n, posicao, nota, reprovado }]
  let formPreenchido = false;

  function montarVagas() {
    const lista = $('st-lista-vagas');
    lista.replaceChildren(...VAGAS.map((v) => h('article', { class: 'st-vaga' },
      h('p', { class: 'st-kicker', text: v.empresa }),
      h('h2', { text: v.titulo }),
      h('p', { class: 'st-meta', text: v.local + ' · ' + v.regime }),
      h('p', { text: v.resumo }),
      h('details', null,
        h('summary', { text: 'Ler o anúncio completo' }),
        ...v.anuncio.map((t) => h('p', { text: t })),
        h('p', { class: 'st-req' }, h('strong', { text: 'Requisitos obrigatórios:' })),
        h('ul', null, ...v.obrigatorios.filter((r) => r.obrigatorio).map((r) => h('li', { text: r.texto })))),
      historico[v.id]?.length ? h('p', { class: 'st-meta' }, h('span', { class: 'st-tag', text: historico[v.id].length + (historico[v.id].length === 1 ? ' tentativa' : ' tentativas') })) : null,
      h('button', { type: 'button', class: 'st-btn st-btn-main st-btn-grande', onclick: () => escolher(v) }, 'Candidatar-me a esta vaga'))));
  }
  function irVagas() { montarVagas(); mostrar('st-vagas'); }
  document.addEventListener('click', (ev) => { if (ev.target.closest('[data-ir="vagas"]')) irVagas(); });

  /* ---------------- Formulário ---------------- */
  function escolher(v) {
    vaga = v;
    $('st-form-empresa').textContent = v.empresa + ' · ' + v.local;
    $('st-form-titulo').textContent = v.titulo;
    montarPerguntas();
    if (!formPreenchido) {
      const salvo = curriculoSalvo();
      if (salvo) { preencher(doGerador(salvo)); $('st-prefill').textContent = 'Preenchemos os campos com o seu Meu Currículo deste aparelho. Você pode editar à vontade: nada será salvo.'; }
      else { preencher({}); $('st-prefill').textContent = 'Não encontramos um currículo salvo neste aparelho. Preencha os campos abaixo: nada será salvo.'; }
      formPreenchido = true;
    } else $('st-prefill').textContent = 'Seus dados continuam aqui. Você pode editar antes de enviar.';
    $('st-form-msg').textContent = '';
    mostrar('st-form-tela');
  }
  const respostas = {}; // por pergunta
  function montarPerguntas() {
    $('f-perguntas').replaceChildren(...vaga.perguntas.map((p) => h('div', { class: 'st-pergunta' },
      h('p', { text: p.texto }),
      h('div', { class: 'st-opcoes', role: 'radiogroup' },
        ...['sim', 'nao'].map((val) => h('label', null,
          h('input', { type: 'radio', name: 'q-' + p.id, value: val, checked: respostas[p.id] === val, onchange: () => { respostas[p.id] = val; } }),
          val === 'sim' ? 'Sim' : 'Não'))))));
  }
  function addExp(e = {}) {
    const node = $('tpl-exp').content.firstElementChild.cloneNode(true);
    for (const el of node.querySelectorAll('[data-e]')) {
      const k = el.dataset.e;
      if (el.type === 'checkbox') el.checked = !!e[k]; else el.value = e[k] || '';
    }
    node.querySelector('.st-exp-remover').addEventListener('click', () => { node.remove(); numerar(); });
    $('f-exps').append(node); numerar();
  }
  function numerar() { [...$('f-exps').children].forEach((n, i) => { n.querySelector('.st-exp-n').textContent = 'Experiência ' + (i + 1); }); }
  $('f-add-exp').addEventListener('click', () => addExp());
  $('f-situacao').addEventListener('change', () => { $('f-fim-label').textContent = $('f-situacao').value === 'cursando' ? 'Previsão de conclusão' : 'Mês de conclusão'; });

  function preencher(d) {
    $('f-nome').value = d.nome || ''; $('f-telefone').value = d.telefone || ''; $('f-email').value = d.email || '';
    $('f-cargo').value = d.cargo || '';
    const f = d.formacao || {};
    $('f-curso').value = f.curso || ''; $('f-inst').value = f.instituicao || ''; $('f-situacao').value = f.situacao === 'cursando' ? 'cursando' : 'concluido'; $('f-fim').value = f.fim || '';
    $('f-situacao').dispatchEvent(new Event('change'));
    for (const r of document.querySelectorAll('input[name="f-crtr"]')) r.checked = r.value === d.crtr;
    $('f-exps').replaceChildren();
    const exps = d.experiencias?.length ? d.experiencias : [{}];
    for (const e of exps) addExp(e);
    $('f-cursos').value = (d.cursos || []).join('\n');
    $('f-hab').value = (d.habilidades || []).join('\n');
  }
  function lerForm() {
    return {
      nome: $('f-nome').value, telefone: $('f-telefone').value, email: $('f-email').value,
      cargo: $('f-cargo').value,
      formacao: { curso: $('f-curso').value, instituicao: $('f-inst').value, situacao: $('f-situacao').value, fim: $('f-fim').value },
      crtr: document.querySelector('input[name="f-crtr"]:checked')?.value || '',
      experiencias: [...$('f-exps').children].map((n) => {
        const e = {}; for (const el of n.querySelectorAll('[data-e]')) e[el.dataset.e] = el.type === 'checkbox' ? el.checked : el.value;
        return e;
      }),
      cursos: $('f-cursos').value.split('\n'),
      habilidades: $('f-hab').value.split(/\n|;/),
      respostas: { ...respostas },
    };
  }
  for (const b of document.querySelectorAll('[data-exemplo]')) b.addEventListener('click', () => {
    preencher(EXEMPLOS[b.dataset.exemplo]);
    for (const p of vaga.perguntas) respostas[p.id] = 'sim';
    montarPerguntas();
    $('st-prefill').textContent = 'Exemplo carregado: ' + EXEMPLOS[b.dataset.exemplo].nome + '. Edite e envie.';
  });

  $('st-form').addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const faltam = vaga.perguntas.filter((p) => !respostas[p.id]);
    if (faltam.length) { $('st-form-msg').textContent = 'Responda à pergunta da vaga antes de enviar.'; $('f-perguntas').scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    $('st-form-msg').textContent = '';
    const cv = lerForm();
    const r = M.avaliar(cv, vaga);
    await animarAnalise();
    const hist = historico[vaga.id] || (historico[vaga.id] = []);
    hist.push({ n: hist.length + 1, posicao: r.posicao, nota: r.nota, reprovado: r.reprovado });
    mostrarResultado(r, hist);
  });

  function animarAnalise() {
    mostrar('st-analise');
    const passos = ['Lendo os requisitos obrigatórios…', 'Comparando suas experiências com o anúncio…', 'Ordenando os 500 candidatos…'];
    return new Promise((ok) => {
      let i = 0; $('st-analise-txt').textContent = passos[0];
      const t = setInterval(() => { i++; if (i < passos.length) $('st-analise-txt').textContent = passos[i]; else { clearInterval(t); ok(); } }, 650);
    });
  }

  /* ---------------- Resultado ---------------- */
  const NOMES = { experiencia: 'Experiência', habilidades: 'Habilidades', formacao: 'Formação e cursos', especificidade: 'Especificidade e conquistas', completude: 'Completude' };
  const ord = (n) => n + 'º';
  function cercaDe(n) { return n < 10 ? n : Math.round(n / 5) * 5; }

  function mostrarResultado(r, hist) {
    const out = $('st-resultado');
    const tentativa = hist.length;
    const ant = hist.length > 1 ? hist[hist.length - 2] : null;
    const partes = [];

    // Comparação com a tentativa anterior
    if (ant) {
      let txt; let cls = '';
      if (r.reprovado) { txt = 'Antes: ' + (ant.reprovado ? 'reprovado automaticamente' : ord(ant.posicao)) + '. Agora: reprovado automaticamente.'; cls = 'st-desceu'; }
      else if (ant.reprovado) txt = `Antes: reprovado automaticamente. Agora: ${ord(r.posicao)} de ${r.total}. Você entrou na fila!`;
      else {
        const d = ant.posicao - r.posicao;
        txt = `Antes: ${ord(ant.posicao)}. Agora: ${ord(r.posicao)}. ` + (d > 0 ? `Você subiu ${d} ${d === 1 ? 'posição' : 'posições'}.` : d < 0 ? `Você desceu ${-d} ${d === -1 ? 'posição' : 'posições'}.` : 'Você ficou na mesma posição.');
        cls = d > 0 ? '' : d < 0 ? 'st-desceu' : 'st-igual';
      }
      partes.push(h('p', { class: 'st-compara ' + cls, role: 'status', text: txt }));
    }

    if (r.reprovado) {
      partes.push(h('div', { class: 'st-card st-reprovado' },
        h('p', { class: 'st-kicker', text: vaga.titulo }),
        h('h2', { text: 'Reprovado automaticamente: requisito obrigatório não atendido' }),
        ...r.reprovacoes.map((f) => h('div', { class: 'st-req-falha' }, h('strong', { text: f.texto }), h('p', { text: f.motivo }))),
        h('p', { text: 'Na plataforma, quem não cumpre um requisito obrigatório nem entra na fila: o recrutador não chega a ver o currículo. Confira se a informação está certa. Se você não cumpre o requisito, procure outra vaga.' })));
    } else {
      const lido = r.posicao <= r.lidos;
      // Posição
      partes.push(h('div', { class: 'st-card st-pos' },
        h('p', { class: 'st-kicker', text: 'Sua posição na fila' }),
        h('p', { class: 'st-pos-num' }, ord(r.posicao), h('small', { text: ' de ' + r.total })),
        h('p', { text: `Você ficou em ${ord(r.posicao)} de ${r.total}.` }),
        h('p', { text: `O recrutador abriu os ${r.lidos} primeiros currículos.` }),
        h('p', { class: 'st-pos-msg ' + (lido ? 'st-lido' : 'st-nao-lido'), text: lido ? 'Seu currículo foi lido!' : 'Seu currículo não chegou a ser lido.' }),
        fila(r),
        h('div', { class: 'st-legenda' }, h('span', { class: 'l', text: `lidos (${r.lidos} primeiros)` }), h('span', { text: 'não lidos' }), h('span', { class: 'v', text: 'você' }))));

      // Nota
      partes.push(h('div', { class: 'st-card' },
        h('h2', { text: 'Nota de compatibilidade' }),
        h('p', { class: 'st-nota-total' }, h('strong', { text: String(Math.round(r.nota)) }), h('span', { text: 'de 100' })),
        ...Object.keys(NOMES).map((k) => {
          const v = r.pontos[k]; const max = r.pesos[k];
          return h('div', { class: 'st-bloco' },
            h('div', { class: 'st-bloco-top' }, h('span', { text: NOMES[k] }), h('span', { text: `${Math.round(v)} de ${max}` })),
            h('div', { class: 'st-barra' }, h('b', { style: 'width:' + Math.round((v / max) * 100) + '%' })));
        }),
        r.penalidade > 0 ? h('p', { class: 'st-penal', text: `Desconto por excesso de palavras-chave: −${Math.round(r.penalidade)} pontos.` }) : null));
    }

    // Laudo
    if (!r.reprovado) {
      const nivel = tentativa === 1 ? 1 : tentativa === 2 ? 2 : 3;
      const visiveis = nivel === 1 ? r.problemas.slice(0, 3) : r.problemas;
      const escondidos = r.problemas.length - visiveis.length;
      partes.push(h('div', { class: 'st-card' },
        h('h2', { text: 'Laudo da IA' }),
        h('p', { class: 'st-nota', text: nivel === 1 ? 'Nesta primeira tentativa, mostramos os 3 pontos que mais custam posições.' : nivel === 2 ? 'Agora você vê todos os pontos a melhorar.' : 'Agora, além dos pontos a melhorar, você vê uma frase de exemplo como dica.' }),
        h('ul', { class: 'st-laudo' },
          ...visiveis.map((p) => h('li', null, h('span', { class: 'x', 'aria-label': 'Problema', text: '✕' }), h('div', null,
            h('p', { text: p.texto }),
            h('span', { class: 'st-ganho', text: p.ganhoPosicoes > 0 ? `Corrigir isso: cerca de +${cercaDe(p.ganhoPosicoes)} ${p.ganhoPosicoes === 1 ? 'posição' : 'posições'}.` : p.ganhoNota > 0 ? `Corrigir isso aumenta sua nota (+${Math.round(p.ganhoNota)}), mas quase não muda sua posição agora.` : 'Corrigir isso melhora a impressão do recrutador.' }),
            nivel === 3 ? h('span', { class: 'st-dica', text: p.dica }) : null))),
          ...r.fortes.map((t) => h('li', null, h('span', { class: 'v', 'aria-label': 'Ponto forte', text: '✓' }), h('div', null, h('p', { text: t }))))),
        !r.problemas.length ? h('p', { text: 'Nenhum problema encontrado. Excelente!' }) : null,
        escondidos > 0 ? h('p', { class: 'st-mais', text: `Há mais ${escondidos} ${escondidos === 1 ? 'ponto' : 'pontos'} a melhorar. ${escondidos === 1 ? 'Ele aparece' : 'Eles aparecem'} na próxima tentativa.` }) : null));
    }

    // Histórico
    if (hist.length > 1) partes.push(h('div', { class: 'st-card' },
      h('h2', { text: 'Suas tentativas nesta vaga' }),
      h('table', { class: 'st-hist' },
        h('thead', null, h('tr', null, h('th', { text: 'Tentativa' }), h('th', { text: 'Posição' }), h('th', { text: 'Nota' }))),
        h('tbody', null, ...hist.map((x) => h('tr', null, h('td', { text: x.n + 'ª' }), h('td', { text: x.reprovado ? 'Reprovado' : ord(x.posicao) }), h('td', { text: x.reprovado ? '—' : String(Math.round(x.nota)) }))))),
      h('p', { class: 'st-nota', text: 'Nada disso é salvo: ao fechar a página, o histórico some.' })));

    partes.push(h('div', { class: 'st-acoes' },
      h('button', { type: 'button', class: 'st-btn st-btn-main', onclick: () => escolher(vaga) }, 'Refazer currículo'),
      h('button', { type: 'button', class: 'st-btn st-btn-soft', onclick: irVagas }, 'Escolher outra vaga')));

    out.replaceChildren(...partes);
    mostrar('st-resultado');
  }

  function fila(r) {
    // 500 quadradinhos: os 40 primeiros (lidos) em destaque, e você em dourado
    const box = h('div', { class: 'st-fila', role: 'img', 'aria-label': `Fila de ${r.total} candidatos. Você está na posição ${r.posicao}.` });
    const frag = document.createDocumentFragment();
    for (let i = 1; i <= r.total; i++) frag.append(h('i', { class: i === r.posicao ? 'voce' : i <= r.lidos ? 'l' : null }));
    box.append(frag);
    return box;
  }

  /* ---------------- Início ---------------- */
  function esquecerTudo() { for (const k of Object.keys(historico)) delete historico[k]; for (const k of Object.keys(respostas)) delete respostas[k]; formPreenchido = false; vaga = null; preencher({}); }
  function liberar() {
    $('st-sair').hidden = TESTE_LOCAL;
    $('st-exemplos').hidden = papel !== 'administradora';
    irVagas();
  }
  (async () => {
    if (TESTE_LOCAL) { papel = 'administradora'; liberar(); return; } // só no computador de quem desenvolve (localhost)
    try {
      if (await conferirAcesso()) liberar();
      else mostrar('st-login');
    } catch (e) {
      if (e.status === 401 || e.status === 400) sessionStorage.removeItem(SESSION);
      $('st-login-msg').textContent = e.message;
      mostrar('st-login');
    }
  })();
})();
