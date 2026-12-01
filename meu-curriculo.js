/* Meu Currículo v4 — Sala de Aulas da Prof.ª Patrícia Amaral.
   Os dados do aluno ficam só no aparelho dele (localStorage), separados por login. */
(() => {
  'use strict';
  const MARKUP = `<div class="cv-head">
<div class="cv-head-title"><h2 id="cv-title">Meu Currículo</h2><span class="cv-head-sub">Monte, revise e baixe em PDF</span></div>
<div class="cv-head-score" aria-live="polite"><span class="cv-ring" id="cv-ring" style="--p:0"><span id="cv-ring-num">0%</span></span><span class="cv-ring-label" id="cv-ring-label">Começando</span></div>
<button type="button" class="cv-btn cv-btn-ghost" data-cv-close>Voltar às aulas</button>
</div>
<div class="cv-tabs" role="tablist" aria-label="Meu Currículo">
<button type="button" role="tab" id="cv-tab-editor" aria-controls="cv-panel-editor" aria-selected="true" tabindex="0">Meu currículo</button>
<button type="button" role="tab" id="cv-tab-carta" aria-controls="cv-panel-carta" aria-selected="false" tabindex="-1">Carta de apresentação</button>
<button type="button" role="tab" id="cv-tab-linkedin" aria-controls="cv-panel-linkedin" aria-selected="false" tabindex="-1">LinkedIn e entrevista</button>
<button type="button" role="tab" id="cv-tab-manual" aria-controls="cv-panel-manual" aria-selected="false" tabindex="-1">Boas práticas</button>
<button type="button" role="tab" id="cv-tab-online" aria-controls="cv-panel-online" aria-selected="false" tabindex="-1">Candidaturas online e triagem por IA</button>
</div>

<div class="cv-studio" id="cv-panel-editor" role="tabpanel" aria-labelledby="cv-tab-editor" data-show="edit">
<div class="cv-edit">
<nav class="cv-steps" aria-label="Etapas do currículo" id="cv-steps"></nav>
<form id="cv-form" autocomplete="off" novalidate>

<section class="cv-step" data-step="dados">
<h3>1. Seus dados e a vaga</h3>
<p class="cv-hint">Comece pela vaga que você procura. O nome do cargo aparece logo abaixo do seu nome.</p>
<div class="cv-seg" role="radiogroup" aria-label="Área do currículo">
<label><input type="radio" name="cv-area" value="radiologia" data-k="area"> Radiologia</label>
<label><input type="radio" name="cv-area" value="geral" data-k="area"> Outra área</label>
</div>
<div class="cv-grid">
<div class="cv-f cv-span"><label for="cv-nome">Nome completo</label><input id="cv-nome" data-k="nome" maxlength="100" autocomplete="name" placeholder="Ex.: Marina Ribeiro da Silva"></div>
<div class="cv-f cv-span"><label for="cv-cargo">Vaga ou cargo desejado</label><input id="cv-cargo" data-k="cargo" maxlength="110" list="cv-cargos" placeholder="Ex.: Técnica em Radiologia"><datalist id="cv-cargos"></datalist></div>
<div class="cv-f"><label for="cv-telefone">Telefone com DDD</label><input id="cv-telefone" data-k="telefone" type="tel" maxlength="30" inputmode="tel" placeholder="(17) 99999-9999"></div>
<div class="cv-f"><label for="cv-email">E-mail</label><input id="cv-email" data-k="email" type="email" maxlength="120" inputmode="email" placeholder="nome.sobrenome@gmail.com"></div>
<div class="cv-f"><label for="cv-cidade">Cidade e estado</label><input id="cv-cidade" data-k="cidade" maxlength="80" placeholder="Ex.: São José do Rio Preto, SP"></div>
<div class="cv-f"><label for="cv-linkedin">LinkedIn (opcional)</label><input id="cv-linkedin" data-k="linkedin" maxlength="150" inputmode="url" placeholder="linkedin.com/in/seunome"></div>
<div class="cv-f" data-only="radiologia"><label for="cv-crtr">Registro no CRTR</label><select id="cv-crtr" data-k="crtr"><option value="">Não mostrar no currículo</option><option value="formando">Ainda estou concluindo o curso</option><option value="andamento">Pedido de registro em andamento</option><option value="ativo">Registro ativo</option></select></div>
<div class="cv-f" data-only="radiologia" id="cv-crtr-num-wrap"><label for="cv-crtr-numero">Número e região do CRTR</label><input id="cv-crtr-numero" data-k="crtrNumero" maxlength="40" placeholder="Ex.: 12345 – 13ª Região"></div>
<div class="cv-f cv-span"><label for="cv-disp">Disponibilidade (opcional)</label><input id="cv-disp" data-k="disponibilidade" maxlength="140" placeholder="Ex.: Disponível para plantões 12x36 e finais de semana"></div>
<div class="cv-f"><label for="cv-genero">Nos textos prontos, usar</label><select id="cv-genero" data-k="genero"><option value="f">Feminino (técnica, formada)</option><option value="m">Masculino (técnico, formado)</option><option value="n">Sem gênero</option></select></div>
</div>
<div class="cv-photo">
<div class="cv-photo-box" id="cv-photo-box" aria-hidden="true"></div>
<div>
<p class="cv-label">Foto (opcional)</p>
<p class="cv-hint">No Brasil a foto não é obrigatória. Se usar, escolha fundo neutro, rosto bem iluminado e roupa discreta. O modelo Clássico (ATS) não mostra foto.</p>
<div class="cv-row-btns">
<label class="cv-btn cv-btn-soft cv-file"><input type="file" id="cv-foto" accept="image/*"> Escolher foto</label>
<button type="button" class="cv-btn cv-btn-ghost" id="cv-foto-remover">Remover</button>
<label class="cv-check"><input type="checkbox" data-k="mostrarFoto"> Mostrar no currículo</label>
</div>
</div>
</div>
</section>

<section class="cv-step" data-step="resumo" hidden>
<h3>2. Resumo profissional</h3>
<p class="cv-hint">De 2 a 4 frases: quem você é, o que já sabe fazer e o que procura. Troque frases genéricas como “sou proativo e dinâmico” por um fato que mostre isso.</p>
<div class="cv-f"><label for="cv-resumo">Seu resumo</label><textarea id="cv-resumo" data-k="resumo" rows="6" maxlength="700"></textarea><span class="cv-count" id="cv-resumo-count"></span></div>
<p class="cv-label">Comece por um modelo e ajuste com seus dados</p>
<div class="cv-examples" id="cv-resumo-exemplos"></div>
</section>

<section class="cv-step" data-step="formacao" hidden>
<h3>3. Formação</h3>
<p class="cv-hint">Coloque o curso mais recente primeiro. Se ainda não terminou, marque “Cursando” e informe a previsão de conclusão.</p>
<div id="cv-list-formacao" class="cv-list"></div>
<div class="cv-row-btns"><button type="button" class="cv-btn cv-btn-soft" data-add="formacao">+ Adicionar formação</button><button type="button" class="cv-btn cv-btn-ghost" data-only="radiologia" id="cv-add-tecnico">+ Técnico em Radiologia</button></div>
</section>

<section class="cv-step" data-step="experiencia" hidden>
<h3>4. Estágios e experiência</h3>
<p class="cv-hint" id="cv-exp-hint"></p>
<div id="cv-list-experiencias" class="cv-list"></div>
<div class="cv-row-btns" id="cv-exp-add"></div>
</section>

<section class="cv-step" data-step="cursos" hidden>
<h3>5. Cursos complementares</h3>
<p class="cv-hint">Coloque título, instituição, ano e carga horária. Inclua só cursos que você concluiu ou está fazendo.</p>
<div id="cv-list-cursos" class="cv-list"></div>
<div class="cv-row-btns"><button type="button" class="cv-btn cv-btn-soft" data-add="cursos">+ Adicionar curso</button></div>
<p class="cv-label">Cursos que costumam pesar na área</p>
<div class="cv-chips" id="cv-sug-cursos"></div>
</section>

<section class="cv-step" data-step="habilidades" hidden>
<h3>6. Habilidades e idiomas</h3>
<p class="cv-hint">Marque só o que você realmente sabe fazer ou usou em aula e no estágio. Na entrevista podem pedir que você explique cada item.</p>
<div class="cv-tagbox" data-tags="tecnicas"></div>
<div class="cv-tagbox" data-tags="equipamentos"></div>
<div class="cv-tagbox" data-tags="comportamentais"></div>
<h4 class="cv-subh">Idiomas</h4>
<div id="cv-list-idiomas" class="cv-list"></div>
<div class="cv-row-btns"><button type="button" class="cv-btn cv-btn-soft" data-add="idiomas">+ Adicionar idioma</button></div>
</section>

<section class="cv-step" data-step="revisar" hidden>
<h3>7. Revisar e baixar</h3>
<div class="cv-scorecard">
<span class="cv-ring cv-ring-lg" id="cv-ring2" style="--p:0"><span id="cv-ring2-num">0%</span></span>
<div><p class="cv-score-title" id="cv-score-title">Seu currículo está começando</p><p class="cv-hint" id="cv-score-sub">Siga os itens abaixo, do mais importante para o menos importante.</p></div>
</div>
<ul class="cv-checks" id="cv-checks"></ul>
<div class="cv-actions">
<button type="button" class="cv-btn cv-btn-main" data-cv-pdf>Baixar currículo em PDF</button>
<button type="button" class="cv-btn cv-btn-soft" id="cv-copy">Copiar texto para candidatura</button>
</div>
<p class="cv-hint">Na janela que abrir, escolha <strong>Salvar como PDF</strong> (no celular: <strong>Imprimir → Salvar como PDF</strong>). O texto do PDF fica selecionável, como os sistemas de vagas preferem.</p>
<p id="cv-print-status" class="cv-status" role="status"></p>
<details class="cv-data">
<summary>Meus dados neste aparelho</summary>
<p class="cv-hint">Seu currículo fica guardado só neste aparelho, ligado ao seu acesso. Ninguém mais vê, nem a escola. Para continuar em outro celular ou computador, salve uma cópia e abra lá.</p>
<div class="cv-row-btns">
<button type="button" class="cv-btn cv-btn-soft" id="cv-backup">Salvar cópia (arquivo)</button>
<label class="cv-btn cv-btn-soft cv-file"><input type="file" id="cv-restore" accept=".json,application/json"> Abrir cópia</label>
<button type="button" class="cv-btn cv-btn-danger" id="cv-apagar">Apagar tudo deste aparelho</button>
</div>
<p id="cv-data-status" class="cv-status" role="status"></p>
</details>
</section>

<div class="cv-stepnav">
<button type="button" class="cv-btn cv-btn-ghost" id="cv-prev">Voltar</button>
<span id="cv-stepcount"></span>
<button type="button" class="cv-btn cv-btn-main" id="cv-next">Próximo</button>
</div>
</form>
</div>

<div class="cv-view">
<div class="cv-toolbar">
<div class="cv-models" role="radiogroup" aria-label="Modelo do currículo" id="cv-models"></div>
<div class="cv-toolrow">
<div class="cv-colors" role="radiogroup" aria-label="Cor de destaque" id="cv-colors"></div>
<button type="button" class="cv-btn cv-btn-ghost cv-sm" id="cv-fit">Ajustar a 1 página</button>
<button type="button" class="cv-btn cv-btn-ghost cv-sm" id="cv-zoom" aria-pressed="false">Ampliar</button>
<button type="button" class="cv-btn cv-btn-ghost cv-sm" id="cv-exemplo">Ver exemplo pronto</button>
<button type="button" class="cv-btn cv-btn-main cv-sm" data-cv-pdf>Baixar PDF</button>
</div>
<p class="cv-pageinfo" id="cv-pageinfo" role="status"></p>
<p class="cv-modelnote" id="cv-modelnote"></p>
</div>
<div class="cv-sample-banner" id="cv-sample-banner" hidden>Você está vendo um exemplo com dados fictícios. Seus dados não foram alterados. <button type="button" class="cv-btn cv-btn-soft cv-sm" id="cv-sample-sair">Voltar ao meu currículo</button></div>
<div class="cv-stage" id="cv-stage"><div class="cv-stage-inner" id="cv-stage-inner"><div id="cv-sheet-host"></div><div class="cv-pagebreak" id="cv-pagebreak" hidden><span>fim da página 1</span></div></div></div>
</div>

<div class="cv-mobilebar">
<button type="button" class="cv-btn" data-mshow="edit" aria-pressed="true">Preencher</button>
<button type="button" class="cv-btn" data-mshow="view" aria-pressed="false">Ver currículo</button>
</div>
</div>

<section class="cv-guide cv-carta" id="cv-panel-carta" role="tabpanel" aria-labelledby="cv-tab-carta" tabindex="0" hidden>
<h3>Carta de apresentação</h3>
<p>Use quando a empresa aceitar carta, ou como texto do e-mail que leva o currículo em anexo. A carta usa os dados que você já preencheu. Responda às perguntas, gere o texto e ajuste do seu jeito.</p>
<div class="cv-grid">
<div class="cv-f"><label for="cv-c-empresa">Empresa ou instituição</label><input id="cv-c-empresa" data-k="carta.empresa" maxlength="100" placeholder="Ex.: Hospital Santa Clara"></div>
<div class="cv-f"><label for="cv-c-vaga">Vaga</label><input id="cv-c-vaga" data-k="carta.vaga" maxlength="100" placeholder="Igual ao anúncio"></div>
<div class="cv-f"><label for="cv-c-dest">Para quem (se souber)</label><input id="cv-c-dest" data-k="carta.destinatario" maxlength="100" placeholder="Ex.: Sra. Ana Souza, Recursos Humanos"></div>
<div class="cv-f"><label for="cv-c-canal">Onde viu a vaga</label><input id="cv-c-canal" data-k="carta.canal" maxlength="100" placeholder="Ex.: no site da instituição"></div>
<div class="cv-f cv-span"><label for="cv-c-motivo">Por que essa empresa? (uma frase)</label><input id="cv-c-motivo" data-k="carta.motivo" maxlength="220" placeholder="Ex.: é referência em diagnóstico por imagem na região e investe em radiologia digital"></div>
<div class="cv-f cv-span"><label for="cv-c-destaque">Um fato seu que combina com a vaga</label><input id="cv-c-destaque" data-k="carta.destaque" maxlength="260" placeholder="Se deixar em branco, usamos a primeira atividade do seu estágio"></div>
</div>
<div class="cv-row-btns"><button type="button" class="cv-btn cv-btn-main" id="cv-c-gerar">Gerar carta com meus dados</button></div>
<div class="cv-f"><label for="cv-c-texto">Texto da carta (pode editar)</label><textarea id="cv-c-texto" data-k="carta.texto" rows="16" maxlength="3000"></textarea></div>
<div class="cv-f"><span class="cv-label">Assunto sugerido para o e-mail</span><p class="cv-copyline"><span id="cv-c-assunto"></span> <button type="button" class="cv-btn cv-btn-ghost cv-sm" data-copy="cv-c-assunto">Copiar</button></p></div>
<div class="cv-row-btns">
<button type="button" class="cv-btn cv-btn-main" id="cv-c-pdf">Baixar carta em PDF</button>
<button type="button" class="cv-btn cv-btn-soft" id="cv-c-copiar">Copiar texto da carta</button>
</div>
<p class="cv-status" id="cv-c-status" role="status"></p>
</section>

<section class="cv-guide" id="cv-panel-linkedin" role="tabpanel" aria-labelledby="cv-tab-linkedin" tabindex="0" hidden>
<h3>Seu perfil no LinkedIn</h3>
<p>Recrutadores de hospitais e clínicas procuram candidatos pelo LinkedIn. Montamos o título e o “Sobre” a partir do seu currículo. Copie, cole no seu perfil e ajuste.</p>
<div class="cv-gen"><div class="cv-gen-head"><strong>Título do perfil</strong><button type="button" class="cv-btn cv-btn-ghost cv-sm" data-copy="cv-li-titulo">Copiar</button></div><p id="cv-li-titulo" class="cv-gen-text"></p></div>
<div class="cv-gen"><div class="cv-gen-head"><strong>Sobre</strong><button type="button" class="cv-btn cv-btn-ghost cv-sm" data-copy="cv-li-sobre">Copiar</button></div><p id="cv-li-sobre" class="cv-gen-text"></p></div>
<h4>Para o perfil chamar atenção</h4>
<ul class="cv-ticks">
<li>Use a mesma foto profissional do currículo, ou uma parecida, com rosto bem visível.</li>
<li>Personalize o endereço do perfil (ex.: linkedin.com/in/marina-ribeiro) e coloque esse endereço no currículo.</li>
<li>Em <em>Formação</em>, adicione o curso técnico com as datas. Em <em>Experiência</em>, registre o estágio com o nome do hospital ou da clínica.</li>
<li>Adicione as mesmas competências do currículo, como Proteção radiológica, Radiologia digital e Posicionamento radiográfico.</li>
<li>Peça uma recomendação ao seu supervisor de estágio enquanto ele ainda se lembra bem do seu trabalho.</li>
<li>Siga hospitais, clínicas e centros de diagnóstico da sua região e ative o aviso “Aberto a trabalho” só para recrutadores.</li>
</ul>
<h3>Preparação para a entrevista</h3>
<p>Treine em voz alta. Uma boa resposta tem começo, meio e fim: a situação, o que você fez e o resultado. Esse jeito de responder se chama método STAR (Situação, Tarefa, Ação, Resultado).</p>
<div class="cv-faq">
<details><summary>“Fale um pouco sobre você.”</summary><p>Fale por cerca de um minuto: sua formação, o estágio e o que você aprendeu, e o que procura agora. Seu resumo profissional é um bom roteiro. Deixe a vida pessoal de fora.</p></details>
<details><summary>“Como você aplica a proteção radiológica no dia a dia?”</summary><p>Cite os três cuidados básicos: menor tempo de exposição, maior distância e uso de blindagem. Dê exemplos reais: colimar só a área de interesse, usar avental plumbífero e protetor de tireoide quando indicado, orientar o acompanhante, usar seu dosímetro e evitar repetir exposições por erro de posicionamento.</p></details>
<details><summary>“O que você faz se a paciente puder estar grávida?”</summary><p>Mostre que você pergunta antes do exame, comunica o responsável técnico ou o médico e segue o protocolo do serviço. Você não realiza o exame por conta própria.</p></details>
<details><summary>“Como lida com um paciente com dor, idoso ou ansioso?”</summary><p>Explique o exame com calma, peça ajuda para mobilizar o paciente com segurança, adapte o posicionamento quando o protocolo permitir e preserve a privacidade dele. Se tiver um exemplo do estágio, conte.</p></details>
<details><summary>“Quais equipamentos você já operou?”</summary><p>Separe três coisas: o que você operou sob supervisão, o que só acompanhou e o que estudou na teoria. Essa clareza passa confiança. Exagerar costuma aparecer no teste prático.</p></details>
<details><summary>“Conte uma situação difícil no estágio.”</summary><p>Use o método STAR. Exemplo: “Um paciente não conseguia ficar em pé para o tórax (situação). Eu precisava de uma imagem sem repetir a exposição (tarefa). Pedi ajuda ao técnico e fizemos a incidência sentada, conforme o protocolo (ação). A imagem saiu boa na primeira tentativa (resultado).”</p></details>
<details><summary>“Por que você quer trabalhar aqui?”</summary><p>Antes da entrevista, pesquise a instituição: que exames faz, quais setores tem e se atende pronto-socorro. Ligue isso ao que você sabe fazer e ao que quer aprender.</p></details>
<details><summary>“Qual a sua pretensão salarial?”</summary><p>Pesquise antes o piso da categoria na sua região, no sindicato e no CRTR, e compare com vagas parecidas. Dê uma faixa e diga que está aberto a conversar.</p></details>
</div>
<h4>No dia</h4>
<ul class="cv-ticks">
<li>Chegue 15 minutos antes. Use roupa discreta, cabelo preso e calçado fechado, porque muitos testes práticos acontecem na sala de exames.</li>
<li>Tenha em mãos: documento com foto, currículo impresso, certificado ou declaração de matrícula, comprovante de registro no CRTR (ou do pedido) e carteira de vacinação atualizada, que muitos serviços de saúde pedem.</li>
<li>No fim, pergunte algo sobre a rotina do setor, por exemplo: “Como é o treinamento de quem chega?”.</li>
<li>Depois, mande uma mensagem curta agradecendo a oportunidade.</li>
</ul>
</section>

<span id="cv-guias" hidden></span>`;
  const dialog = document.getElementById('cv-dialog');
  if (!dialog) return;
  // A tela nova é montada aqui, para que a página da Sala de Aulas não precise mudar.
  // As abas "Boas práticas" e "Candidaturas online" escritas na página são mantidas.
  if (!dialog.querySelector('#cv-steps')) {
    const guias = ['cv-panel-manual', 'cv-panel-online'].map((id) => document.getElementById(id)).filter(Boolean);
    dialog.innerHTML = MARKUP;
    const lugar = dialog.querySelector('#cv-guias');
    for (const g of guias) { g.hidden = true; lugar.before(g); }
    lugar.remove();
  }
  dialog.classList.add('cv2');  const openBtn = document.getElementById('cv-open');
  const art = document.getElementById('cv-open-art');
  const launchStatus = document.getElementById('cv-status');
  const $ = (s) => dialog.querySelector(s);
  const $$ = (s) => Array.from(dialog.querySelectorAll(s));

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

  /* ---------------- Dados ---------------- */
  const blank = () => ({
    v: 1, area: 'radiologia', modelo: 'ats', cor: '#1f3a5f', densidade: 0, mostrarFoto: true, genero: 'f',
    nome: '', cargo: '', cidade: '', telefone: '', email: '', linkedin: '', foto: '', crtr: '', crtrNumero: '', disponibilidade: '',
    resumo: '', formacao: [], experiencias: [], cursos: [], tecnicas: [], equipamentos: [], comportamentais: [], idiomas: [],
    carta: { empresa: '', vaga: '', destinatario: '', canal: '', motivo: '', destaque: '', texto: '' },
  });
  let state = blank();
  let sample = null; // exemplo em exibição (não altera os dados do aluno)
  let storeKey = null;

  function userKey() {
    try {
      // eslint-disable-next-line no-undef
      const token = typeof session !== 'undefined' && session ? session.access_token : '';
      const payload = JSON.parse(decodeURIComponent(escape(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')))));
      return payload.sub ? 'meu-curriculo-v4:' + payload.sub : null;
    } catch { return null; }
  }
  function normalize(data) {
    const base = blank();
    const out = { ...base, ...(data && typeof data === 'object' ? data : {}) };
    out.carta = { ...base.carta, ...(out.carta || {}) };
    for (const k of ['formacao', 'experiencias', 'cursos', 'idiomas', 'tecnicas', 'equipamentos', 'comportamentais']) if (!Array.isArray(out[k])) out[k] = [];
    return out;
  }
  function load() {
    storeKey = userKey();
    state = blank();
    if (!storeKey) return;
    try { const raw = localStorage.getItem(storeKey); if (raw) state = normalize(JSON.parse(raw)); } catch { /* sem armazenamento */ }
  }
  let saveTimer = 0;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      if (!storeKey) return;
      try { localStorage.setItem(storeKey, JSON.stringify(state)); } catch { setStatus('#cv-data-status', 'Não foi possível guardar neste aparelho. Use “Salvar cópia” para não perder seu trabalho.'); }
    }, 350);
  }
  const g = (f, m, n) => (state.genero === 'm' ? m : state.genero === 'n' ? n : f);
  const isRad = () => state.area === 'radiologia';

  /* ---------------- Conteúdo de apoio ---------------- */
  const MODELOS = [
    { id: 'ats', nome: 'Clássico (ATS)', nota: 'Uma coluna, sem foto e sem cores: o formato que os sistemas de triagem leem melhor. Use para cadastrar em sites de vagas.' },
    { id: 'moderno', nome: 'Moderno', nota: 'Uma coluna com cor de destaque e foto opcional. Lido bem por sistemas e bonito para enviar por e-mail.' },
    { id: 'elegante', nome: 'Elegante', nota: 'Títulos com serifa e centralizados. Bom para entregar impresso ou enviar por e-mail.' },
    { id: 'lateral', nome: 'Duas colunas', nota: 'Coluna lateral com contatos e habilidades. Fica bonito impresso, mas alguns sistemas de triagem leem fora de ordem. Para sites de vagas, prefira o Clássico.' },
  ];
  const CORES = [['#1f3a5f', 'Azul-marinho'], ['#0f5e66', 'Petróleo'], ['#5b3a8c', 'Roxo'], ['#7a2a3a', 'Vinho'], ['#2f3640', 'Grafite']];
  const THUMBS = {
    ats: '<svg viewBox="0 0 30 38" aria-hidden="true"><rect x="4" y="4" width="16" height="3" fill="#333"/><rect x="4" y="9" width="22" height="1" fill="#999"/><rect x="4" y="13" width="22" height="1.2" fill="#111"/><rect x="4" y="16" width="20" height="1" fill="#bbb"/><rect x="4" y="18" width="21" height="1" fill="#bbb"/><rect x="4" y="22" width="22" height="1.2" fill="#111"/><rect x="4" y="25" width="19" height="1" fill="#bbb"/><rect x="4" y="27" width="22" height="1" fill="#bbb"/></svg>',
    moderno: '<svg viewBox="0 0 30 38" aria-hidden="true"><rect width="30" height="2.5" fill="#1f3a5f"/><rect x="4" y="6" width="14" height="3" fill="#1f3a5f"/><circle cx="23" cy="8" r="3.5" fill="#c9d3e0"/><rect x="4" y="14" width="10" height="1.2" fill="#1f3a5f"/><rect x="4" y="17" width="22" height="1" fill="#bbb"/><rect x="4" y="19" width="20" height="1" fill="#bbb"/><rect x="4" y="23" width="10" height="1.2" fill="#1f3a5f"/><rect x="4" y="26" width="22" height="1" fill="#bbb"/></svg>',
    elegante: '<svg viewBox="0 0 30 38" aria-hidden="true"><rect x="8" y="5" width="14" height="3" fill="#333"/><rect x="10" y="10" width="10" height="1" fill="#999"/><rect x="4" y="15" width="7" height=".5" fill="#999"/><rect x="12" y="14.5" width="6" height="1.2" fill="#333"/><rect x="19" y="15" width="7" height=".5" fill="#999"/><rect x="4" y="18" width="22" height="1" fill="#bbb"/><rect x="4" y="20" width="20" height="1" fill="#bbb"/><rect x="4" y="25" width="7" height=".5" fill="#999"/><rect x="12" y="24.5" width="6" height="1.2" fill="#333"/><rect x="19" y="25" width="7" height=".5" fill="#999"/></svg>',
    lateral: '<svg viewBox="0 0 30 38" aria-hidden="true"><rect x="2" y="2" width="10" height="34" rx="1" fill="#e3e9f1"/><circle cx="7" cy="7" r="3" fill="#b8c6d8"/><rect x="4" y="13" width="6" height="1" fill="#1f3a5f"/><rect x="4" y="15" width="6" height="1" fill="#bbb"/><rect x="4" y="17" width="5" height="1" fill="#bbb"/><rect x="14" y="4" width="12" height="3" fill="#1f3a5f"/><rect x="14" y="11" width="8" height="1.2" fill="#1f3a5f"/><rect x="14" y="14" width="12" height="1" fill="#bbb"/><rect x="14" y="16" width="11" height="1" fill="#bbb"/></svg>',
  };

  const TAGS = {
    radiologia: {
      tecnicas: ['Posicionamento radiográfico', 'Proteção radiológica (princípio ALARA)', 'Radiologia digital (CR e DR)', 'Processamento e pós-processamento de imagens', 'Sistemas PACS e RIS', 'Biossegurança (NR-32)', 'Controle de infecção', 'Atendimento humanizado ao paciente', 'Preparo e orientação do paciente', 'Exames no leito (aparelho portátil)', 'Auxílio em exames contrastados', 'Prontuário eletrônico', 'Registro de dose e controle de exposição'],
      equipamentos: ['Raios X convencional', 'Raios X digital (DR)', 'Digitalizador CR', 'Aparelho portátil (leito)', 'Arco cirúrgico (arco em C)', 'Mamógrafo', 'Tomógrafo (TC)', 'Densitômetro ósseo', 'Ressonância magnética (RM)', 'Raios X odontológico e panorâmico'],
      comportamentais: ['Comunicação clara com o paciente', 'Trabalho em equipe multiprofissional', 'Atenção a detalhes', 'Ética e sigilo profissional', 'Organização', 'Calma em situações de urgência', 'Pontualidade', 'Disposição para aprender'],
    },
    geral: {
      tecnicas: ['Atendimento ao público', 'Organização de agenda', 'Controle de estoque', 'Vendas', 'Rotinas administrativas', 'Digitação', 'Redes sociais', 'Atendimento por WhatsApp'],
      equipamentos: ['Excel', 'Word', 'Google Planilhas', 'Canva', 'Sistema de caixa (PDV)', 'E-mail profissional'],
      comportamentais: ['Comunicação', 'Trabalho em equipe', 'Organização', 'Pontualidade', 'Atenção a detalhes', 'Disposição para aprender', 'Responsabilidade'],
    },
  };
  const TAG_TITLES = {
    radiologia: { tecnicas: 'Competências técnicas', equipamentos: 'Equipamentos que já operou ou acompanhou', comportamentais: 'Competências comportamentais' },
    geral: { tecnicas: 'Competências técnicas', equipamentos: 'Ferramentas e sistemas', comportamentais: 'Competências comportamentais' },
  };
  const CURSOS_SUG = {
    radiologia: ['Proteção Radiológica', 'Biossegurança e NR-32', 'Suporte Básico de Vida (BLS)', 'Primeiros Socorros', 'Mamografia', 'Tomografia Computadorizada', 'Densitometria Óssea', 'Radiologia Odontológica', 'Humanização no Atendimento em Saúde', 'LGPD na Saúde'],
    geral: ['Excel Básico', 'Atendimento ao Cliente', 'Informática Básica', 'Comunicação Profissional', 'Primeiros Socorros', 'Educação Financeira'],
  };
  const VERBOS = ['Realizei', 'Auxiliei', 'Posicionei', 'Orientei', 'Organizei', 'Conferi', 'Registrei', 'Acompanhei', 'Atendi', 'Preparei', 'Apliquei', 'Operei', 'Colaborei', 'Higienizei'];
  const EXEMPLOS = {
    estagio: [
      'Auxiliei no posicionamento de pacientes para radiografias de tórax, coluna e membros, sob supervisão.',
      'Apliquei medidas de proteção radiológica: colimação, avental plumbífero e orientação de acompanhantes.',
      'Processei imagens digitais e enviei os exames ao PACS, conferindo a identificação do paciente.',
      'Acompanhei exames no leito com aparelho portátil na UTI e no pronto-socorro.',
      'Orientei pacientes sobre o preparo e o andamento do exame, com atendimento humanizado.',
      'Organizei a sala de exames e higienizei os equipamentos conforme a NR-32.',
    ],
    pratica: [
      'Simulei o posicionamento radiográfico em manequim e conferi a centralização com a professora.',
      'Analisei a qualidade de imagens didáticas: exposição, contraste e artefatos.',
      'Calculei técnicas de exposição (kV e mAs) para diferentes regiões em atividade de laboratório.',
      'Localizei exames e conferi séries em simulador de PACS durante aula prática.',
    ],
    emprego: [
      'Atendi clientes por telefone e WhatsApp e registrei os pedidos no sistema.',
      'Organizei a agenda de atendimentos e confirmei os horários no dia anterior.',
      'Conferi a entrada de mercadorias e registrei divergências de estoque em planilha.',
    ],
    voluntario: [
      'Participei da organização de uma campanha de saúde da escola, orientando o público.',
      'Colaborei na montagem de material educativo sobre proteção radiológica.',
    ],
  };
  const TIPOS_EXP = [
    ['estagio', 'Estágio supervisionado'], ['pratica', 'Prática acadêmica (laboratório)'], ['emprego', 'Emprego ou trabalho'], ['voluntario', 'Voluntariado ou projeto'],
  ];
  function resumoExemplos() {
    const curso = state.formacao[0];
    const inst = curso && curso.instituicao ? curso.instituicao : 'UNITERP';
    const prev = curso && curso.fim ? fmtMes(curso.fim) : '[mês/ano]';
    if (isRad()) return [
      ['Recém-formado', `${g('Técnica', 'Técnico', 'Profissional técnico')} em Radiologia ${g('formada', 'formado', 'com formação')} pela ${inst}, com estágio supervisionado em radiologia convencional e digital. Tenho prática em posicionamento radiográfico, atendimento ao paciente e aplicação das normas de proteção radiológica. Busco uma oportunidade para contribuir com exames de qualidade e atendimento humanizado.`],
      ['Procurando estágio', `${g('Estudante', 'Estudante', 'Estudante')} do curso Técnico em Radiologia (${inst}), com previsão de conclusão em ${prev}. Em práticas supervisionadas, simulei posicionamentos em manequim, conferi colimação e organizei a sala de exames. Procuro estágio para desenvolver a prática em serviço com responsabilidade e segurança.`],
      ['Já trabalhou em outra área', `Profissional com experiência em atendimento ao público, agora ${g('formada', 'formado', 'com formação')} em Radiologia pela ${inst}. Uno a comunicação com o paciente ao conhecimento em radiologia digital, proteção radiológica e biossegurança (NR-32). Busco minha primeira vaga como ${g('técnica', 'técnico', 'profissional técnico')} em radiologia.`],
    ];
    return [
      ['Primeiro emprego', `${g('Estudante', 'Estudante', 'Estudante')} do curso ${curso && curso.curso ? curso.curso : '[seu curso]'} (${inst}), com facilidade para atendimento ao público e organização. Em projetos da escola, organizei tarefas em equipe e cumpri prazos. Procuro a primeira oportunidade para aprender e contribuir com a rotina da empresa.`],
      ['Com experiência', `Profissional com experiência em atendimento e rotinas administrativas. Organizei agendas, registrei pedidos e conferi estoques em planilha. Busco uma vaga em que possa usar essa prática e continuar me desenvolvendo.`],
    ];
  }

  const SAMPLE = () => normalize({
    area: 'radiologia', modelo: state.modelo, cor: state.cor, densidade: 0, genero: 'f', mostrarFoto: false,
    nome: 'Marina Ribeiro', cargo: 'Técnica em Radiologia', cidade: 'São José do Rio Preto, SP', telefone: '(17) 90000-0000', email: 'marina.ribeiro@email.com', linkedin: 'linkedin.com/in/marina-ribeiro',
    crtr: 'andamento', disponibilidade: 'Disponível para plantões 12x36 e finais de semana.',
    resumo: 'Técnica em Radiologia formada pela UNITERP, com 600 horas de estágio supervisionado em radiologia convencional, digital e exames no leito. Tenho prática em posicionamento radiográfico, atendimento humanizado e aplicação das normas de proteção radiológica. Busco minha primeira vaga para contribuir com exames de qualidade e segurança do paciente.',
    formacao: [{ curso: 'Técnico em Radiologia', instituicao: 'UNITERP', situacao: 'concluido', fim: '2026-12', detalhes: 'Estágio supervisionado de 600 h incluído no curso.' }],
    experiencias: [
      { tipo: 'estagio', cargo: 'Estagiária em Radiologia', local: 'Hospital Santa Clara (exemplo)', setor: 'Diagnóstico por imagem e pronto-socorro', inicio: '2026-03', fim: '2026-11', atual: false, carga: '600 h', atividades: 'Auxiliei no posicionamento de pacientes para radiografias de tórax, coluna e membros, sob supervisão.\nApliquei medidas de proteção radiológica: colimação, avental plumbífero e orientação de acompanhantes.\nProcessei imagens digitais e enviei os exames ao PACS, conferindo a identificação do paciente.\nAcompanhei exames no leito com aparelho portátil na UTI.' },
      { tipo: 'pratica', cargo: 'Práticas de laboratório', local: 'UNITERP', setor: 'Laboratório de radiologia', inicio: '2025-08', fim: '2026-02', atual: false, carga: '', atividades: 'Simulei o posicionamento radiográfico em manequim e conferi a centralização com a professora.\nAnalisei a qualidade de imagens didáticas: exposição, contraste e artefatos.' },
      { tipo: 'emprego', cargo: 'Atendente', local: 'Farmácia Bem-Estar (exemplo)', setor: '', inicio: '2023-02', fim: '2025-07', atual: false, carga: '', atividades: 'Atendi clientes no balcão e por WhatsApp e registrei os pedidos no sistema.\nOrganizei o estoque de produtos e conferi as validades semanalmente.' },
    ],
    cursos: [
      { titulo: 'Proteção Radiológica', instituicao: 'Curso livre online', ano: '2026', carga: '40 h' },
      { titulo: 'Suporte Básico de Vida (BLS)', instituicao: 'Cruz Vermelha (exemplo)', ano: '2025', carga: '8 h' },
    ],
    tecnicas: ['Posicionamento radiográfico', 'Proteção radiológica (princípio ALARA)', 'Radiologia digital (CR e DR)', 'Sistemas PACS e RIS', 'Biossegurança (NR-32)', 'Atendimento humanizado ao paciente'],
    equipamentos: ['Raios X digital (DR)', 'Digitalizador CR', 'Aparelho portátil (leito)'],
    comportamentais: ['Comunicação clara com o paciente', 'Trabalho em equipe multiprofissional', 'Ética e sigilo profissional'],
    idiomas: [{ idioma: 'Inglês', nivel: 'Básico' }],
  });

  /* ---------------- Utilidades ---------------- */
  const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  function fmtMes(v) {
    if (!v) return '';
    const m = /^(\d{4})-(\d{2})/.exec(v);
    return m ? `${m[2]}/${m[1]}` : v;
  }
  const t = (v) => (typeof v === 'string' ? v.trim() : '');
  const lines = (v) => t(v).split('\n').map((l) => l.replace(/^[-•*]\s*/, '').trim()).filter(Boolean);
  function sortKey(e) { return e.atual ? '9999-99' : (e.fim || e.inicio || '0000'); }
  function fileBase(nome) {
    return (t(nome) || 'Meu').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9 ]/g, '').trim().split(/\s+/).join('_');
  }
  function setStatus(sel, msg) { const el = $(sel); if (el) el.textContent = msg; }
  async function copyText(text, statusSel, okMsg) {
    try { await navigator.clipboard.writeText(text); setStatus(statusSel, okMsg); }
    catch {
      const ta = h('textarea', { style: 'position:fixed;opacity:0' }); ta.value = text; dialog.append(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch { /* nada */ }
      ta.remove();
      setStatus(statusSel, ok ? okMsg : 'Não foi possível copiar automaticamente. Selecione o texto e copie.');
    }
  }

  /* ---------------- Montagem da folha ---------------- */
  function crtrLine(d) {
    if (d.area !== 'radiologia') return '';
    if (d.crtr === 'ativo') return t(d.crtrNumero) ? `Registro CRTR nº ${t(d.crtrNumero)}` : 'Registro ativo no CRTR';
    if (d.crtr === 'andamento') return 'Registro no CRTR em andamento';
    return '';
  }
  function contatos(d) {
    return [t(d.telefone), t(d.email), t(d.cidade), t(d.linkedin)].filter(Boolean);
  }
  function periodo(e) {
    const a = fmtMes(e.inicio), b = e.atual ? 'atual' : fmtMes(e.fim);
    return a && b ? `${a} – ${b}` : a ? `desde ${a}` : b;
  }
  function sections(d) {
    const out = {};
    if (t(d.resumo)) out.resumo = { title: 'Resumo profissional', body: [h('p', { text: t(d.resumo) })] };
    const forms = d.formacao.filter((f) => t(f.curso) || t(f.instituicao));
    if (forms.length) out.formacao = { title: 'Formação', body: forms.slice().sort((a, b) => sortKey(b).localeCompare(sortKey(a))).map((f) => h('div', { class: 's-item' },
      h('div', { class: 's-row' }, h('p', null, h('span', { class: 's-t', text: t(f.curso) || 'Curso' }), t(f.instituicao) ? ` — ${t(f.instituicao)}` : ''),
        f.fim ? h('span', { class: 's-d', text: (f.situacao === 'cursando' ? 'Previsão: ' : 'Conclusão: ') + fmtMes(f.fim) }) : null),
      t(f.detalhes) ? h('p', { class: 's-sub', text: t(f.detalhes) }) : null)) };
    const exp = (tipos) => d.experiencias.filter((e) => tipos.includes(e.tipo) && (t(e.cargo) || t(e.local) || t(e.atividades)))
      .sort((a, b) => sortKey(b).localeCompare(sortKey(a)))
      .map((e) => {
        const sub = [t(e.setor), t(e.carga) ? `${t(e.setor) ? 'carga' : 'Carga'} horária: ${t(e.carga)}` : ''].filter(Boolean).join(' · ');
        const items = lines(e.atividades);
        return h('div', { class: 's-item' },
          h('div', { class: 's-row' }, h('p', null, h('span', { class: 's-t', text: t(e.cargo) || TIPOS_EXP.find((x) => x[0] === e.tipo)[1] }), t(e.local) ? ` — ${t(e.local)}` : ''),
            periodo(e) ? h('span', { class: 's-d', text: periodo(e) }) : null),
          sub ? h('p', { class: 's-sub', text: sub }) : null,
          items.length ? h('ul', null, items.map((i) => h('li', { text: i }))) : null);
      });
    const est = exp(['estagio', 'pratica']);
    if (est.length) out.estagios = { title: d.area === 'radiologia' ? 'Estágios e práticas supervisionadas' : 'Estágios e práticas', body: est };
    const emp = exp(['emprego']);
    if (emp.length) out.experiencia = { title: 'Experiência profissional', body: emp };
    const vol = exp(['voluntario']);
    if (vol.length) out.projetos = { title: 'Projetos e voluntariado', body: vol };
    const cursos = d.cursos.filter((c) => t(c.titulo));
    if (cursos.length) out.cursos = { title: 'Cursos complementares', body: [h('ul', null, cursos.map((c) => h('li', { text: [t(c.titulo), t(c.instituicao), t(c.ano), t(c.carga)].filter(Boolean).join(' — ') })))] };
    const titles = TAG_TITLES[d.area] || TAG_TITLES.radiologia;
    const skillRows = ['tecnicas', 'equipamentos', 'comportamentais'].filter((k) => d[k].length).map((k) => ({ k, label: k === 'tecnicas' ? 'Técnicas' : k === 'equipamentos' ? (d.area === 'radiologia' ? 'Equipamentos' : 'Ferramentas') : 'Comportamentais', items: d[k], full: titles[k] }));
    if (skillRows.length) out.habilidades = { title: 'Habilidades', rows: skillRows, body: skillRows.map((r) => h('p', { class: 's-skill' }, h('b', { text: r.label + ': ' }), r.items.join(' · '))) };
    const idi = d.idiomas.filter((i) => t(i.idioma));
    if (idi.length) out.idiomas = { title: 'Idiomas', items: idi, body: [h('p', { text: idi.map((i) => `${t(i.idioma)}${i.nivel ? ' — ' + i.nivel : ''}`).join(' · ') })] };
    if (t(d.disponibilidade)) out.adicionais = { title: 'Informações adicionais', body: [h('p', { text: t(d.disponibilidade) })] };
    return out;
  }
  function order(d, s) {
    const temEmprego = s.experiencia && d.experiencias.some((e) => e.tipo === 'emprego' && d.area !== 'radiologia');
    const base = temEmprego ? ['resumo', 'experiencia', 'formacao', 'estagios', 'projetos'] : ['resumo', 'formacao', 'estagios', 'experiencia', 'projetos'];
    return [...base, 'cursos', 'habilidades', 'idiomas', 'adicionais'].filter((k) => s[k]);
  }
  function sec(s) { return h('section', { class: 's-sec' }, h('h2', { text: s.title }), s.body); }
  function headerBlock(d, withPhoto) {
    const foto = withPhoto && d.foto && d.mostrarFoto ? h('img', { class: 's-foto', src: d.foto, alt: '' }) : null;
    const reg = crtrLine(d);
    const ct = contatos(d);
    return h('div', { class: 's-top' },
      d.modelo === 'elegante' ? foto : null,
      h('div', { class: 's-id' },
        h('h1', { text: t(d.nome) || 'Seu nome completo', class: t(d.nome) ? null : 's-placeholder' }),
        t(d.cargo) ? h('p', { class: 's-cargo', text: t(d.cargo) }) : null,
        reg ? h('p', { class: 's-reg', text: reg }) : null,
        ct.length ? h('p', { class: 's-contato' }, ct.map((c) => h('span', { text: c }))) : h('p', { class: 's-contato s-placeholder', text: 'telefone • e-mail • cidade' })),
      d.modelo === 'moderno' ? foto : null);
  }
  function buildSheet(d) {
    const sheet = h('article', { class: `cvs t-${d.modelo}`, lang: 'pt-BR' });
    const dens = [[10.5, 1], [10, 0.85], [9.5, 0.72], [9, 0.6]][d.densidade] || [10.5, 1];
    sheet.style.setProperty('--fs', dens[0] + 'pt');
    sheet.style.setProperty('--k', dens[1]);
    sheet.style.setProperty('--a', d.modelo === 'ats' ? '#111' : d.cor);
    const s = sections(d);
    const keys = order(d, s);
    if (d.modelo === 'lateral') {
      const side = h('aside', { class: 's-side' });
      if (d.foto && d.mostrarFoto) side.append(h('img', { class: 's-foto', src: d.foto, alt: '' }));
      const ct = contatos(d);
      side.append(h('section', { class: 's-sec' }, h('h2', { text: 'Contato' }), ct.length ? ct.map((c) => h('p', { class: 's-line', text: c })) : h('p', { class: 's-line s-placeholder', text: 'telefone, e-mail e cidade' })));
      if (s.habilidades) for (const r of s.habilidades.rows) side.append(h('section', { class: 's-sec' }, h('h2', { text: r.label === 'Técnicas' ? 'Competências' : r.label }), h('ul', null, r.items.map((i) => h('li', { text: i })))));
      if (s.idiomas) side.append(h('section', { class: 's-sec' }, h('h2', { text: 'Idiomas' }), s.idiomas.items.map((i) => h('p', { class: 's-line', text: `${t(i.idioma)}${i.nivel ? ' — ' + i.nivel : ''}` }))));
      const main = h('div', { class: 's-main' });
      const reg = crtrLine(d);
      main.append(h('div', { class: 's-id' }, h('h1', { text: t(d.nome) || 'Seu nome completo', class: t(d.nome) ? null : 's-placeholder' }), t(d.cargo) ? h('p', { class: 's-cargo', text: t(d.cargo) }) : null, reg ? h('p', { class: 's-reg', text: reg }) : null));
      for (const k of keys) if (!['habilidades', 'idiomas'].includes(k)) main.append(sec(s[k]));
      main.firstChild.style.marginBottom = '5mm';
      sheet.append(side, main);
    } else {
      sheet.append(headerBlock(d, d.modelo !== 'ats'));
      for (const k of keys) sheet.append(sec(s[k]));
      if (!keys.length) sheet.append(h('section', { class: 's-sec' }, h('p', { class: 's-placeholder', text: 'Preencha as etapas ao lado e seu currículo aparece aqui.' })));
    }
    return sheet;
  }
  function plainText(d) {
    const s = sections(d);
    const out = [t(d.nome), t(d.cargo), crtrLine(d), contatos(d).join(' | ')].filter(Boolean);
    for (const k of order(d, s)) {
      out.push('', s[k].title.toUpperCase());
      const tmp = h('div', null, s[k].body);
      for (const el of tmp.querySelectorAll('p, li')) {
        if (el.closest('li') && el.tagName !== 'LI') continue;
        out.push((el.tagName === 'LI' ? '- ' : '') + el.textContent);
      }
    }
    return out.join('\n');
  }

  /* ---------------- Prévia ---------------- */
  const MM = 96 / 25.4;
  let zoom = false;
  function currentData() { return sample || state; }
  function renderPreview() {
    const d = currentData();
    const host = $('#cv-sheet-host');
    const sheet = buildSheet(d);
    host.replaceChildren(sheet);
    layoutPreview();
  }
  function measure(sheet) {
    const contentH = sheet.scrollHeight - 28 * MM; // tira as margens de cima e de baixo
    const pageH = 269 * MM;
    return { pages: Math.max(1, Math.ceil((contentH - 2) / pageH)), contentH, pageH };
  }
  function layoutPreview() {
    const stage = $('#cv-stage'), inner = $('#cv-stage-inner'), sheet = $('#cv-sheet-host .cvs');
    if (!sheet || !stage.clientWidth) return;
    const w = 210 * MM;
    const scale = zoom ? 1 : Math.min(1, (stage.clientWidth - 8) / w);
    sheet.style.transform = `scale(${scale})`;
    inner.style.width = w * scale + 'px';
    inner.style.height = sheet.offsetHeight * scale + 'px';
    const m = measure(sheet);
    const pb = $('#cv-pagebreak');
    pb.hidden = m.pages < 2;
    pb.style.top = (14 + 269) * MM * scale + 'px';
    const info = $('#cv-pageinfo');
    info.classList.toggle('over', m.pages > 1);
    info.textContent = m.pages > 1 ? `Passou de 1 página (${m.pages} páginas). Use “Ajustar a 1 página” ou corte itens antigos.` : 'Cabe em 1 página.';
    lastPages = m.pages;
  }
  let lastPages = 1;
  function fitOnePage() {
    const d = currentData();
    const host = $('#cv-sheet-host');
    let fits = false;
    for (let dd = 0; dd < 4; dd++) {
      d.densidade = dd;
      const sheet = buildSheet(d);
      sheet.style.position = 'absolute'; sheet.style.visibility = 'hidden';
      host.append(sheet);
      fits = measure(sheet).pages === 1;
      sheet.remove();
      if (fits) break;
    }
    changed();
    if (!sample) setStatus('#cv-print-status', !fits ? 'Mesmo com letra menor passou de 1 página. Deixe só as experiências mais importantes ou encurte frases.' : '');
  }

  /* ---------------- Formulário ---------------- */
  const STEPS = [['dados', 'Dados'], ['resumo', 'Resumo'], ['formacao', 'Formação'], ['experiencia', 'Experiência'], ['cursos', 'Cursos'], ['habilidades', 'Habilidades'], ['revisar', 'Revisar e baixar']];
  let step = 0;
  function stepDone(id) {
    const d = state;
    return {
      dados: t(d.nome) && t(d.cargo) && (t(d.telefone) || t(d.email)),
      resumo: t(d.resumo).length >= 100,
      formacao: d.formacao.some((f) => t(f.curso)),
      experiencia: d.experiencias.some((e) => lines(e.atividades).length >= 2),
      cursos: d.cursos.some((c) => t(c.titulo)),
      habilidades: d.tecnicas.length + d.equipamentos.length + d.comportamentais.length >= 5,
      revisar: false,
    }[id];
  }
  function renderSteps() {
    const nav = $('#cv-steps');
    nav.replaceChildren(...STEPS.map(([id, label], i) => h('button', {
      type: 'button', class: stepDone(id) ? 'done' : null, 'aria-current': i === step ? 'step' : null,
      onclick: () => goStep(i),
    }, h('span', { class: 'n', text: stepDone(id) ? '✓' : String(i + 1) }), label)));
  }
  function goStep(i) {
    step = Math.max(0, Math.min(STEPS.length - 1, i));
    $$('.cv-step').forEach((el) => { el.hidden = el.dataset.step !== STEPS[step][0]; });
    $('#cv-prev').hidden = step === 0;
    $('#cv-next').hidden = step === STEPS.length - 1;
    $('#cv-stepcount').textContent = `Etapa ${step + 1} de ${STEPS.length}`;
    $('#cv-form').scrollTop = 0;
    renderSteps();
    if (STEPS[step][0] === 'revisar') renderReview();
  }
  function getPath(path) { return path.split('.').reduce((o, k) => (o ? o[k] : undefined), state); }
  function setPath(path, v) { const ks = path.split('.'); const last = ks.pop(); ks.reduce((o, k) => o[k], state)[last] = v; }
  function fillForm() {
    for (const el of $$('[data-k]')) {
      const v = getPath(el.dataset.k);
      if (el.type === 'radio') el.checked = el.value === v;
      else if (el.type === 'checkbox') el.checked = !!v;
      else el.value = v == null ? '' : v;
    }
    renderPhoto();
    renderArea();
    renderLists();
    renderTags();
    renderModels();
  }
  function renderArea() {
    const rad = isRad();
    $$('[data-only="radiologia"]').forEach((el) => { el.hidden = !rad; });
    $('#cv-crtr-num-wrap').hidden = !rad || state.crtr !== 'ativo';
    const cargos = rad ? ['Técnica em Radiologia', 'Técnico em Radiologia', 'Estágio em Radiologia', 'Técnico(a) em Radiologia – Tomografia', 'Técnico(a) em Mamografia', 'Técnico(a) em Densitometria Óssea'] : ['Auxiliar administrativo', 'Recepcionista', 'Atendente', 'Jovem aprendiz', 'Vendedor(a)'];
    $('#cv-cargos').replaceChildren(...cargos.map((c) => h('option', { value: c })));
    $('#cv-cargo').placeholder = rad ? 'Ex.: Técnica em Radiologia' : 'Ex.: Auxiliar administrativo';
    $('#cv-exp-hint').textContent = rad
      ? 'Separe o estágio em serviço (hospital ou clínica) das práticas de laboratório. Use uma linha por atividade, começando com um verbo no passado: “Auxiliei”, “Posicionei”, “Orientei”. Emprego em outra área também conta.'
      : 'Inclua empregos, estágios, projetos e voluntariado. Use uma linha por atividade, começando com um verbo no passado: “Atendi”, “Organizei”, “Conferi”.';
    $('#cv-exp-add').replaceChildren(...TIPOS_EXP.filter(([id]) => rad || id !== 'pratica').map(([id, label]) => h('button', { type: 'button', class: 'cv-btn cv-btn-soft', onclick: () => addItem('experiencias', { tipo: id }) }, '+ ' + label)));
    $('#cv-resumo-exemplos').replaceChildren(...resumoExemplos().map(([titulo, texto]) => h('button', {
      type: 'button', class: 'cv-example', onclick: () => {
        if (t(state.resumo) && !confirmReplace()) return;
        state.resumo = texto; $('#cv-resumo').value = texto; changed(); $('#cv-resumo').focus();
      },
    }, h('b', { text: titulo }), texto)));
    $('#cv-sug-cursos').replaceChildren(...(CURSOS_SUG[state.area] || []).map((c) => h('button', { type: 'button', class: 'cv-chip', onclick: () => addItem('cursos', { titulo: c }) }, '+ ' + c)));
  }
  let replaceArmed = 0;
  function confirmReplace() {
    // Substituir um texto já escrito pede um segundo clique em até 4 segundos.
    if (Date.now() - replaceArmed < 4000) { replaceArmed = 0; return true; }
    replaceArmed = Date.now();
    setStatus('#cv-resumo-count', 'Isso troca o seu texto. Clique de novo no modelo para confirmar.');
    return false;
  }
  function fieldInput(list, i, f, label, attrs = {}) {
    const id = `cv-${list}-${i}-${f}`;
    const v = state[list][i][f] ?? '';
    let ctl;
    if (attrs.options) {
      ctl = h('select', { id, 'data-list': list, 'data-i': i, 'data-f': f }, attrs.options.map(([val, lab]) => h('option', { value: val, text: lab })));
      ctl.value = v;
    } else if (attrs.textarea) {
      ctl = h('textarea', { id, 'data-list': list, 'data-i': i, 'data-f': f, rows: attrs.rows || 4, maxlength: attrs.max || 900, placeholder: attrs.ph });
      ctl.value = v;
    } else {
      ctl = h('input', { id, 'data-list': list, 'data-i': i, 'data-f': f, type: attrs.type || 'text', maxlength: attrs.max || 120, placeholder: attrs.ph, inputmode: attrs.inputmode });
      ctl.value = v;
    }
    return h('div', { class: 'cv-f' + (attrs.span ? ' cv-span' : '') }, h('label', { for: id, text: label }), ctl);
  }
  function itemShell(list, i, title, ...body) {
    return h('div', { class: 'cv-item' },
      h('div', { class: 'cv-item-head' }, h('strong', { text: title }),
        h('button', { type: 'button', class: 'cv-iconbtn', title: 'Subir', 'aria-label': 'Subir', onclick: () => moveItem(list, i, -1) }, '↑'),
        h('button', { type: 'button', class: 'cv-iconbtn', title: 'Descer', 'aria-label': 'Descer', onclick: () => moveItem(list, i, 1) }, '↓'),
        h('button', { type: 'button', class: 'cv-iconbtn del', title: 'Remover', 'aria-label': 'Remover', onclick: () => removeItem(list, i) }, '✕')),
      h('div', { class: 'cv-grid' }, ...body));
  }
  function renderLists() {
    const F = $('#cv-list-formacao');
    F.replaceChildren(...(state.formacao.length ? state.formacao.map((f, i) => itemShell('formacao', i, t(f.curso) || 'Nova formação',
      fieldInput('formacao', i, 'curso', 'Curso', { span: true, ph: isRad() ? 'Ex.: Técnico em Radiologia' : 'Ex.: Ensino Médio' }),
      fieldInput('formacao', i, 'instituicao', 'Instituição', { span: true, ph: 'Ex.: UNITERP' }),
      fieldInput('formacao', i, 'situacao', 'Situação', { options: [['concluido', 'Concluído'], ['cursando', 'Cursando']] }),
      fieldInput('formacao', i, 'fim', f.situacao === 'cursando' ? 'Previsão de conclusão' : 'Mês de conclusão', { type: 'month', ph: 'aaaa-mm' }),
      fieldInput('formacao', i, 'detalhes', 'Detalhe (opcional)', { span: true, max: 200, ph: 'Ex.: estágio supervisionado de 600 h; TCC sobre proteção radiológica' }))) : [h('p', { class: 'cv-empty', text: 'Nenhuma formação ainda. Comece pelo curso técnico.' })]));

    const E = $('#cv-list-experiencias');
    E.replaceChildren(...(state.experiencias.length ? state.experiencias.map((e, i) => {
      const tipoLabel = (TIPOS_EXP.find((x) => x[0] === e.tipo) || TIPOS_EXP[0])[1];
      const ex = EXEMPLOS[e.tipo] || [];
      const atividadesId = `cv-experiencias-${i}-atividades`;
      const addLine = (text, cursorEnd) => {
        const ta = $('#' + atividadesId);
        const cur = ta.value.replace(/\s+$/, '');
        ta.value = (cur ? cur + '\n' : '') + text;
        state.experiencias[i].atividades = ta.value;
        changed();
        ta.focus();
        if (cursorEnd) ta.setSelectionRange(ta.value.length, ta.value.length);
      };
      return itemShell('experiencias', i, `${tipoLabel}${t(e.local) ? ' · ' + t(e.local) : ''}`,
        fieldInput('experiencias', i, 'tipo', 'Tipo', { options: TIPOS_EXP.filter(([id]) => isRad() || id !== 'pratica' || e.tipo === 'pratica'), span: true }),
        fieldInput('experiencias', i, 'cargo', e.tipo === 'estagio' ? 'Função no estágio' : e.tipo === 'pratica' ? 'Nome da atividade' : 'Cargo ou função', { ph: e.tipo === 'estagio' ? 'Ex.: Estagiária em Radiologia' : e.tipo === 'pratica' ? 'Ex.: Práticas de laboratório' : 'Ex.: Atendente' }),
        fieldInput('experiencias', i, 'local', e.tipo === 'pratica' ? 'Escola' : 'Empresa, hospital ou clínica', { ph: e.tipo === 'pratica' ? 'Ex.: UNITERP' : 'Ex.: Hospital Santa Clara' }),
        fieldInput('experiencias', i, 'setor', 'Setor (opcional)', { ph: 'Ex.: Diagnóstico por imagem, UTI' }),
        fieldInput('experiencias', i, 'carga', 'Carga horária (opcional)', { ph: 'Ex.: 600 h', max: 30 }),
        fieldInput('experiencias', i, 'inicio', 'Início', { type: 'month' }),
        h('div', { class: 'cv-f' }, fieldInput('experiencias', i, 'fim', 'Fim', { type: 'month' }),
          h('label', { class: 'cv-check' }, Object.assign(h('input', { type: 'checkbox', 'data-list': 'experiencias', 'data-i': i, 'data-f': 'atual' }), { checked: !!e.atual }), 'Ainda estou aqui')),
        fieldInput('experiencias', i, 'atividades', 'O que você fez (uma atividade por linha)', { textarea: true, span: true, rows: 5, ph: 'Verbo + atividade + contexto. Ex.: Auxiliei no posicionamento de pacientes para radiografias de tórax, sob supervisão.' }),
        h('div', { class: 'cv-span' },
          h('p', { class: 'cv-mini', text: 'Comece a linha com um verbo:' }),
          h('div', { class: 'cv-chips' }, VERBOS.map((v) => h('button', { type: 'button', class: 'cv-chip verb', onclick: () => addLine(v + ' ', true) }, v))),
          ex.length ? h('p', { class: 'cv-mini', text: 'Exemplos (adicione só o que você realmente fez):' }) : null,
          ex.length ? h('div', { class: 'cv-chips' }, ex.map((x) => h('button', { type: 'button', class: 'cv-chip', onclick: () => addLine(x) }, '+ ' + x))) : null));
    }) : [h('p', { class: 'cv-empty', text: isRad() ? 'Nenhum item ainda. Comece pelo estágio supervisionado.' : 'Nenhum item ainda.' })]));

    const C = $('#cv-list-cursos');
    C.replaceChildren(...(state.cursos.length ? state.cursos.map((c, i) => itemShell('cursos', i, t(c.titulo) || 'Novo curso',
      fieldInput('cursos', i, 'titulo', 'Nome do curso', { span: true }),
      fieldInput('cursos', i, 'instituicao', 'Instituição'),
      fieldInput('cursos', i, 'ano', 'Ano', { max: 10, inputmode: 'numeric', ph: '2026' }),
      fieldInput('cursos', i, 'carga', 'Carga horária', { max: 20, ph: 'Ex.: 40 h' }))) : [h('p', { class: 'cv-empty', text: 'Nenhum curso ainda. Veja as sugestões abaixo.' })]));

    const I = $('#cv-list-idiomas');
    I.replaceChildren(...(state.idiomas.length ? state.idiomas.map((x, i) => itemShell('idiomas', i, t(x.idioma) || 'Novo idioma',
      fieldInput('idiomas', i, 'idioma', 'Idioma', { ph: 'Ex.: Inglês' }),
      fieldInput('idiomas', i, 'nivel', 'Nível', { options: [['Básico', 'Básico'], ['Intermediário', 'Intermediário'], ['Avançado', 'Avançado'], ['Fluente', 'Fluente']] }))) : [h('p', { class: 'cv-empty', text: 'Não precisa listar português. Inclua outro idioma só se souber pelo menos o básico.' })]));
  }
  const NEW = {
    formacao: () => ({ curso: '', instituicao: '', situacao: 'concluido', fim: '', detalhes: '' }),
    experiencias: () => ({ tipo: 'estagio', cargo: '', local: '', setor: '', inicio: '', fim: '', atual: false, carga: '', atividades: '' }),
    cursos: () => ({ titulo: '', instituicao: '', ano: '', carga: '' }),
    idiomas: () => ({ idioma: '', nivel: 'Básico' }),
  };
  function addItem(list, preset = {}) {
    if (list === 'cursos' && preset.titulo && state.cursos.some((c) => t(c.titulo).toLowerCase() === preset.titulo.toLowerCase())) return;
    state[list].push({ ...NEW[list](), ...preset });
    renderLists(); changed();
    const items = $(`#cv-list-${list}`).querySelectorAll('.cv-item');
    const last = items[items.length - 1];
    if (last) { last.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); const first = last.querySelector('input:not([type=checkbox]),textarea'); if (first && !preset.titulo) first.focus({ preventScroll: true }); }
  }
  function moveItem(list, i, dir) {
    const j = i + dir; const arr = state[list];
    if (j < 0 || j >= arr.length) return;
    [arr[i], arr[j]] = [arr[j], arr[i]];
    renderLists(); changed();
  }
  let removeArmed = '';
  function removeItem(list, i) {
    const key = list + i;
    const filled = Object.values(state[list][i]).some((v) => typeof v === 'string' && v.trim() && !['concluido', 'estagio', 'Básico'].includes(v));
    if (filled && removeArmed !== key) {
      removeArmed = key;
      const btn = $(`#cv-list-${list}`).querySelectorAll('.cv-item')[i].querySelector('.del');
      btn.textContent = 'Remover?'; btn.style.width = 'auto'; btn.style.padding = '0 8px';
      setTimeout(() => { if (removeArmed === key) { removeArmed = ''; renderLists(); } }, 3500);
      return;
    }
    removeArmed = '';
    state[list].splice(i, 1);
    renderLists(); changed();
  }
  function renderTags() {
    for (const box of $$('[data-tags]')) {
      const k = box.dataset.tags;
      const sug = (TAGS[state.area] || TAGS.radiologia)[k];
      const chosen = state[k];
      const extras = chosen.filter((c) => !sug.includes(c));
      const toggle = (v) => { const idx = state[k].indexOf(v); if (idx >= 0) state[k].splice(idx, 1); else state[k].push(v); renderTags(); changed(); };
      const inputId = `cv-tag-${k}`;
      const add = () => { const inp = $('#' + inputId); const v = inp.value.trim(); if (v && !state[k].includes(v)) { state[k].push(v); renderTags(); changed(); $('#' + inputId).focus(); } else inp.value = ''; };
      box.replaceChildren(
        h('h4', { text: (TAG_TITLES[state.area] || TAG_TITLES.radiologia)[k] }),
        h('div', { class: 'cv-chips' }, [...sug, ...extras].map((v) => h('button', { type: 'button', class: 'cv-chip' + (chosen.includes(v) ? ' on' : ''), 'aria-pressed': chosen.includes(v) ? 'true' : 'false', onclick: () => toggle(v) }, (chosen.includes(v) ? '✓ ' : '+ ') + v))),
        h('div', { class: 'cv-tagadd' },
          h('input', { id: inputId, maxlength: 60, placeholder: 'Escrever outra e tocar em Adicionar', 'aria-label': 'Adicionar outra ' + (TAG_TITLES[state.area] || TAG_TITLES.radiologia)[k].toLowerCase(), onkeydown: (ev) => { if (ev.key === 'Enter') { ev.preventDefault(); add(); } } }),
          h('button', { type: 'button', class: 'cv-btn cv-btn-soft cv-sm', onclick: add }, 'Adicionar')));
    }
  }
  function renderModels() {
    $('#cv-models').replaceChildren(...MODELOS.map((m) => {
      const b = h('button', { type: 'button', class: 'cv-model', role: 'radio', 'aria-checked': state.modelo === m.id ? 'true' : 'false', title: m.nota, onclick: () => { state.modelo = m.id; if (sample) sample.modelo = m.id; renderModels(); changed(); } });
      b.innerHTML = THUMBS[m.id];
      b.append(m.nome);
      return b;
    }));
    $('#cv-colors').replaceChildren(...CORES.map(([c, nome]) => h('button', { type: 'button', class: 'cv-color', role: 'radio', 'aria-checked': state.cor === c ? 'true' : 'false', 'aria-label': nome, title: state.modelo === 'ats' ? 'O Clássico (ATS) é sempre preto e branco' : nome, disabled: state.modelo === 'ats', style: `background:${c}`, onclick: () => { state.cor = c; if (sample) sample.cor = c; renderModels(); changed(); } })));
    $('#cv-modelnote').textContent = (MODELOS.find((m) => m.id === state.modelo) || MODELOS[0]).nota;
  }
  function renderPhoto() {
    const box = $('#cv-photo-box');
    box.style.backgroundImage = state.foto ? `url("${state.foto}")` : '';
    box.textContent = state.foto ? '' : 'sem foto';
    $('#cv-foto-remover').hidden = !state.foto;
  }

  /* ---------------- Revisão e pontuação ---------------- */
  function score(d) {
    const parts = [
      [8, !!t(d.nome)], [8, !!t(d.cargo)], [6, !!t(d.telefone)], [6, !!t(d.email)], [4, !!t(d.cidade)], [3, !!t(d.linkedin)],
      [12, t(d.resumo).length >= 100], [12, d.formacao.some((f) => t(f.curso) && t(f.instituicao))],
      [16, d.experiencias.some((e) => lines(e.atividades).length >= 2)], [6, d.cursos.some((c) => t(c.titulo))],
      [10, d.tecnicas.length + d.equipamentos.length + d.comportamentais.length >= 5], [4, d.idiomas.some((i) => t(i.idioma))],
    ];
    if (d.area === 'radiologia') parts.push([5, !!d.crtr]);
    const total = parts.reduce((a, [w]) => a + w, 0);
    return Math.round(parts.reduce((a, [w, ok]) => a + (ok ? w : 0), 0) / total * 100);
  }
  const SEM_VERBO = /^(respons[aá]vel|atividades?|fun[cç][aã]o|fun[cç][oõ]es|aux[ií]lio|ajuda|tarefas?|atendimento|organiza[cç][aã]o|realiza[cç][aã]o)\b|^\S+(ar|er|ir)\b/i;
  function checks(d) {
    const out = []; // [nível, texto, etapa]
    const add = (lvl, text, go) => out.push([lvl, text, go]);
    if (!t(d.nome)) add('err', 'Preencha seu nome completo.', 0);
    else if (t(d.nome) === t(d.nome).toUpperCase() && /[A-Z]/.test(d.nome)) add('warn', 'Escreva o nome só com as iniciais maiúsculas, por exemplo “Marina Ribeiro”.', 0);
    if (!t(d.cargo)) add('err', 'Escreva a vaga ou o cargo que você procura. Use o mesmo nome do anúncio.', 0);
    if (!t(d.telefone) && !t(d.email)) add('err', 'Coloque pelo menos um contato: telefone com DDD e e-mail.', 0);
    if (t(d.email) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t(d.email))) add('err', 'O e-mail parece incompleto. Confira se tem “@” e o final, como “.com”.', 0);
    if (t(d.telefone) && t(d.telefone).replace(/\D/g, '').length < 10) add('warn', 'Inclua o DDD no telefone, por exemplo (17) 99999-9999.', 0);
    if (!t(d.cidade)) add('tip', 'Informe cidade e estado. Recrutadores costumam filtrar candidatos pela região.', 0);
    // Dados que não devem estar no currículo
    const texto = [d.nome, d.cargo, d.cidade, d.resumo, d.disponibilidade, ...d.formacao.map((f) => f.detalhes), ...d.experiencias.map((e) => [e.cargo, e.local, e.setor, e.atividades].join(' ')), ...d.cursos.map((c) => c.titulo)].join(' \n ');
    if (/\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/.test(texto)) add('err', 'Parece haver um número de CPF. Tire do currículo: a empresa pede documentos só na contratação.', 1);
    if (/\bRG\b|registro geral/.test(texto)) add('err', 'Tire o RG do currículo. Documentos pessoais só são pedidos na contratação.', 1);
    if (/estado civil|\bsolteir[oa]\b|\bcasad[oa]\b|divorciad[oa]|\bvi[uú]v[oa]\b/i.test(texto)) add('err', 'Retire o estado civil. Não é informação profissional e pode gerar julgamentos que não têm a ver com a vaga.', 1);
    if (/\bfilhos?\b|data de nascimento|nascid[oa] em|\b\d{2}\s*anos de idade|\bidade\b/i.test(texto)) add('err', 'Idade, data de nascimento e filhos não entram no currículo.', 1);
    if (/religi[aã]o|\bcat[oó]lic[oa]|evang[eé]lic[oa]|esp[ií]rita/i.test(texto)) add('err', 'Religião não entra no currículo.', 1);
    if (/\b(rua|avenida|travessa)\s+\w|\bcep\b|\b\d{5}-\d{3}\b/i.test(texto)) add('warn', 'Endereço completo não é necessário. Basta cidade e estado.', 0);
    // Resumo
    const r = t(d.resumo);
    if (!r) add('warn', 'Escreva um resumo profissional de 2 a 4 frases. Há modelos prontos para começar.', 1);
    else if (r.length < 100) add('warn', 'Seu resumo está curto. Conte o que você já fez e o que procura.', 1);
    else if (r.length > 600) add('warn', 'Seu resumo está longo. Deixe em até 4 frases.', 1);
    if (/\[|\]/.test(r)) add('err', 'Há trechos entre colchetes no resumo, como “[mês/ano]”. Troque pelos seus dados.', 1);
    if (/\bformad[oa]\b/i.test(r) && d.formacao.length && d.formacao.every((f) => f.situacao === 'cursando')) add('warn', 'O resumo diz “formada/formado”, mas a formação está como “Cursando”. Deixe as duas informações iguais.', 1);
    if (/proativ|din[aâ]mic|esfor[cç]ad|focad[oa]|determinad[oa]/i.test(r)) add('tip', 'Palavras como “proativa” ou “dinâmica” convencem pouco sozinhas. Troque por um fato, por exemplo uma atividade do estágio.', 1);
    // Formação
    if (!d.formacao.some((f) => t(f.curso))) add('err', 'Adicione sua formação, com curso, instituição e conclusão ou previsão.', 2);
    else if (d.formacao.some((f) => t(f.curso) && !f.fim)) add('warn', 'Informe o mês de conclusão ou a previsão em cada formação.', 2);
    // Experiência
    const exps = d.experiencias.filter((e) => t(e.cargo) || t(e.local) || t(e.atividades));
    if (!exps.length) add('err', isRad() ? 'Adicione seu estágio supervisionado. Ele é a parte mais importante do currículo de quem está se formando.' : 'Adicione pelo menos uma experiência, estágio ou projeto.', 3);
    else {
      if (isRad() && !exps.some((e) => e.tipo === 'estagio')) add('warn', 'Ainda não há estágio supervisionado. Se você fez estágio, registre hospital ou clínica, setor, período e carga horária.', 3);
      if (exps.some((e) => !e.inicio && !e.fim && !e.atual)) add('warn', 'Coloque o período (início e fim) em cada experiência.', 3);
      if (exps.some((e) => !t(e.local))) add('warn', 'Informe o nome da empresa, hospital, clínica ou escola em cada experiência.', 3);
      if (exps.some((e) => lines(e.atividades).length < 2)) add('tip', 'Descreva de 2 a 4 atividades em cada experiência.', 3);
      const all = exps.flatMap((e) => lines(e.atividades));
      const semVerbo = all.filter((l) => SEM_VERBO.test(l));
      if (semVerbo.length) add('tip', `Comece as atividades com um verbo no passado. Em vez de “${semVerbo[0].slice(0, 40)}…”, escreva algo como “Auxiliei…”, “Organizei…”.`, 3);
      if (all.some((l) => l.length > 220)) add('tip', 'Algumas atividades estão longas. Deixe cada uma em até duas linhas.', 3);
    }
    // Habilidades e área
    const nSkills = d.tecnicas.length + d.equipamentos.length + d.comportamentais.length;
    if (nSkills < 5) add('warn', 'Marque pelo menos 5 habilidades. Os sistemas de vagas procuram essas palavras.', 5);
    if (nSkills > 22) add('tip', 'Há muitas habilidades. Deixe as que você domina melhor e que a vaga pede.', 5);
    if (isRad()) {
      if (!d.tecnicas.some((x) => /prote[cç][aã]o radiol/i.test(x))) add('tip', 'Proteção radiológica é muito pedida nas vagas. Se você domina, marque em Habilidades.', 5);
      if (!d.equipamentos.length) add('tip', 'Diga quais equipamentos você já operou ou acompanhou no estágio, por exemplo raios X digital ou aparelho portátil.', 5);
      if (!d.crtr) add('tip', 'Informe sua situação no CRTR. Muitas vagas pedem registro ativo. Se o pedido está em andamento, diga isso.', 0);
      if (d.crtr === 'ativo' && !t(d.crtrNumero)) add('warn', 'Você marcou registro ativo no CRTR. Coloque o número e a região.', 0);
    }
    // Foto e formato
    if (d.foto && d.mostrarFoto && d.modelo === 'ats') add('tip', 'O modelo Clássico (ATS) não mostra foto. Se quiser foto, use Moderno, Elegante ou Duas colunas.', 6);
    if (d.modelo === 'lateral') add('tip', 'Para cadastrar em sites de vagas, baixe também a versão Clássico (ATS). Alguns sistemas leem duas colunas fora de ordem.', 6);
    if (lastPages > 1) add('warn', `O currículo ocupa ${lastPages} páginas. Para quem está começando, o ideal é 1 página. Toque em “Ajustar a 1 página”.`, 6);
    return out;
  }
  function renderScore() {
    const s = score(state);
    for (const [ring, num] of [['#cv-ring', '#cv-ring-num'], ['#cv-ring2', '#cv-ring2-num']]) {
      const el = $(ring); el.style.setProperty('--p', s); el.style.setProperty('--c', s >= 85 ? '#1d7347' : s >= 55 ? '#5b3a8c' : '#b06a00');
      $(num).textContent = s + '%';
    }
    const label = s >= 90 ? 'Excelente' : s >= 70 ? 'Muito bom' : s >= 40 ? 'Quase lá' : 'Começando';
    $('#cv-ring-label').textContent = label;
    $('#cv-score-title').textContent = `Currículo ${s}% completo · ${label}`;
  }
  function renderReview() {
    const list = checks(state);
    const ul = $('#cv-checks');
    const order = { err: 0, warn: 1, tip: 2 };
    list.sort((a, b) => order[a[0]] - order[b[0]]);
    ul.replaceChildren(...(list.length ? list.map(([lvl, text, go]) => h('li', { class: lvl }, h('span', { text }), go !== 6 ? h('button', { type: 'button', class: 'cv-btn cv-btn-ghost cv-sm', onclick: () => goStep(go) }, 'Corrigir') : null))
      : [h('li', null, h('span', { text: 'Tudo certo! Releia com calma, confira datas e ortografia, e baixe seu PDF.' }))]));
    const errs = list.filter((x) => x[0] === 'err').length;
    $('#cv-score-sub').textContent = errs ? `Há ${errs} ${errs > 1 ? 'pontos importantes' : 'ponto importante'} para corrigir antes de enviar.` : 'Nenhum erro grave. Veja as sugestões para deixar ainda melhor.';
  }

  /* ---------------- Carta e LinkedIn ---------------- */
  function dataExtenso() {
    const d = new Date();
    const meses = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
    return `${d.getDate()} de ${meses[d.getMonth()]} de ${d.getFullYear()}`;
  }
  function gerarCarta() {
    const d = state, c = d.carta;
    const vaga = t(c.vaga) || t(d.cargo) || '[nome da vaga]';
    const empresa = t(c.empresa) || '[nome da empresa]';
    const f = d.formacao.find((x) => t(x.curso));
    const cidade = t(d.cidade).split(',')[0];
    let formacao = '';
    if (f) formacao = f.situacao === 'cursando'
      ? `Estou concluindo o curso ${t(f.curso)}${t(f.instituicao) ? ' (' + t(f.instituicao) + ')' : ''}${f.fim ? ', com previsão de conclusão em ' + fmtMes(f.fim) : ''}.`
      : `Concluí o curso ${t(f.curso)}${t(f.instituicao) ? ' (' + t(f.instituicao) + ')' : ''}${f.fim ? ' em ' + fmtMes(f.fim) : ''}.`;
    let destaque = t(c.destaque);
    if (!destaque) {
      const e = d.experiencias.find((x) => x.tipo === 'estagio' && lines(x.atividades).length) || d.experiencias.find((x) => lines(x.atividades).length);
      if (e) {
        const acts = lines(e.atividades).slice(0, 2).map((a) => a.replace(/\.$/, ''));
        const onde = e.tipo === 'estagio' ? `No estágio supervisionado${t(e.local) ? ' realizado em ' + t(e.local) : ''}` : e.tipo === 'pratica' ? 'Nas práticas de laboratório' : `Na minha experiência${t(e.cargo) ? ' como ' + t(e.cargo).toLowerCase() : ''}${t(e.local) ? ' em ' + t(e.local) : ''}`;
        destaque = `${onde}, ${acts.map((a) => a.charAt(0).toLowerCase() + a.slice(1)).join('. Também ').replace(/\. Também (.)/, (m, c) => '. Também ' + c)}.`;
      }
    }
    const skills = d.tecnicas.slice(0, 3);
    const p = [
      `${cidade ? cidade + ', ' : ''}${dataExtenso()}`,
      '',
      t(c.destinatario) || 'À equipe de Recrutamento e Seleção',
      empresa,
      '',
      `Assunto: candidatura à vaga de ${vaga}`,
      '',
      'Prezados(as),',
      '',
      `Meu nome é ${t(d.nome) || '[seu nome]'} e venho apresentar minha candidatura à vaga de ${vaga}${t(c.canal) ? ', divulgada ' + t(c.canal) : ''}. ${formacao}`.trim(),
      '',
    ];
    const lower1 = (s) => s.charAt(0).toLowerCase() + s.slice(1);
    if (destaque) p.push(destaque + (skills.length ? ` Trago conhecimento em ${skills.map(lower1).join(', ').replace(/, ([^,]*)$/, ' e $1')}.` : ''), '');
    if (t(c.motivo)) p.push(`Tenho interesse nesta instituição porque ${lower1(t(c.motivo)).replace(/\.$/, '')}.`, '');
    p.push('Envio meu currículo em anexo e fico à disposição para uma entrevista. Agradeço a atenção.', '', 'Atenciosamente,', '', t(d.nome) || '[seu nome]', [t(d.telefone), t(d.email)].filter(Boolean).join(' · '));
    return p.join('\n');
  }
  function renderCartaExtras() {
    $('#cv-c-assunto').textContent = `Candidatura – ${t(state.carta.vaga) || t(state.cargo) || 'nome da vaga'} – ${t(state.nome) || 'seu nome'}`;
  }
  function renderLinkedin() {
    const base = t(state.cargo) || (isRad() ? `${g('Técnica', 'Técnico', 'Profissional técnico')} em Radiologia` : 'Profissional');
    const top = state.tecnicas.slice(0, 3).map((x) => x.replace(/\s*\(.*\)/, ''));
    $('#cv-li-titulo').textContent = [base, ...top].join(' | ');
    const f = state.formacao.find((x) => t(x.curso));
    const parts = [t(state.resumo) || 'Escreva seu resumo profissional na etapa 2 do currículo e ele aparece aqui.'];
    if (state.tecnicas.length) parts.push('Competências: ' + state.tecnicas.join(', ') + '.');
    if (state.equipamentos.length) parts.push((isRad() ? 'Equipamentos: ' : 'Ferramentas: ') + state.equipamentos.join(', ') + '.');
    if (f) parts.push(`Formação: ${t(f.curso)}${t(f.instituicao) ? ' – ' + t(f.instituicao) : ''}.`);
    parts.push('Aberto a oportunidades. Contato pelo LinkedIn' + (t(state.email) ? ' ou ' + t(state.email) : '') + '.');
    $('#cv-li-sobre').textContent = parts.join('\n\n');
  }

  /* ---------------- PDF ---------------- */
  function printSheet(sheet, title) {
    let root = document.getElementById('cv-print-root');
    if (!root) { root = document.createElement('div'); root.id = 'cv-print-root'; document.body.append(root); }
    root.replaceChildren(sheet);
    document.body.classList.add('cv-printing');
    const oldTitle = document.title;
    document.title = title;
    const restore = () => { document.title = oldTitle; window.removeEventListener('afterprint', restore); };
    window.addEventListener('afterprint', restore);
    setTimeout(() => { try { window.print(); } catch { /* nada */ } }, 60);
  }
  function printResume() {
    if (sample) { setStatus('#cv-print-status', 'Você está vendo o exemplo. Volte ao seu currículo para baixar o PDF.'); return; }
    if (!t(state.nome)) { goStep(0); $('#cv-nome').focus(); setStatus('#cv-print-status', 'Preencha seu nome antes de baixar.'); return; }
    setStatus('#cv-print-status', 'Na janela que abriu, escolha “Salvar como PDF”. Nome sugerido: ' + fileBase(state.nome) + '_Curriculo.pdf');
    printSheet(buildSheet(state), fileBase(state.nome) + '_Curriculo');
  }
  function printLetter() {
    const texto = t(state.carta.texto);
    if (!texto) { setStatus('#cv-c-status', 'Gere ou escreva a carta antes de baixar.'); return; }
    const d = { ...state, modelo: state.modelo === 'lateral' ? 'moderno' : state.modelo };
    const sheet = h('article', { class: `cvs t-${d.modelo} t-carta`, lang: 'pt-BR' });
    sheet.style.setProperty('--a', d.modelo === 'ats' ? '#111' : d.cor);
    sheet.append(headerBlock(d, false), h('div', { class: 's-carta', text: texto }));
    setStatus('#cv-c-status', 'Na janela que abriu, escolha “Salvar como PDF”.');
    printSheet(sheet, fileBase(state.nome) + '_Carta_de_Apresentacao');
  }

  /* ---------------- Atualização geral ---------------- */
  let raf = 0;
  function changed() {
    save();
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      renderPreview();
      renderScore();
      renderSteps();
      if (STEPS[step][0] === 'revisar') renderReview();
      renderLinkedin();
      renderCartaExtras();
      const n = t(state.resumo).length;
      $('#cv-resumo-count').textContent = `${n} caracteres · ideal entre 250 e 500`;
    });
  }

  dialog.addEventListener('input', (e) => {
    const el = e.target;
    if (el.dataset.k) {
      if (el.type === 'radio' && !el.checked) return;
      setPath(el.dataset.k, el.type === 'checkbox' ? el.checked : el.value);
      if (el.dataset.k === 'area') { renderArea(); renderLists(); renderTags(); }
      if (el.dataset.k === 'crtr') renderArea();
      if (el.dataset.k === 'genero') renderArea();
      changed();
    } else if (el.dataset.list) {
      const item = state[el.dataset.list][+el.dataset.i];
      if (!item) return;
      item[el.dataset.f] = el.type === 'checkbox' ? el.checked : el.value;
      if (el.dataset.f === 'tipo' || el.dataset.f === 'situacao') renderLists();
      else if (['curso', 'titulo', 'idioma', 'local'].includes(el.dataset.f)) {
        const head = el.closest('.cv-item').querySelector('.cv-item-head strong');
        if (el.dataset.list === 'experiencias') head.textContent = `${(TIPOS_EXP.find((x) => x[0] === item.tipo) || TIPOS_EXP[0])[1]}${t(item.local) ? ' · ' + t(item.local) : ''}`;
        else head.textContent = t(el.value) || 'Novo item';
      }
      changed();
    }
  });
  dialog.addEventListener('change', (e) => { if (e.target.type === 'month' || e.target.type === 'checkbox' || e.target.tagName === 'SELECT') e.target.dispatchEvent(new Event('input', { bubbles: true })); });
  $('#cv-form').addEventListener('submit', (e) => e.preventDefault());

  $$('[data-add]').forEach((b) => b.addEventListener('click', () => addItem(b.dataset.add)));
  $('#cv-add-tecnico').addEventListener('click', () => addItem('formacao', { curso: 'Técnico em Radiologia', instituicao: 'UNITERP', situacao: 'cursando' }));
  $('#cv-prev').addEventListener('click', () => goStep(step - 1));
  $('#cv-next').addEventListener('click', () => goStep(step + 1));
  $$('[data-cv-pdf]').forEach((b) => b.addEventListener('click', printResume));
  $('#cv-fit').addEventListener('click', fitOnePage);
  $('#cv-zoom').addEventListener('click', () => { zoom = !zoom; $('#cv-zoom').setAttribute('aria-pressed', String(zoom)); $('#cv-zoom').textContent = zoom ? 'Reduzir' : 'Ampliar'; layoutPreview(); });
  $('#cv-exemplo').addEventListener('click', () => { sample = SAMPLE(); $('#cv-sample-banner').hidden = false; $('#cv-exemplo').hidden = true; fitOnePage(); });
  $('#cv-sample-sair').addEventListener('click', () => { sample = null; $('#cv-sample-banner').hidden = true; $('#cv-exemplo').hidden = false; renderPreview(); });
  $('#cv-copy').addEventListener('click', () => {
    if (!t(state.nome)) { setStatus('#cv-print-status', 'Preencha seu nome antes de copiar.'); return; }
    copyText(plainText(state), '#cv-print-status', 'Texto copiado. Cole no formulário da vaga e confira se cada parte ficou no campo certo.');
  });
  $$('[data-copy]').forEach((b) => b.addEventListener('click', () => copyText($('#' + b.dataset.copy).textContent, b.closest('.cv-guide').id === 'cv-panel-carta' ? '#cv-c-status' : '#cv-print-status', 'Copiado.').then(() => { b.textContent = 'Copiado'; setTimeout(() => { b.textContent = 'Copiar'; }, 1800); })));
  $('#cv-c-gerar').addEventListener('click', () => {
    if (t(state.carta.texto) && !confirmCarta()) return;
    state.carta.texto = gerarCarta(); $('#cv-c-texto').value = state.carta.texto; changed();
    setStatus('#cv-c-status', /\[/.test(state.carta.texto) ? 'Carta gerada. Troque os trechos entre colchetes pelos seus dados.' : 'Carta gerada. Leia com calma e ajuste do seu jeito.');
  });
  let cartaArmed = 0;
  function confirmCarta() {
    if (Date.now() - cartaArmed < 4000) { cartaArmed = 0; return true; }
    cartaArmed = Date.now(); setStatus('#cv-c-status', 'Isso substitui o texto atual da carta. Clique de novo para confirmar.'); return false;
  }
  $('#cv-c-pdf').addEventListener('click', printLetter);
  $('#cv-c-copiar').addEventListener('click', () => copyText(state.carta.texto || '', '#cv-c-status', 'Texto da carta copiado.'));

  // Foto: reduz e recorta em quadrado no próprio aparelho.
  $('#cv-foto').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!file || !/^image\//.test(file.type)) return;
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const side = Math.min(img.naturalWidth, img.naturalHeight);
      const c = document.createElement('canvas'); c.width = c.height = 360;
      c.getContext('2d').drawImage(img, (img.naturalWidth - side) / 2, Math.max(0, (img.naturalHeight - side) / 2 - side * 0.08), side, side, 0, 0, 360, 360);
      state.foto = c.toDataURL('image/jpeg', 0.86); state.mostrarFoto = true;
      URL.revokeObjectURL(url); fillForm(); changed();
    };
    img.onerror = () => { URL.revokeObjectURL(url); setStatus('#cv-data-status', 'Não foi possível abrir essa imagem. Tente uma foto em JPG ou PNG.'); };
    img.src = url;
  });
  $('#cv-foto-remover').addEventListener('click', () => { state.foto = ''; renderPhoto(); changed(); });

  // Cópia de segurança, restauração e apagar.
  $('#cv-backup').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 1)], { type: 'application/json' });
    const a = h('a', { href: URL.createObjectURL(blob), download: fileBase(state.nome) + '_Curriculo_copia.json' });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    setStatus('#cv-data-status', 'Cópia salva na pasta de downloads. Para continuar em outro aparelho, use “Abrir cópia” lá.');
  });
  $('#cv-restore').addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!data || typeof data !== 'object' || !('nome' in data)) throw Error();
      state = normalize(data); fillForm(); changed();
      setStatus('#cv-data-status', 'Cópia aberta. Seus dados foram carregados.');
    } catch { setStatus('#cv-data-status', 'Esse arquivo não é uma cópia do Meu Currículo.'); }
  });
  let eraseArmed = 0;
  $('#cv-apagar').addEventListener('click', () => {
    if (Date.now() - eraseArmed > 5000) { eraseArmed = Date.now(); $('#cv-apagar').textContent = 'Clique de novo para apagar tudo'; setTimeout(() => { $('#cv-apagar').textContent = 'Apagar tudo deste aparelho'; }, 5000); return; }
    eraseArmed = 0;
    try { if (storeKey) localStorage.removeItem(storeKey); } catch { /* nada */ }
    state = blank(); fillForm(); goStep(0); changed();
    $('#cv-apagar').textContent = 'Apagar tudo deste aparelho';
    setStatus('#cv-data-status', 'Seus dados foram apagados deste aparelho.');
  });

  // Celular: alterna entre preencher e ver.
  $$('[data-mshow]').forEach((b) => b.addEventListener('click', () => {
    $('#cv-panel-editor').dataset.show = b.dataset.mshow;
    $$('[data-mshow]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    if (b.dataset.mshow === 'view') requestAnimationFrame(layoutPreview);
  }));
  window.addEventListener('resize', () => { if (dialog.open) layoutPreview(); });

  /* ---------------- Abas ---------------- */
  const tablist = dialog.querySelector('[role="tablist"]');
  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
  function selectTab(selected, focus = false) {
    for (const tab of tabs) {
      const active = tab === selected;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
    }
    if (selected.id === 'cv-tab-editor') requestAnimationFrame(layoutPreview);
    if (focus) selected.focus();
  }
  tablist.addEventListener('click', (event) => { const tab = event.target.closest('[role="tab"]'); if (tab) selectTab(tab); });
  tablist.addEventListener('keydown', (event) => {
    const index = tabs.indexOf(event.target);
    if (index === -1) return;
    const next = { ArrowLeft: (index + tabs.length - 1) % tabs.length, ArrowRight: (index + 1) % tabs.length, Home: 0, End: tabs.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectTab(tabs[next], true);
  });

  /* ---------------- Abrir e fechar ---------------- */
  async function verify() {
    // eslint-disable-next-line no-undef
    const current = epoch;
    // eslint-disable-next-line no-undef
    if (!session || !member?.ativo) throw Error('Entre na sala com um acesso autorizado.');
    // eslint-disable-next-line no-undef
    await refresh();
    // eslint-disable-next-line no-undef
    const response = await fetch(API + '/functions/v1/meu-curriculo-acesso', { headers: { Authorization: 'Bearer ' + session.access_token }, cache: 'no-store' });
    // eslint-disable-next-line no-undef
    if (current !== epoch) throw Error('Entre novamente na sala.');
    if (!response.ok) throw Error(response.status < 500 ? 'Sua autorização não está ativa. Entre novamente ou fale com a professora.' : 'Não foi possível verificar o acesso. Tente novamente.');
    // eslint-disable-next-line no-undef
    if (!(await response.json()).allowed || current !== epoch) throw Error('Acesso indisponível.');
  }
  openBtn.addEventListener('click', async () => {
    openBtn.disabled = true;
    launchStatus.textContent = 'Conferindo seu acesso…';
    try {
      await verify();
      load();
      sample = null; $('#cv-sample-banner').hidden = true; $('#cv-exemplo').hidden = false;
      fillForm();
      dialog.showModal();
      selectTab(tabs[0]);
      goStep(stepDone('dados') ? Math.max(step, 0) : 0);
      changed();
      launchStatus.textContent = '';
    } catch (error) {
      launchStatus.textContent = error.message;
    } finally { openBtn.disabled = false; }
  });
  if (art) art.addEventListener('click', () => openBtn.click());
  dialog.querySelector('[data-cv-close]').addEventListener('click', () => dialog.close());
  function flush() { clearTimeout(saveTimer); if (storeKey) { try { localStorage.setItem(storeKey, JSON.stringify(state)); } catch { /* nada */ } } }
  dialog.addEventListener('close', () => { document.body.classList.remove('cv-printing'); flush(); });
  document.addEventListener('sala-sessao-encerrada', () => {
    flush();
    if (dialog.open) dialog.close();
    state = blank(); storeKey = null; sample = null; step = 0;
    const root = document.getElementById('cv-print-root'); if (root) root.replaceChildren();
    launchStatus.textContent = '';
  });
  // Simulador de Triagem: abre na mesma aba (o login continua valendo) e guarda o currículo antes de sair.
  const cvAcoes = dialog.querySelector('[data-step="revisar"] .cv-actions');
  if (cvAcoes && !dialog.querySelector('#cv-simulador')) {
    const sim = h('a', { class: 'cv-btn cv-btn-soft', id: 'cv-simulador', href: 'simulador-triagem.html', style: 'text-decoration:none' }, 'Testar meu currículo numa vaga');
    sim.addEventListener('click', flush);
    cvAcoes.append(sim);
  }
  // Na hora de baixar, o aluno escolhe: modelo para plataformas (ATS) ou modelo para entregar em mãos.
  const TITULOS_ATS = { resumo: 'Resumo', formacao: 'Formação', estagios: 'Estágio', experiencia: 'Experiência profissional', projetos: 'Projetos e voluntariado', cursos: 'Cursos', habilidades: 'Habilidades', idiomas: 'Idiomas', adicionais: 'Informações adicionais' };
  function buildAtsSheet(src) {
    const d = { ...src, modelo: 'ats', mostrarFoto: false };
    const sheet = h('article', { class: 'cvs t-ats', lang: 'pt-BR' });
    const dens = [[10.5, 1], [10, 0.85], [9.5, 0.72], [9, 0.6]][d.densidade] || [10.5, 1];
    sheet.style.setProperty('--fs', dens[0] + 'pt');
    sheet.style.setProperty('--k', dens[1]);
    sheet.style.setProperty('--a', '#111');
    const s = sections(d);
    sheet.append(headerBlock({ ...d, cargo: '' }, false));
    if (t(d.cargo)) sheet.append(sec({ title: 'Objetivo', body: [h('p', { text: t(d.cargo) })] }));
    for (const k of order(d, s)) sheet.append(sec({ ...s[k], title: TITULOS_ATS[k] || s[k].title }));
    return sheet;
  }
  const escolhaPdf = h('dialog', { class: 'cv-pdf-escolha', 'aria-labelledby': 'cv-pdf-escolha-t' });
  escolhaPdf.innerHTML = '<form method="dialog"><h3 id="cv-pdf-escolha-t">Qual versão você quer baixar?</h3>'
    + '<button value="ats" class="cv-escolha"><strong>Modelo para plataformas (ATS)</strong><span>Uma coluna, só texto, sem foto e com títulos padrão (Objetivo, Formação, Estágio, Cursos, Habilidades). Use para cadastrar em sites de vagas, como a Gupy.</span></button>'
    + '<button value="maos" class="cv-escolha"><strong>Modelo para entregar em mãos</strong><span>Com o visual que você escolheu na prévia, com cores e foto. Para imprimir, levar na entrevista ou mandar por e-mail. Se a prévia estiver no Clássico, usamos o Moderno.</span></button>'
    + '<button value="" class="cv-btn cv-btn-ghost">Cancelar</button></form>';
  const estiloEscolha = document.createElement('style');
  estiloEscolha.textContent = '.cv-pdf-escolha{border:0;border-radius:16px;padding:20px;max-width:440px;width:calc(100% - 32px);box-shadow:0 20px 60px #0004;color:#25202b}'
    + '.cv-pdf-escolha::backdrop{background:#25202b80}.cv-pdf-escolha h3{margin:0 0 6px;font:500 1.3rem Georgia,serif}'
    + '.cv-pdf-escolha form{display:grid;gap:10px}.cv-escolha{display:grid;gap:4px;text-align:left;font:inherit;border:1px solid #d9cce0;border-radius:12px;padding:14px;background:#fff;cursor:pointer;color:inherit}'
    + '.cv-escolha:hover,.cv-escolha:focus-visible{border-color:#704c84;background:#f6f1f8}.cv-escolha strong{font-size:1.02rem;color:#543566}.cv-escolha span{font-size:.9rem;color:#5d5465;line-height:1.45}';
  document.head.append(estiloEscolha);
  dialog.append(escolhaPdf);
  escolhaPdf.addEventListener('close', () => {
    const tipo = escolhaPdf.returnValue; escolhaPdf.returnValue = '';
    if (!tipo) return;
    const ats = tipo === 'ats';
    const sheet = ats ? buildAtsSheet(state) : buildSheet({ ...state, modelo: state.modelo === 'ats' ? 'moderno' : state.modelo });
    const nome = fileBase(state.nome) + (ats ? '_Curriculo_ATS' : '_Curriculo');
    setStatus('#cv-print-status', 'Na janela que abriu, escolha “Salvar como PDF”. Nome sugerido: ' + nome + '.pdf');
    printSheet(sheet, nome);
  });
  function escolherPdf() {
    if (sample) { setStatus('#cv-print-status', 'Você está vendo o exemplo. Volte ao seu currículo para baixar o PDF.'); return; }
    if (!t(state.nome)) { goStep(0); $('#cv-nome').focus(); setStatus('#cv-print-status', 'Preencha seu nome antes de baixar.'); return; }
    escolhaPdf.showModal();
  }
  $$('[data-cv-pdf]').forEach((b) => { b.removeEventListener('click', printResume); b.addEventListener('click', escolherPdf); });
})();
