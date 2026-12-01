/* Simulador de Triagem — motor de análise (regras fixas, sem IA externa).
   O mesmo currículo, na mesma vaga, recebe sempre a mesma nota.
   Nada é salvo: tudo acontece na memória da página. */
window.SimuladorMotor = (() => {
  'use strict';

  /* ---------- Texto ---------- */
  // minúsculas, sem acentos, só letras e números, com espaço nas pontas (para achar palavras inteiras)
  const norm = (s) => ' ' + String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
  const has = (text, frase) => text.includes(' ' + frase + ' ');
  function count(text, frase) {
    const alvo = ' ' + frase + ' ';
    let n = 0; let i = text.indexOf(alvo);
    while (i !== -1) { n++; i = text.indexOf(alvo, i + alvo.length - 1); }
    return n;
  }

  // Palavras que indicam equipamento, ação e frases genéricas (valem para todas as vagas)
  const EQUIPAMENTOS = ['aparelho', 'portatil', 'raio x digital', 'raios x digital', 'tomografo', 'mamografo', 'densitometro', 'pacs', 'ris',
    'cr', 'dr', 'digitalizador', 'arco cirurgico', 'arco em c', 'bomba injetora', 'equipamento', 'equipamentos', 'raio x', 'rx', 'console',
    'estacao de trabalho', 'workstation', 'chassi', 'bucky', 'mesa de exames'].map((x) => norm(x).trim());
  const ACOES = ['realizei', 'posicionei', 'operei', 'auxiliei', 'orientei', 'apliquei', 'registrei', 'conferi', 'preparei', 'acompanhei',
    'executei', 'processei', 'organizei', 'atendi', 'higienizei', 'acolhi', 'reconstrui', 'administrei', 'controlei', 'participei', 'fiz',
    'aplicacao', 'registro', 'posicionamento', 'operacao', 'realizacao', 'execucao', 'preparo', 'processamento', 'conferencia', 'orientacao'];
  const GENERICAS = ['atendi pacientes', 'atendi os pacientes', 'realizei exames', 'realizei os exames', 'realizei varios exames', 'fiz exames',
    'auxiliei nos exames', 'acompanhei a rotina', 'acompanhei os exames', 'diversas atividades', 'varias atividades', 'atividades do setor',
    'sou proativa', 'sou proativo', 'sou comunicativa', 'sou comunicativo', 'sou dedicada', 'sou dedicado', 'sou esforcada', 'sou esforcado',
    'trabalho em equipe'].map((x) => norm(x).trim());
  const AREA = ['radiologia', 'radiologico', 'radiologica', 'imagem', 'raio x', 'raios x', 'rx', 'radiografia', 'tomografia', 'mamografia', 'densitometria', 'diagnostico por imagem'];

  /* ---------- Datas (aaaa-mm) ---------- */
  const mesNum = (s) => { const m = /^(\d{4})-(\d{2})$/.exec(String(s || '')); return m ? Number(m[1]) * 12 + Number(m[2]) - 1 : null; };
  const hojeNum = (hoje) => hoje.getFullYear() * 12 + hoje.getMonth();
  const fmtMes = (s) => { const n = mesNum(s); return n == null ? '' : String((n % 12) + 1).padStart(2, '0') + '/' + Math.floor(n / 12); };
  function meses(e, hoje) {
    const ini = mesNum(e.inicio); const fim = e.atual ? hojeNum(hoje) : mesNum(e.fim);
    if (ini == null || fim == null || fim < ini) return null;
    return fim - ini + 1;
  }

  /* ---------- Vaga ---------- */
  const cache = new Map();
  function preparar(vaga) {
    if (cache.has(vaga)) return cache.get(vaga);
    const termos = vaga.termos.map((t) => ({ ...t, vars: Array.from(new Set(t.variantes.concat([t.nome]).map((v) => norm(v).trim()).filter(Boolean))) }));
    const porId = Object.fromEntries(termos.map((t) => [t.id, t]));
    const p = { vaga, termos, porId, ligados: (vaga.cursosLigados || []).map((x) => norm(x).trim()), cargo: (vaga.cargoPalavras || []).map((x) => norm(x).trim()) };
    cache.set(vaga, p);
    return p;
  }
  const contaTermo = (text, t) => Math.max(0, ...t.vars.map((v) => count(text, v)));
  const temTermo = (text, t) => t.vars.some((v) => has(text, v));

  /* ---------- Currículo (limpeza) ---------- */
  const lista = (v) => (Array.isArray(v) ? v : String(v || '').split(/\n|;/)).map((x) => String(x).trim()).filter(Boolean);
  function limpar(cv) {
    const f = cv.formacao || {};
    return {
      cargo: String(cv.cargo || '').trim(),
      formacao: { curso: String(f.curso || '').trim(), instituicao: String(f.instituicao || '').trim(), situacao: f.situacao === 'cursando' ? 'cursando' : 'concluido', fim: String(f.fim || '') },
      crtr: ['ativo', 'andamento', 'nao'].includes(cv.crtr) ? cv.crtr : '',
      experiencias: (cv.experiencias || []).map((e) => ({ local: String(e.local || '').trim(), setor: String(e.setor || '').trim(), inicio: String(e.inicio || ''), fim: String(e.fim || ''), atual: !!e.atual, descricao: String(e.descricao || '').trim() }))
        .filter((e) => e.local || e.setor || e.descricao),
      cursos: lista(cv.cursos),
      habilidades: lista(cv.habilidades),
      respostas: { ...(cv.respostas || {}) },
    };
  }

  /* ---------- Requisitos obrigatórios ---------- */
  function requisitos(cv, P, hoje) {
    const falhas = [];
    const textoExp = norm(cv.experiencias.map((e) => [e.local, e.setor, e.descricao].join(' ')).join(' | '));
    const textoCursos = norm(cv.cursos.join(' | '));
    for (const r of P.vaga.obrigatorios) {
      if (!r.obrigatorio) continue;
      let motivo = '';
      if (r.tipo === 'formacao') {
        const curso = norm(cv.formacao.curso);
        if (!has(curso, 'radiologia')) motivo = 'Não encontramos o curso técnico em Radiologia no campo Formação.';
        else if (cv.formacao.situacao === 'cursando') {
          const fim = mesNum(cv.formacao.fim);
          if (fim == null) motivo = 'Seu curso está como “cursando”, mas sem a previsão de conclusão. Sem essa data, o sistema não sabe se você termina a tempo.';
          else if (fim - hojeNum(hoje) > (r.mesesConclusao ?? 0)) motivo = `Sua previsão de conclusão (${fmtMes(cv.formacao.fim)}) passa do prazo aceito pela vaga: até ${r.mesesConclusao} meses.`;
        }
      } else if (r.tipo === 'crtr') {
        if (!['ativo', 'andamento'].includes(cv.crtr)) motivo = cv.crtr === 'nao' ? 'Você marcou que não possui registro no CRTR, nem pedido em andamento.' : 'Você não informou a situação do seu registro no CRTR.';
      } else if (r.tipo === 'pergunta') {
        const resp = cv.respostas[r.pergunta];
        if (resp !== r.esperado) motivo = resp ? 'Sua resposta à pergunta da vaga foi “' + (resp === 'sim' ? 'Sim' : 'Não') + '”.' : 'Você não respondeu à pergunta da vaga.';
      } else if (r.tipo === 'cursoOuEstagio') {
        const termos = r.termos.map((id) => P.porId[id]).filter(Boolean);
        if (!termos.some((t) => temTermo(textoExp, t) || temTermo(textoCursos, t))) motivo = 'Não encontramos esse curso na lista de cursos, nem esse setor nos seus estágios.';
      }
      if (motivo) falhas.push({ id: r.id, texto: r.texto, motivo });
    }
    return falhas;
  }

  /* ---------- Características do currículo ---------- */
  function extrair(cv, P, hoje) {
    const V = P.vaga;
    const exps = cv.experiencias;
    const expText = norm(exps.map((e) => [e.local, e.setor, e.descricao].join(' ')).join(' | '));
    const descText = norm(exps.map((e) => e.descricao).join(' . '));
    const skillText = norm(cv.habilidades.join(' | '));
    const cursoText = norm(cv.cursos.join(' | '));
    const tudo = expText + skillText + cursoText;

    const termos = P.termos.map((t) => ({ id: t.id, nome: t.nome, peso: t.peso, exp: temTermo(expText, t), hab: temTermo(skillText, t), vezes: contaTermo(tudo, t) }));
    const naExp = termos.filter((t) => t.exp);
    const altosExp = naExp.filter((t) => t.peso === 'alto').length;
    const difExp = naExp.length - altosExp;

    let hab = 0; const soHab = [];
    for (const t of termos) if (t.hab) { const base = t.peso === 'alto' ? 1 : 0.7; hab += t.exp ? base : base * 0.6; if (!t.exp) soHab.push(t.nome); }

    let mesesTotal = 0; let semPeriodo = 0;
    for (const e of exps) { const m = meses(e, hoje); if (m == null) semPeriodo++; else mesesTotal += m; }
    const setorTermos = (V.setores || []).map((id) => P.porId[id]).filter(Boolean);
    const setorBate = exps.some((e) => { const tx = norm(e.setor + ' ' + e.local + ' ' + e.descricao); return setorTermos.some((t) => temTermo(tx, t)); });
    const setorInformado = exps.some((e) => e.setor);
    const expArea = exps.some((e) => { const tx = norm([e.local, e.setor, e.descricao].join(' ')); return AREA.some((a) => has(tx, norm(a).trim())) || P.termos.some((t) => temTermo(tx, t)); });

    const cursosLigados = cv.cursos.filter((c) => { const tx = norm(c); return P.ligados.some((l) => has(tx, l)) || P.termos.some((t) => temTermo(tx, t)); }).length;

    const temDescricao = exps.some((e) => e.descricao.length > 0);
    const numeros = exps.some((e) => /\d/.test(e.descricao));
    const equip = EQUIPAMENTOS.some((q) => has(descText, q));
    const acoes = ACOES.filter((a) => has(descText, a)).length;
    const palavras = descText.trim() ? descText.trim().split(' ').length : 0;
    const genericas = GENERICAS.filter((g) => has(descText, g));

    const cargo = norm(cv.cargo);
    const cargoBate = P.cargo.every((c) => has(cargo, c)) && (has(cargo, 'tecnico') || has(cargo, 'tecnica') || has(cargo, 'tecnologo') || has(cargo, 'tecnologa')) ? 1
      : P.cargo.some((c) => has(cargo, c)) ? 0.6 : 0;
    const campos = [
      ['cargo pretendido', !!cv.cargo],
      ['formação', !!cv.formacao.curso],
      ['período do estágio', exps.length > 0 && semPeriodo === 0],
      ['habilidades (pelo menos 3)', cv.habilidades.length >= 3],
      ['cursos complementares', cv.cursos.length > 0],
      ['registro no CRTR', !!cv.crtr],
    ];

    // Antiboicote: termos repetidos demais e termos da vaga só na lista de habilidades
    const repeticoes = termos.reduce((n, t) => n + Math.max(0, t.vezes - 4), 0);
    const repetidos = termos.filter((t) => t.vezes > 4).map((t) => t.nome);
    const exagero = soHab.length >= 6 || repeticoes >= 3;
    const penalidade = exagero ? Math.min(12, 0.6 * soHab.length + repeticoes) : 0;

    return {
      termos, altosExp, difExp, hab, soHab, mesesTotal, semPeriodo, setorBate, setorInformado, expArea, temExp: exps.length > 0,
      cursosLigados, nCursos: cv.cursos.length, nHab: cv.habilidades.length,
      formacao: cv.formacao.curso ? (cv.formacao.situacao === 'concluido' ? 0.5 : 0.45) : 0, crtr: cv.crtr,
      temDescricao, numeros, equip, acoes, palavras, genericas,
      cargoBate, cargo: cv.cargo, campos, penalidade, repetidos,
    };
  }

  /* ---------- Nota ---------- */
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  function blocos(f, P) {
    const V = P.vaga;
    const experiencia = 0.4 * (f.expArea ? 1 : 0) + 0.3 * clamp((f.altosExp + 0.5 * f.difExp) / V.metaTermos) + 0.15 * clamp(f.mesesTotal / 6) + 0.15 * (f.setorBate ? 1 : 0);
    const habilidades = 0.4 * clamp(f.nHab / 3) + 0.6 * clamp(f.hab / V.metaHabilidades);
    const formacao = f.formacao + (f.crtr === 'ativo' ? 0.25 : f.crtr === 'andamento' ? 0.2 : 0) + Math.min(0.25, 0.125 * f.cursosLigados);
    const especificidade = clamp((f.temDescricao ? 0.2 : 0) + (f.numeros ? 0.2 : 0) + (f.equip ? 0.25 : 0) + 0.15 * clamp(f.acoes / 2) + (f.palavras >= 20 ? 0.2 : 0) - 0.15 * f.genericas.length);
    const completude = 0.7 * (f.campos.filter((c) => c[1]).length / f.campos.length) + 0.3 * f.cargoBate;
    const b = { experiencia, habilidades, formacao: clamp(formacao), especificidade, completude };
    const pontos = {};
    for (const k of Object.keys(b)) pontos[k] = b[k] * V.pesos[k];
    return pontos;
  }
  function nota(f, P) {
    const p = blocos(f, P);
    const total = Object.values(p).reduce((a, b) => a + b, 0) - f.penalidade;
    return Math.round(clamp(total, 0, 100) * 10) / 10;
  }

  /* ---------- Fila de 500 concorrentes (semente fixa) ---------- */
  function semente(s) { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
  function mulberry32(a) { return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const filas = new Map();
  function fila(vaga) {
    if (filas.has(vaga.id)) return filas.get(vaga.id);
    const cfg = window.SIMULADOR_FILA;
    const rnd = mulberry32(semente('fila:' + vaga.id));
    const normal = () => { let u = 0; while (u === 0) u = rnd(); const v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
    const notas = [];
    cfg.grupos.forEach((g, i) => {
      const n = i === cfg.grupos.length - 1 ? cfg.total - notas.length : Math.round(cfg.total * g.parte);
      for (let k = 0; k < n; k++) notas.push(Math.round(clamp(g.media + g.desvio * normal(), 0, 100) * 10) / 10);
    });
    notas.sort((a, b) => b - a);
    filas.set(vaga.id, notas);
    return notas;
  }
  const posicao = (vaga, n) => 1 + fila(vaga).filter((c) => c > n).length;

  /* ---------- Laudo: problemas e como cada um mexe na posição ---------- */
  const PROBLEMAS = [
    { id: 'sem-experiencia', se: (f) => !f.temExp,
      texto: () => 'Você não informou nenhum estágio ou experiência. Para a IA, a experiência é o que mais pesa.',
      corrigir: (f, P) => ({ ...f, temExp: true, expArea: true }),
      dica: () => 'Exemplo: inclua o estágio supervisionado do curso, com o local, o setor e o período.' },
    { id: 'experiencia-area', se: (f) => f.temExp && !f.expArea,
      texto: () => 'Nenhuma das suas experiências mostra ligação com a radiologia ou com diagnóstico por imagem.',
      corrigir: (f) => ({ ...f, expArea: true }),
      dica: () => 'Exemplo: “Estágio supervisionado em radiologia — Hospital X, setor de raio-X.”' },
    { id: 'termos-experiencia', se: (f, P) => (f.altosExp + 0.5 * f.difExp) < P.vaga.metaTermos * 0.75,
      texto: (f) => f.altosExp === 0
        ? 'Seu estágio não menciona os procedimentos, equipamentos e tipos de paciente que a vaga pede. Releia o anúncio: é na descrição da experiência que esses termos valem mais.'
        : `Seu estágio cita só ${f.altosExp} ${f.altosExp === 1 ? 'termo' : 'termos'} do anúncio. Releia o anúncio e veja o que você realmente fez e ainda não escreveu.`,
      corrigir: (f, P) => ({ ...f, altosExp: P.vaga.metaTermos, expArea: true }),
      dica: (P) => P.vaga.dica },
    { id: 'periodo', se: (f) => f.temExp && f.semPeriodo > 0,
      texto: () => 'Seu estágio está sem período (mês de início e de fim). Sem datas, a IA não consegue contar seu tempo de prática.',
      corrigir: (f) => ({ ...f, semPeriodo: 0, mesesTotal: Math.max(f.mesesTotal, 6), campos: f.campos.map((c) => (c[0] === 'período do estágio' ? [c[0], true] : c)) }),
      dica: () => 'Exemplo: início 03/2026, fim 11/2026.' },
    { id: 'setor', se: (f) => f.temExp && !f.setorBate,
      texto: (f, P) => (f.setorInformado ? 'O setor do seu estágio não é o mesmo da vaga' : 'Seu estágio não diz em que setor foi') + ` (a vaga é para ${P.vaga.setores.map((id) => P.porId[id]?.nome).filter(Boolean).join(' / ')}). Se você passou por esse setor, deixe isso claro.`,
      corrigir: (f) => ({ ...f, setorBate: true }),
      dica: () => 'Exemplo: no campo Setor, escreva o nome do setor por onde você passou, como aparece no anúncio.' },
    { id: 'habilidades', se: (f, P) => f.hab < P.vaga.metaHabilidades,
      texto: (f) => (f.hab === 0 && f.nHab > 0 ? 'Suas habilidades são só comportamentais (como “proativa” e “comunicativa”). A IA procura habilidades técnicas ligadas à vaga.' : 'Faltam habilidades técnicas ligadas à vaga na sua lista.') + ' Inclua só o que você realmente sabe fazer.',
      corrigir: (f, P) => ({ ...f, hab: P.vaga.metaHabilidades, nHab: Math.max(f.nHab, 3) }),
      dica: () => 'Exemplo: escreva a habilidade com o nome técnico usado no anúncio, e não só um adjetivo.' },
    { id: 'numeros', se: (f) => f.temDescricao && !f.numeros,
      texto: () => 'Suas descrições não têm números: quantos meses, quantas horas, quantos exames por dia ou por plantão.',
      corrigir: (f) => ({ ...f, numeros: true }),
      dica: () => 'Exemplo: “cerca de 20 exames por plantão”, “estágio de 400 horas”.' },
    { id: 'equipamentos', se: (f) => f.temDescricao && !f.equip,
      texto: () => 'Suas descrições não dizem com que equipamentos ou sistemas você trabalhou.',
      corrigir: (f) => ({ ...f, equip: true }),
      dica: () => 'Exemplo: “em equipamento de raio-X digital (DR)”, “registro no sistema PACS”.' },
    { id: 'genericas', se: (f) => f.genericas.length > 0,
      texto: (f) => `Frases genéricas, como “${f.genericas[0]}”, não mostram o que você fez de verdade. Para a IA e para o recrutador, elas valem pouco.`,
      corrigir: (f) => ({ ...f, genericas: [], acoes: Math.max(f.acoes, 2), palavras: Math.max(f.palavras, 20) }),
      dica: () => 'Exemplo: troque “realizei exames” por “qual exame, em quem, com qual equipamento e quantos”.' },
    { id: 'detalhe', se: (f) => f.temExp && f.palavras < 20,
      texto: (f) => (f.temDescricao ? 'A descrição do seu estágio é muito curta' : 'Seu estágio está sem descrição') + '. A IA não tem o que comparar com o anúncio.',
      corrigir: (f) => ({ ...f, temDescricao: true, palavras: 20, acoes: Math.max(f.acoes, 2) }),
      dica: () => 'Exemplo: 2 ou 3 frases, cada uma começando por um verbo de ação: realizei, posicionei, operei, orientei.' },
    { id: 'cursos', se: (f) => f.cursosLigados === 0,
      texto: (f) => (f.nCursos ? 'Seus cursos complementares não têm ligação com esta vaga.' : 'Você não informou cursos complementares.') + ' Cursos ligados à área da vaga contam na formação.',
      corrigir: (f) => ({ ...f, cursosLigados: 2, nCursos: Math.max(f.nCursos, 1), campos: f.campos.map((c) => (c[0] === 'cursos complementares' ? [c[0], true] : c)) }),
      dica: () => 'Exemplo: “Proteção Radiológica — instituição, ano, carga horária”. Só cursos que você fez.' },
    { id: 'cargo', se: (f) => f.cargoBate < 1,
      texto: (f, P) => (f.cargo ? `Seu cargo pretendido (“${f.cargo}”) não bate com o título da vaga.` : 'Você não preencheu o cargo pretendido.') + ' A IA compara esse campo com o título do anúncio.',
      corrigir: (f) => ({ ...f, cargoBate: 1, cargo: 'ok', campos: f.campos.map((c) => (c[0] === 'cargo pretendido' ? [c[0], true] : c)) }),
      dica: () => 'Exemplo: use o mesmo nome de cargo que aparece no título da vaga.' },
    { id: 'campos', se: (f) => f.campos.some((c) => !c[1] && !['cargo pretendido', 'período do estágio', 'cursos complementares'].includes(c[0])),
      texto: (f) => 'Faltam campos importantes: ' + f.campos.filter((c) => !c[1] && !['cargo pretendido', 'período do estágio', 'cursos complementares'].includes(c[0])).map((c) => c[0]).join(', ') + '.',
      corrigir: (f) => ({ ...f, campos: f.campos.map((c) => (['cargo pretendido', 'período do estágio', 'cursos complementares'].includes(c[0]) ? c : [c[0], true])), nHab: Math.max(f.nHab, 3) }),
      dica: () => 'Exemplo: perfis completos aparecem mais acima na ordenação.' },
    { id: 'exagero', se: (f) => f.penalidade > 0,
      texto: (f) => (f.soHab.length >= 6
        ? `${f.soHab.length} termos da vaga aparecem só na lista de habilidades, sem nenhum estágio que mostre isso na prática.`
        : `Alguns termos se repetem demais (${f.repetidos.slice(0, 3).join(', ')}).`)
        + ' O recrutador perceberia que o currículo foi “recheado” de palavras do anúncio, e a nota foi reduzida.',
      corrigir: (f) => ({ ...f, penalidade: 0 }),
      dica: () => 'Exemplo: deixe na lista só o que você usou de verdade e conte isso na descrição do estágio.' },
  ];

  /* ---------- Pontos fortes ---------- */
  function fortes(f, P) {
    const out = [];
    if (f.altosExp >= 3) out.push(`Seu estágio cita ${f.altosExp} termos importantes do anúncio, como ${f.termos.filter((t) => t.exp && t.peso === 'alto').slice(0, 3).map((t) => t.nome).join(', ')}.`);
    if (f.setorBate) out.push('O setor do seu estágio é o mesmo da vaga.');
    if (f.semPeriodo === 0 && f.mesesTotal > 0) out.push(`Período informado: ${f.mesesTotal} ${f.mesesTotal === 1 ? 'mês' : 'meses'} de prática.`);
    if (f.hab >= P.vaga.metaHabilidades && f.penalidade === 0) out.push('Suas habilidades técnicas combinam com a vaga e aparecem também no estágio.');
    if (f.numeros) out.push('Suas descrições trazem números, o que mostra o tamanho da sua prática.');
    if (f.equip) out.push('Você cita equipamentos ou sistemas com que trabalhou.');
    if (f.temDescricao && f.genericas.length === 0 && f.palavras >= 20) out.push('Suas descrições são específicas, sem frases genéricas.');
    if (f.crtr === 'ativo') out.push('Registro no CRTR ativo.');
    else if (f.crtr === 'andamento') out.push('Registro no CRTR em andamento: atende ao requisito.');
    if (f.cursosLigados > 0) out.push('Você tem cursos complementares ligados à vaga.');
    if (f.cargoBate === 1) out.push('Seu cargo pretendido bate com o título da vaga.');
    return out;
  }

  /* ---------- Avaliação completa ---------- */
  function avaliar(cvBruto, vaga, hoje = new Date()) {
    const P = preparar(vaga);
    const cv = limpar(cvBruto);
    const reprovacoes = requisitos(cv, P, hoje);
    const f = extrair(cv, P, hoje);
    const pontos = blocos(f, P);
    const n = nota(f, P);
    const pos = posicao(vaga, n);
    const problemas = PROBLEMAS.filter((p) => p.se(f, P)).map((p) => {
      const f2 = p.corrigir(f, P);
      const n2 = nota(f2, P);
      return { id: p.id, texto: p.texto(f, P), dica: p.dica(P), ganhoNota: Math.round((n2 - n) * 10) / 10, ganhoPosicoes: pos - posicao(vaga, n2) };
    }).sort((a, b) => b.ganhoPosicoes - a.ganhoPosicoes || b.ganhoNota - a.ganhoNota);
    return {
      reprovado: reprovacoes.length > 0, reprovacoes,
      nota: n, posicao: pos, total: window.SIMULADOR_FILA.total, lidos: window.SIMULADOR_FILA.lidos,
      pontos, pesos: vaga.pesos, penalidade: f.penalidade, problemas, fortes: fortes(f, P), caracteristicas: f,
    };
  }

  return { avaliar, fila, posicao, norm, fmtMes };
})();
