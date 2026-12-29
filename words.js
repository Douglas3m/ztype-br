// Banco expandido de palavras em português (850+ palavras) com sistema anti-repetição (deck embaralhado)
// Exibidas com acentos e 'ç', mas aceitas na digitação com ou sem acento.
window.ZTypeWords = (() => {
  function normalizeText(str) {
    return str
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }

  function normalizeChar(ch) {
    if (!ch || ch.length !== 1) return '';
    return normalizeText(ch);
  }

  // 2-3 letras (mísseis teleguiados)
  const tiny = [
    'luz', 'sol', 'céu', 'paz', 'voz', 'mar', 'som', 'cor', 'dor', 'lei',
    'rei', 'sul', 'fim', 'gás', 'íon', 'eco', 'asa', 'aro', 'fio', 'pó',
    'fé', 'nó', 'pé', 'chá', 'mão', 'pão', 'cão', 'não', 'são', 'vão',
    'rã', 'lã', 'ímã', 'uva', 'ave', 'ovo', 'rio', 'dia', 'mês', 'ano',
    'vez', 'lar', 'par', 'bar', 'tom', 'dom', 'bem', 'mal', 'sal', 'mel',
    'cal', 'gol', 'elo', 'ode', 'era', 'ira', 'oro', 'ato', 'uso', 'via',
    'rua', 'lua', 'nua', 'sua', 'tua', 'meu', 'teu', 'seu', 'dez', 'mil',
    'cem', 'um', 'par', 'giz', 'noz', 'faz', 'diz', 'jaz', 'pôs', 'vê',
    'dá', 'há', 'lá', 'cá', 'já', 'só', 'vó', 'vô', 'fã', 'sã', 'vã',
    'oca', 'ola', 'uma', 'uns', 'bio', 'geo', 'neo', 'pro', 'sub', 'vip'
  ].filter(w => w.length >= 2 && w.length <= 3);

  // 4-5 letras (caças e interceptadores)
  const short = [
    'nave', 'fogo', 'raio', 'luar', 'onda', 'mapa', 'rumo', 'anel', 'foco',
    'fúria', 'névoa', 'óbvio', 'átomo', 'éter', 'saída', 'visão', 'ação',
    'chão', 'grão', 'leão', 'anão', 'maçã', 'caça', 'laço', 'aço', 'poço',
    'moço', 'peça', 'taça', 'raça', 'força', 'dança', 'lança', 'onça',
    'praça', 'graça', 'traço', 'braço', 'astro', 'pulso', 'laser', 'radar',
    'motor', 'metal', 'rocha', 'vento', 'nuvem', 'chuva', 'neve', 'gelo',
    'calor', 'vapor', 'brasa', 'chama', 'cinza', 'fumo', 'terra', 'mundo',
    'globo', 'polo', 'norte', 'leste', 'oeste', 'linha', 'ponto', 'curva',
    'plano', 'bloco', 'cubo', 'cone', 'arco', 'seta', 'alvo', 'tiro',
    'golpe', 'salto', 'voo', 'giro', 'ritmo', 'tempo', 'hora', 'ciclo',
    'fase', 'nível', 'grau', 'meta', 'rota', 'guia', 'sinal', 'aviso',
    'torre', 'base', 'porto', 'cais', 'farol', 'ponte', 'muro', 'porta',
    'chave', 'cofre', 'ouro', 'prata', 'ferro', 'cobre', 'zinco', 'vidro',
    'fibra', 'cabo', 'rede', 'nodo', 'dados', 'texto', 'letra', 'frase',
    'verso', 'livro', 'folha', 'pena', 'tinta', 'corvo', 'águia', 'tigre',
    'lobo', 'urso', 'cobra', 'peixe', 'coral', 'algas', 'areia', 'ilha',
    'costa', 'praia', 'monte', 'serra', 'vale', 'gruta', 'mata', 'selva',
    'campo', 'flor', 'fruto', 'raiz', 'galho', 'seiva', 'musgo', 'bambu',
    'cedro', 'pinho', 'palma', 'lírio', 'rosa', 'cravo', 'horta', 'pomar',
    'noite', 'tarde', 'manhã', 'alba', 'ocaso', 'bruma', 'garoa', 'geada',
    'vênus', 'marte', 'ópera', 'sonho', 'mente', 'alma', 'vida', 'sorte',
    'fado', 'mito', 'lenda', 'herói', 'sábio', 'mago', 'nobre', 'líder',
    'chefe', 'grupo', 'clã', 'tribo', 'amor', 'ouvir', 'falar', 'olhar',
    'andar', 'voar', 'subir', 'cair', 'abrir', 'criar', 'viver', 'saber',
    'poder', 'fazer', 'dizer', 'trair', 'gerar', 'girar', 'pular', 'tocar',
    'jogar', 'lutar', 'guiar', 'curar', 'solar', 'lunar', 'veloz', 'feroz',
    'audaz', 'capaz', 'sagaz', 'tenaz', 'feliz', 'dócil', 'fácil', 'ágeis',
    'útil', 'sutil', 'civil', 'móvel', 'nível', 'túnel', 'papel', 'anel',
    'farol', 'anzol', 'pinos', 'cubos', 'fases', 'ondas', 'raios', 'fogos',
    'canto', 'danço', 'sopro', 'vento', 'limpo', 'claro', 'escuro', 'novo',
    'velho', 'forte', 'fraco', 'largo', 'curto', 'longo', 'alto', 'baixo',
    'cheio', 'vazio', 'calmo', 'bravo', 'manso', 'justo', 'certo', 'falso',
    'pleno', 'denso', 'tenso', 'lento', 'breve', 'grave', 'suave', 'doce',
    'azedo', 'salga', 'morno', 'frio', 'seco', 'úmido', 'verde', 'azul',
    'roxo', 'preto', 'cinza', 'rubro', 'âmbar', 'prata', 'cromo', 'níveo'
  ].filter(w => w.length >= 4 && w.length <= 5);

  // 6-8 letras (cruzadores e naves principais)
  const medium = [
    'planeta', 'cometa', 'galáxia', 'órbita', 'foguete', 'estrela', 'sistema',
    'energia', 'escudo', 'painel', 'turbina', 'míssil', 'canhão', 'cristal',
    'silêncio', 'mistério', 'memória', 'história', 'vitória', 'glória',
    'coragem', 'destino', 'caminho', 'futuro', 'oceano', 'vulcão', 'trovão',
    'furacão', 'coração', 'estação', 'missão', 'pressão', 'tensão', 'versão',
    'razão', 'canção', 'lição', 'noção', 'opção', 'porção', 'sessão',
    'direção', 'proteção', 'solução', 'função', 'nação', 'criação', 'reação',
    'atenção', 'emoção', 'ilusão', 'invasão', 'explosão', 'colisão',
    'precisão', 'decisão', 'divisão', 'prisão', 'fusão', 'conexão',
    'reflexão', 'espaço', 'universo', 'eclipse', 'meteoro', 'satélite',
    'cápsula', 'comando', 'controle', 'bússola', 'antena', 'circuito',
    'bateria', 'reator', 'plasma', 'fóton', 'próton', 'nêutron', 'elétron',
    'quântica', 'matéria', 'gravitar', 'impulso', 'propelir', 'decolar',
    'pousar', 'flutuar', 'navegar', 'explorar', 'descobrir', 'avançar',
    'proteger', 'defender', 'disparar', 'acertar', 'destruir', 'superar',
    'vencer', 'brilhar', 'pulsar', 'vibrar', 'ressoar', 'ecoar', 'acelerar',
    'desviar', 'escapar', 'resistir', 'persistir', 'existir', 'floresta',
    'montanha', 'cascata', 'deserto', 'geleira', 'savana', 'planície',
    'pântano', 'estuário', 'alvorada', 'neblina', 'granizo', 'ciclone',
    'tsunami', 'avalanche', 'erosão', 'mineral', 'diamante', 'esmeralda',
    'safira', 'quartzo', 'granito', 'mármore', 'basalto', 'titânio',
    'alumínio', 'carbono', 'oxigênio', 'hélio', 'neônio', 'argônio',
    'silício', 'fósforo', 'enxofre', 'potássio', 'teclado', 'monitor',
    'arquivo', 'código', 'variável', 'funções', 'módulo', 'pacote',
    'servidor', 'cliente', 'browser', 'janela', 'botão', 'cursor',
    'ponteiro', 'imagem', 'gráfico', 'textura', 'sombra', 'espelho',
    'prisma', 'espectro', 'formato', 'modelo', 'padrão', 'harmonia',
    'melodia', 'sinfonia', 'acorde', 'timbre', 'volume', 'silhueta',
    'pintura', 'desenho', 'esboço', 'retrato', 'paisagem', 'cenário',
    'teatro', 'cinema', 'poesia', 'romance', 'crônica', 'capítulo',
    'símbolo', 'abismo', 'aliança', 'alquimia', 'amuleto', 'âncora',
    'apogeu', 'aquário', 'araçá', 'armadura', 'arsenal', 'artefato',
    'atalho', 'atitude', 'aurora', 'aventura', 'balanço', 'bandeira',
    'barreira', 'batalha', 'blindado', 'bloqueio', 'bravura', 'cadência',
    'calibre', 'camada', 'câmera', 'campanha', 'caravana', 'cascavel',
    'castelo', 'catálogo', 'caverna', 'centauro', 'cérebro', 'chaminé',
    'cilindro', 'cinturão', 'cidadela', 'clareira', 'colina', 'colônia',
    'combate', 'compacto', 'compasso', 'condutor', 'conflito', 'conjunto',
    'consolo', 'contato', 'contexto', 'contorno', 'corrente', 'cortina',
    'cruzador', 'cúpula', 'curioso', 'defensor', 'densidade', 'despertar',
    'detalhe', 'diálogo', 'dinâmica', 'distante', 'domínio', 'dragão',
    'duração', 'ecologia', 'edifício', 'efêmero', 'elemento', 'elevador',
    'emblema', 'emissário', 'empírico', 'encanto', 'enigma', 'entidade',
    'epopeia', 'equinócio', 'escada', 'esfera', 'esforço', 'espiral',
    'essência', 'estática', 'estrada', 'estreito', 'eterno', 'euforia',
    'evolução', 'exatidão', 'exército', 'expansão', 'extremo', 'fábrica',
    'fachada', 'faíscas', 'falcão', 'fantasia', 'fascínio', 'fenômeno',
    'ferragem', 'festival', 'fidelidade', 'filosofia', 'firmeza', 'flâmula',
    'flecha', 'formação', 'fortaleza', 'fórmula', 'fração', 'fragata',
    'fronteira', 'fulgor', 'fundação', 'garantia', 'garganta', 'gerador',
    'gigante', 'girassol', 'glaciar', 'guardião', 'guerreiro', 'habitante'
  ].filter(w => w.length >= 6 && w.length <= 8);

  // 9+ letras (fragatas e chefes)
  const long = [
    'asteroide', 'constelação', 'nebulosa', 'gravidade', 'velocidade',
    'trajetória', 'atmosfera', 'telescópio', 'astronauta', 'expedição',
    'comunicação', 'tecnologia', 'inteligência', 'eletricidade', 'magnetismo',
    'combustível', 'propulsão', 'temperatura', 'frequência', 'ressonância',
    'interferência', 'convergência', 'divergência', 'emergência', 'resistência',
    'persistência', 'consciência', 'experiência', 'competência', 'transparência',
    'criatividade', 'oportunidade', 'possibilidade', 'responsável', 'transformação',
    'reconstrução', 'civilização', 'imaginação', 'determinação', 'concentração',
    'sincronização', 'aceleração', 'teletransporte', 'hiperespaço', 'supernova',
    'extraterrestre', 'intergaláctico', 'extraordinário', 'revolucionário',
    'eletromagnético', 'programação', 'computação', 'informática', 'arquitetura',
    'engenharia', 'astronomia', 'astrofísica', 'matemática', 'geometria',
    'estatística', 'probabilidade', 'cibernética', 'robótica', 'automação',
    'criptografia', 'segurança', 'privacidade', 'conectividade', 'interatividade',
    'sustentável', 'biodiversidade', 'ecossistema', 'fotossíntese', 'metamorfose',
    'equilíbrio', 'movimento', 'estabilidade', 'flexibilidade', 'agilidade',
    'estratégia', 'coordenação', 'organização', 'planejamento', 'desenvolvimento',
    'aprendizagem', 'conhecimento', 'sabedoria', 'curiosidade', 'descoberta',
    'exploração', 'colonização', 'observatório', 'laboratório', 'planetário',
    'tempestade', 'relâmpago', 'crepúsculo', 'amanhecer', 'anoitecer',
    'hidrogênio', 'nitrogênio', 'calorímetro', 'barômetro', 'termômetro',
    'velocímetro', 'cronômetro', 'espectrômetro', 'acelerador', 'geradores',
    'transmissor', 'receptor', 'amplificador', 'condensador', 'transformador',
    'estabilizador', 'navegadores', 'comandante', 'esquadrão', 'almirante',
    'aerodinâmica', 'alinhamento', 'alternativa', 'antimatéria', 'arquipélago',
    'assimetria', 'atemporal', 'autenticidade', 'autonomia', 'balística',
    'bioluminescente', 'blindagem', 'calibragem', 'catapulta', 'centrífuga',
    'cibernético', 'circulação', 'claridade', 'coexistência', 'colaboração',
    'combinação', 'cometação', 'complexidade', 'compressão', 'configuração',
    'constância', 'continuidade', 'contraste', 'coordenada', 'correspondência',
    'cosmologia', 'cristalino', 'cronologia', 'curvatura', 'decifração',
    'defensiva', 'deliberação', 'densidade', 'descobertas', 'desempenho',
    'deslocamento', 'despertar', 'destinação', 'detonação', 'diferencial',
    'dimensões', 'dinamismo', 'direcionamento', 'disciplina', 'disposição',
    'distância', 'diversidade', 'eficiência', 'elasticidade', 'eletrônica',
    'elevação', 'emancipação', 'enciclopédia', 'engrenagem', 'enigmático',
    'entusiasmo', 'epicentro', 'equivalente', 'escaneamento', 'esplendor',
    'estelaridade', 'estrutura', 'evaporação', 'eventualidade', 'excelência',
    'excentricidade', 'expectativa', 'experimento', 'exponencial', 'extremidade',
    'fascinante', 'ferramenta', 'filamento', 'flutuação', 'fortificação',
    'fragmentação', 'fulminante', 'fundamental', 'galáctico', 'geodésica',
    'gravitacional', 'helicoidal', 'hemisfério', 'hiperbólico', 'hipervelocidade',
    'holograma', 'horizonte', 'identidade', 'iluminação', 'imensidão',
    'imortalidade', 'impulsionar', 'inabalável', 'incandescente', 'independência',
    'infinitude', 'infraestrutura', 'iniciativa', 'inovadores', 'inspiração',
    'instantâneo', 'instrumento', 'integridade', 'intensidade', 'intercepção',
    'interstellar', 'invencível', 'irradiação', 'lançamento', 'luminosidade',
    'magnificência', 'manutenção', 'mecanismo', 'meridiano', 'metrópole',
    'microscópio', 'milissegundo', 'miniatura', 'mitologia', 'modulação',
    'molecular', 'monumento', 'navegação', 'nebulosas', 'neutralizar',
    'nucleares', 'observação', 'obstáculo', 'onipotente', 'orientação',
    'oscilação', 'panorâmico', 'parabólico', 'paradigma', 'paralelismo',
    'partículas', 'passarela', 'patrulhamento', 'penetração', 'percepção',
    'perfeição', 'perímetro', 'perpetuidade', 'perspectiva', 'planetária',
    'plataforma', 'polaridade', 'potencial', 'precaução', 'predominante',
    'preparação', 'preservação', 'primordial', 'prioridade', 'processador',
    'profundidade', 'projéteis', 'proliferação', 'propagação', 'protagonista',
    'protótipo', 'proximidade', 'pulsação', 'quadrante', 'quantização',
    'radiação', 'rastreamento', 'reatividade', 'reconhecimento', 'recuperação',
    'redemoinho', 'refinamento', 'refrigeração', 'regeneração', 'relatividade',
    'repercussão', 'reprodução', 'reservatório', 'resiliência', 'resplendor',
    'retaliação', 'revelação', 'reverberação', 'salvamento', 'satélites',
    'sensibilidade', 'sentinela', 'sequência', 'serenidade', 'sinalização',
    'singularidade', 'sintetizador', 'sistemático', 'soberania', 'sobrecarga',
    'sobrevivência', 'solidariedade', 'sonoridade', 'sublimação', 'subterrâneo',
    'supercondutor', 'superfície', 'suprimento', 'suspensão', 'tecnológico',
    'telecomando', 'telemetria', 'telescópios', 'tempestades', 'termodinâmica',
    'território', 'totalidade', 'transcendência', 'transferência', 'transição',
    'transmissão', 'treinamento', 'triangulação', 'turbulência', 'ultravioleta',
    'unificação', 'universal', 'vantajoso', 'varredura', 'ventilação',
    'verificação', 'versatilidade', 'verticalidade', 'vibrações', 'vigilância',
    'virtualidade', 'visibilidade', 'vitalidade', 'volatilidade', 'vulcânico'
  ].filter(w => w.length >= 9);

  function dedupe(list) {
    return Array.from(new Set(list.map(w => w.trim().toLowerCase()).filter(w => /^[a-z]+$/.test(normalizeText(w)))));
  }

  const pools = {
    tiny: dedupe(tiny),
    short: dedupe(short),
    medium: dedupe(medium),
    long: dedupe(long)
  };

  // Baralhos embaralhados (Fisher-Yates) para evitar repetição de palavras entre ondas!
  const decks = { tiny: [], short: [], medium: [], long: [] };
  let customWords = [];

  function setCustomWords(rawText) {
    if (!rawText || !rawText.trim()) {
      customWords = [];
      resetSession();
      return 0;
    }
    const list = rawText
      .split(/[\n,;]+/)
      .map((w) => w.trim().toLowerCase())
      .filter((w) => w.length >= 2 && /^[a-z]+$/.test(normalizeText(w)));
    customWords = Array.from(new Set(list));
    resetSession();
    return customWords.length;
  }

  function getCustomWordsCount() {
    return customWords.length;
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function refillDeck(tier) {
    if (customWords.length >= 8) {
      decks[tier] = shuffle(customWords);
      return;
    }
    decks[tier] = shuffle(pools[tier] || pools.short);
  }

  function resetSession() {
    refillDeck('tiny');
    refillDeck('short');
    refillDeck('medium');
    refillDeck('long');
  }

  resetSession();

  function pickWord(tier, forbiddenFirstLetters) {
    const key = pools[tier] ? tier : 'short';
    if (decks[key].length === 0) {
      refillDeck(key);
    }

    // Procura a primeira palavra disponível no deck embaralhado cuja inicial não conflite
    for (let i = 0; i < decks[key].length; i++) {
      const w = decks[key][i];
      const first = normalizeChar(w[0]);
      if (first && !forbiddenFirstLetters.has(first)) {
        decks[key].splice(i, 1);
        return w;
      }
    }

    // Se todas as restantes do deck atual tiverem inicial ocupada, recarrega o deck e tenta
    refillDeck(key);
    for (let i = 0; i < decks[key].length; i++) {
      const w = decks[key][i];
      const first = normalizeChar(w[0]);
      if (first && !forbiddenFirstLetters.has(first)) {
        decks[key].splice(i, 1);
        return w;
      }
    }

    // Fallback final entre todos os pools
    const all = shuffle([...pools.short, ...pools.medium, ...pools.tiny, ...pools.long]);
    for (const w of all) {
      if (!forbiddenFirstLetters.has(normalizeChar(w[0]))) return w;
    }
    return null;
  }

  return {
    normalizeText,
    normalizeChar,
    pickWord,
    resetSession,
    setCustomWords,
    getCustomWordsCount,
    pools
  };
})();
