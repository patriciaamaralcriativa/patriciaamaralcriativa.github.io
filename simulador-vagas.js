/* Simulador de Triagem — configuração das vagas.
   Pode editar este arquivo sem mexer na lógica (simulador-motor.js).

   Como editar:
   - "termos": o que a vaga procura. "peso: 'alto'" = termo principal; "peso: 'diferencial'" = conta menos.
     "variantes" = jeitos diferentes de escrever o mesmo termo (sinônimos, abreviações).
     Não precisa se preocupar com acentos nem maiúsculas: o simulador ignora os dois.
   - "obrigatorios": se o aluno não cumprir um deles, é reprovado automaticamente.
     Para desligar um requisito, troque "obrigatorio: true" por "obrigatorio: false".
   - "pesos": quanto cada bloco vale na nota (a soma deve dar 100).
   - "metaTermos": quantos termos da vaga na experiência já valem a pontuação cheia desse item.
   - "dica": frase de EXEMPLO que aparece a partir da 3ª tentativa (genérica, não é o texto do aluno).
*/
window.SIMULADOR_VAGAS = [
  {
    id: 'rx-emergencia',
    titulo: 'Técnico(a) em Radiologia — Raio-X na Emergência',
    empresa: 'Hospital público (SUS)',
    local: 'São José do Rio Preto – SP',
    regime: 'CLT · Plantão 12x36 noturno',
    resumo: 'Radiografias no pronto-socorro, inclusive no leito com aparelho portátil.',
    anuncio: [
      'Hospital de referência em urgência e emergência contrata Técnico(a) em Radiologia para o setor de raio-X do pronto-socorro.',
      'Atividades: realizar radiografias em equipamento de raio-X digital; exames no leito com aparelho portátil; posicionamento de pacientes politraumatizados e acamados; aplicar as normas de radioproteção; registrar os exames no sistema.',
      'Diferenciais: atendimento humanizado, experiência com PACS e RIS, conhecimento de biossegurança.',
    ],
    cargoPalavras: ['radiologia'],
    perguntas: [
      { id: 'plantao', texto: 'Você tem disponibilidade para plantão 12x36 noturno?' },
    ],
    obrigatorios: [
      { id: 'tecnico', tipo: 'formacao', mesesConclusao: 2, obrigatorio: true,
        texto: 'Curso técnico em Radiologia concluído ou com conclusão em até 2 meses' },
      { id: 'crtr', tipo: 'crtr', obrigatorio: true,
        texto: 'Registro no CRTR ativo ou em andamento' },
      { id: 'plantao', tipo: 'pergunta', pergunta: 'plantao', esperado: 'sim', obrigatorio: true,
        texto: 'Disponibilidade para plantão 12x36 noturno' },
    ],
    pesos: { experiencia: 45, habilidades: 20, formacao: 20, especificidade: 10, completude: 5 },
    metaTermos: 7,
    metaHabilidades: 3,
    setores: ['pronto-socorro', 'urgencia', 'emergencia'],
    cursosLigados: ['radioprotecao', 'protecao radiologica', 'urgencia e emergencia', 'suporte basico de vida', 'bls', 'aph', 'atendimento pre hospitalar', 'radiologia digital', 'radiologia de urgencia', 'trauma'],
    termos: [
      { id: 'pronto-socorro', nome: 'pronto-socorro', peso: 'alto', variantes: ['pronto-socorro', 'pronto socorro', 'ps', 'pronto atendimento'] },
      { id: 'urgencia', nome: 'urgência', peso: 'alto', variantes: ['urgencia', 'urgencias'] },
      { id: 'emergencia', nome: 'emergência', peso: 'alto', variantes: ['emergencia', 'emergencias', 'sala vermelha'] },
      { id: 'rx-digital', nome: 'raio-X digital', peso: 'alto', variantes: ['raio-x digital', 'raios-x digital', 'rx digital', 'radiologia digital', 'radiografia digital', 'raio x dr', 'cr e dr'] },
      { id: 'radiografia', nome: 'radiografia', peso: 'alto', variantes: ['radiografia', 'radiografias', 'radiografico', 'radiograficos', 'raio-x', 'raios-x', 'rx'] },
      { id: 'leito', nome: 'leito', peso: 'alto', variantes: ['leito', 'leitos', 'beira-leito', 'acamado', 'acamados'] },
      { id: 'portatil', nome: 'aparelho portátil', peso: 'alto', variantes: ['aparelho portatil', 'portatil', 'portateis', 'aparelho movel', 'rx movel', 'raio-x movel'] },
      { id: 'politrauma', nome: 'politraumatizado', peso: 'alto', variantes: ['politraumatizado', 'politraumatizados', 'politraumatizada', 'politrauma', 'trauma', 'traumatizado', 'traumatizados'] },
      { id: 'posicionamento', nome: 'posicionamento', peso: 'alto', variantes: ['posicionamento', 'posicionamentos', 'posicionei', 'posicionar', 'posicionando'] },
      { id: 'radioprotecao', nome: 'radioproteção', peso: 'alto', variantes: ['radioprotecao', 'protecao radiologica', 'alara', 'dosimetro', 'avental plumbifero', 'protetor de tireoide'] },
      { id: 'humanizado', nome: 'atendimento humanizado', peso: 'diferencial', variantes: ['atendimento humanizado', 'humanizado', 'humanizada', 'humanizacao', 'acolhimento'] },
      { id: 'pacs', nome: 'PACS', peso: 'diferencial', variantes: ['pacs'] },
      { id: 'ris', nome: 'RIS', peso: 'diferencial', variantes: ['ris'] },
      { id: 'biosseguranca', nome: 'biossegurança', peso: 'diferencial', variantes: ['biosseguranca', 'nr-32', 'nr 32', 'controle de infeccao'] },
    ],
    dica: 'Exemplo de frase: “Realizei radiografias no leito com aparelho portátil em pacientes do pronto-socorro, cerca de 15 exames por plantão.”',
  },
  {
    id: 'tc-clinica',
    titulo: 'Técnico(a) em Radiologia — Tomografia',
    empresa: 'Clínica de diagnóstico por imagem',
    local: 'São José do Rio Preto – SP',
    regime: 'CLT · Escala 6x1, período diurno',
    resumo: 'Exames de tomografia computadorizada, com e sem contraste.',
    anuncio: [
      'Clínica de diagnóstico por imagem contrata Técnico(a) em Radiologia para o setor de tomografia computadorizada (TC).',
      'Atividades: realizar exames de TC seguindo os protocolos da clínica; preparo do paciente; apoio na administração de contraste; pós-processamento e reconstrução das imagens; envio ao sistema.',
      'Diferenciais: conhecimento em ressonância magnética, PACS e experiência em atendimento ao cliente.',
    ],
    cargoPalavras: ['radiologia', 'tomografia'],
    perguntas: [
      { id: 'escala', texto: 'Você tem disponibilidade para escala 6x1, com um sábado por mês?' },
    ],
    obrigatorios: [
      { id: 'tecnico', tipo: 'formacao', mesesConclusao: 2, obrigatorio: true,
        texto: 'Curso técnico em Radiologia concluído ou com conclusão em até 2 meses' },
      { id: 'crtr', tipo: 'crtr', obrigatorio: true,
        texto: 'Registro no CRTR ativo ou em andamento' },
      { id: 'tc', tipo: 'cursoOuEstagio', termos: ['tc'], obrigatorio: true,
        texto: 'Curso ou estágio em tomografia computadorizada' },
    ],
    pesos: { experiencia: 35, habilidades: 20, formacao: 30, especificidade: 10, completude: 5 },
    metaTermos: 5,
    metaHabilidades: 3,
    setores: ['tc'],
    cursosLigados: ['tomografia', 'tc', 'contraste', 'ressonancia', 'anatomia seccional', 'anatomia radiologica', 'pos processamento'],
    termos: [
      { id: 'tc', nome: 'tomografia computadorizada (TC)', peso: 'alto', variantes: ['tomografia computadorizada', 'tomografia', 'tomografias', 'tc', 'tomografo', 'tomografos'] },
      { id: 'protocolos', nome: 'protocolos', peso: 'alto', variantes: ['protocolo', 'protocolos'] },
      { id: 'preparo', nome: 'preparo do paciente', peso: 'alto', variantes: ['preparo do paciente', 'preparo dos pacientes', 'preparo', 'preparei', 'jejum'] },
      { id: 'contraste', nome: 'contraste', peso: 'alto', variantes: ['contraste', 'contrastes', 'contrastado', 'contrastados', 'meio de contraste', 'bomba injetora'] },
      { id: 'posproc', nome: 'pós-processamento', peso: 'alto', variantes: ['pos-processamento', 'pos processamento', 'processamento', 'processei', 'mpr', 'mip', 'reformatacao', 'reformatacoes'] },
      { id: 'reconstrucao', nome: 'reconstrução', peso: 'alto', variantes: ['reconstrucao', 'reconstrucoes', 'reconstrui', '3d'] },
      { id: 'rm', nome: 'ressonância magnética', peso: 'diferencial', variantes: ['ressonancia magnetica', 'ressonancia', 'rm'] },
      { id: 'pacs', nome: 'PACS', peso: 'diferencial', variantes: ['pacs'] },
      { id: 'cliente', nome: 'atendimento ao cliente', peso: 'diferencial', variantes: ['atendimento ao cliente', 'atendimento ao publico', 'recepcao de pacientes', 'atendimento humanizado'] },
    ],
    dica: 'Exemplo de frase: “Preparei pacientes para TC de abdome com contraste e fiz reconstruções multiplanares (MPR) seguindo o protocolo do setor.”',
  },
  {
    id: 'mamografia-rede',
    titulo: 'Técnico(a) em Radiologia — Mamografia',
    empresa: 'Rede de diagnóstico por imagem',
    local: 'São José do Rio Preto – SP',
    regime: 'CLT · Período diurno',
    resumo: 'Mamografias de rastreamento e diagnóstico, com foco no acolhimento.',
    anuncio: [
      'Rede de diagnóstico contrata Técnico(a) em Radiologia para o setor de mamografia.',
      'Atividades: realizar mamografias nas incidências crânio-caudal (CC) e médio-lateral oblíqua (MLO); posicionamento mamário e compressão adequada; acolhimento das pacientes; participar do controle de qualidade do mamógrafo.',
      'Diferenciais: densitometria óssea, mamografia digital, tomossíntese e atendimento humanizado.',
    ],
    cargoPalavras: ['radiologia', 'mamografia'],
    perguntas: [
      { id: 'sabado', texto: 'Você tem disponibilidade para trabalhar aos sábados pela manhã?' },
    ],
    obrigatorios: [
      { id: 'tecnico', tipo: 'formacao', mesesConclusao: 2, obrigatorio: true,
        texto: 'Curso técnico em Radiologia concluído ou com conclusão em até 2 meses' },
      { id: 'crtr', tipo: 'crtr', obrigatorio: true,
        texto: 'Registro no CRTR ativo ou em andamento' },
      { id: 'mamo', tipo: 'cursoOuEstagio', termos: ['mamografia'], obrigatorio: true,
        texto: 'Curso de mamografia ou estágio no setor de mamografia' },
    ],
    pesos: { experiencia: 30, habilidades: 20, formacao: 35, especificidade: 10, completude: 5 },
    metaTermos: 6,
    metaHabilidades: 3,
    setores: ['mamografia'],
    cursosLigados: ['mamografia', 'densitometria', 'tomossintese', 'mama', 'controle de qualidade', 'humanizacao'],
    termos: [
      { id: 'mamografia', nome: 'mamografia', peso: 'alto', variantes: ['mamografia', 'mamografias', 'mamografico', 'mamograficos'] },
      { id: 'mamografo', nome: 'mamógrafo', peso: 'alto', variantes: ['mamografo', 'mamografos'] },
      { id: 'posmamario', nome: 'posicionamento mamário', peso: 'alto', variantes: ['posicionamento mamario', 'posicionamento da mama', 'posicionamento das mamas', 'posicionei a mama'] },
      { id: 'ccmlo', nome: 'incidências CC e MLO', peso: 'alto', variantes: ['cc', 'mlo', 'incidencias cc e mlo'] },
      { id: 'craniocaudal', nome: 'crânio-caudal', peso: 'alto', variantes: ['cranio-caudal', 'craniocaudal', 'cranio caudal'] },
      { id: 'mlo', nome: 'médio-lateral oblíqua', peso: 'alto', variantes: ['medio-lateral obliqua', 'mediolateral obliqua', 'medio lateral obliqua', 'obliqua'] },
      { id: 'compressao', nome: 'compressão', peso: 'alto', variantes: ['compressao', 'compressor', 'comprimir'] },
      { id: 'acolhimento', nome: 'acolhimento', peso: 'alto', variantes: ['acolhimento', 'acolhi', 'acolher', 'acolhendo'] },
      { id: 'cq', nome: 'controle de qualidade', peso: 'alto', variantes: ['controle de qualidade', 'testes de constancia', 'phantom', 'simulador de mama'] },
      { id: 'densitometria', nome: 'densitometria óssea', peso: 'diferencial', variantes: ['densitometria ossea', 'densitometria', 'densitometro'] },
      { id: 'mamodigital', nome: 'mamografia digital', peso: 'diferencial', variantes: ['mamografia digital', 'mamografo digital'] },
      { id: 'tomossintese', nome: 'tomossíntese', peso: 'diferencial', variantes: ['tomossintese', 'dbt'] },
      { id: 'humanizacao', nome: 'humanização', peso: 'diferencial', variantes: ['humanizacao', 'humanizado', 'humanizada', 'atendimento humanizado'] },
    ],
    dica: 'Exemplo de frase: “Realizei mamografias nas incidências CC e MLO, com posicionamento mamário e compressão adequados, cerca de 20 pacientes por turno.”',
  },
];

/* Fila de concorrentes fictícios (mesma para sempre, para cada vaga). */
window.SIMULADOR_FILA = {
  total: 500,
  lidos: 40, // quantos currículos o recrutador abre
  grupos: [
    { parte: 0.6, media: 40, desvio: 12 }, // genéricos
    { parte: 0.3, media: 62, desvio: 10 }, // medianos
    { parte: 0.1, media: 82, desvio: 7 },  // fortes
  ],
};
