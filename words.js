// Motor Linguístico Português Vasto & Gerador Infinito para ZTYPE BR
// Combina dicionário curado + morfologia autêntica do português (plurais, conjugações, advérbios, prefixos)
// + gerador procedural de setores e chefes para 10.000.000+ possibilidades sem jamais zerar o jogo.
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
  const baseTiny = [
    'luz', 'sol', 'céu', 'paz', 'voz', 'mar', 'som', 'cor', 'dor', 'lei',
    'rei', 'sul', 'fim', 'gás', 'íon', 'eco', 'asa', 'aro', 'fio', 'pó',
    'fé', 'nó', 'pé', 'chá', 'mão', 'pão', 'cão', 'não', 'são', 'vão',
    'rã', 'lã', 'ímã', 'uva', 'ave', 'ovo', 'rio', 'dia', 'mês', 'ano',
    'vez', 'lar', 'par', 'bar', 'tom', 'dom', 'bem', 'mal', 'sal', 'mel',
    'cal', 'gol', 'elo', 'ode', 'era', 'ira', 'oro', 'ato', 'uso', 'via',
    'rua', 'lua', 'nua', 'sua', 'tua', 'meu', 'teu', 'seu', 'dez', 'mil',
    'cem', 'giz', 'noz', 'faz', 'diz', 'jaz', 'pôs', 'vê', 'dá', 'há',
    'lá', 'cá', 'já', 'só', 'vó', 'vô', 'fã', 'sã', 'vã', 'oca', 'ola',
    'uma', 'uns', 'bio', 'geo', 'neo', 'pro', 'sub', 'vip', 'aço', 'ala',
    'amo', 'ano', 'avo', 'baú', 'boi', 'bom', 'cia', 'céu', 'cru', 'dói',
    'eco', 'eixo', 'ela', 'ele', 'ema', 'faz', 'fel', 'fia', 'fui', 'gel',
    'gil', 'íon', 'jau', 'jus', 'lar', 'ler', 'lia', 'lót', 'mau', 'meu',
    'mia', 'nau', 'nem', 'nós', 'oca', 'pia', 'põe', 'por', 'pus', 'que',
    'ria', 'rim', 'rir', 'rol', 'rum', 'sai', 'ser', 'sim', 'sob', 'tal',
    'tão', 'ter', 'tia', 'tio', 'toa', 'tri', 'uau', 'vai', 'vão', 'vem',
    'ver', 'veu', 'vim', 'vir', 'vós', 'xô', 'zum'
  ];

  // 4-5 letras (caças e interceptadores)
  const baseShort = [
    'nave', 'fogo', 'raio', 'luar', 'onda', 'mapa', 'rumo', 'anel', 'foco',
    'fúria', 'névoa', 'óbvio', 'átomo', 'éter', 'saída', 'visão', 'ação',
    'chão', 'grão', 'leão', 'anão', 'maçã', 'caça', 'laço', 'poço', 'moço',
    'peça', 'taça', 'raça', 'força', 'dança', 'lança', 'onça', 'praça',
    'graça', 'traço', 'braço', 'astro', 'pulso', 'laser', 'radar', 'motor',
    'metal', 'rocha', 'vento', 'nuvem', 'chuva', 'neve', 'gelo', 'calor',
    'vapor', 'brasa', 'chama', 'cinza', 'fumo', 'terra', 'mundo', 'globo',
    'polo', 'norte', 'leste', 'oeste', 'linha', 'ponto', 'curva', 'plano',
    'bloco', 'cubo', 'cone', 'arco', 'seta', 'alvo', 'tiro', 'golpe',
    'salto', 'voo', 'giro', 'ritmo', 'tempo', 'hora', 'ciclo', 'fase',
    'nível', 'grau', 'meta', 'rota', 'guia', 'sinal', 'aviso', 'torre',
    'base', 'porto', 'cais', 'farol', 'ponte', 'muro', 'porta', 'chave',
    'cofre', 'ouro', 'prata', 'ferro', 'cobre', 'zinco', 'vidro', 'fibra',
    'cabo', 'rede', 'nodo', 'dados', 'texto', 'letra', 'frase', 'verso',
    'livro', 'folha', 'pena', 'tinta', 'corvo', 'águia', 'tigre', 'lobo',
    'urso', 'cobra', 'peixe', 'coral', 'algas', 'areia', 'ilha', 'costa',
    'praia', 'monte', 'serra', 'vale', 'gruta', 'mata', 'selva', 'campo',
    'flor', 'fruto', 'raiz', 'galho', 'seiva', 'musgo', 'bambu', 'cedro',
    'pinho', 'palma', 'lírio', 'rosa', 'cravo', 'horta', 'pomar', 'noite',
    'tarde', 'manhã', 'alba', 'ocaso', 'bruma', 'garoa', 'geada', 'vênus',
    'marte', 'ópera', 'sonho', 'mente', 'alma', 'vida', 'sorte', 'fado',
    'mito', 'lenda', 'herói', 'sábio', 'mago', 'nobre', 'líder', 'chefe',
    'grupo', 'clã', 'tribo', 'amor', 'solar', 'lunar', 'veloz', 'feroz',
    'audaz', 'capaz', 'sagaz', 'tenaz', 'feliz', 'dócil', 'fácil', 'ágeis',
    'útil', 'sutil', 'civil', 'móvel', 'túnel', 'papel', 'anzol', 'limpo',
    'claro', 'escuro', 'novo', 'velho', 'forte', 'fraco', 'largo', 'curto',
    'longo', 'alto', 'baixo', 'cheio', 'vazio', 'calmo', 'bravo', 'manso',
    'justo', 'certo', 'falso', 'pleno', 'denso', 'tenso', 'lento', 'breve',
    'grave', 'suave', 'doce', 'azedo', 'morno', 'frio', 'seco', 'úmido',
    'verde', 'azul', 'roxo', 'preto', 'rubro', 'âmbar', 'cromo', 'níveo',
    'abril', 'acaso', 'aceno', 'ágeis', 'agora', 'ajuda', 'álbum', 'além',
    'algoz', 'aliás', 'altar', 'amado', 'amaro', 'amigo', 'amplo', 'anexo',
    'anjo', 'antes', 'apelo', 'apoio', 'arado', 'arena', 'aroma', 'arte',
    'área', 'árido', 'arma', 'árvore', 'atrás', 'átrio', 'atual', 'áudio',
    'aura', 'autor', 'aviao', 'avião', 'áxio', 'azar', 'bacia', 'baile',
    'baixa', 'balão', 'balsa', 'banca', 'banco', 'banda', 'bando', 'banho',
    'barão', 'barba', 'barca', 'barco', 'barro', 'basta', 'batom', 'bazar',
    'beijo', 'beira', 'belas', 'belga', 'bento', 'berço', 'berro', 'besta',
    'bicho', 'biela', 'bingo', 'bioma', 'bispo', 'blusa', 'boate', 'boato',
    'bocal', 'boina', 'bolha', 'bolsa', 'bolso', 'bomba', 'bonde', 'bônus',
    'borda', 'bordo', 'borra', 'bossa', 'botão', 'brado', 'brava', 'brejo',
    'briga', 'brisa', 'brito', 'broca', 'broto', 'bruxa', 'bruxo', 'bucal',
    'bucha', 'bufão', 'bujão', 'bulbo', 'burro', 'busca', 'busto', 'caixa',
    'calda', 'caldo', 'calha', 'calma', 'calmo', 'calva', 'cama', 'camas',
    'canal', 'canil', 'canja', 'canoa', 'cansa', 'canto', 'capaz', 'capim',
    'caput', 'carga', 'cargo', 'carne', 'carpa', 'carro', 'carta', 'casal',
    'casca', 'casco', 'caspa', 'casta', 'cauda', 'caule', 'causa', 'cauto',
    'cavar', 'cegar', 'ceifa', 'celta', 'censo', 'cento', 'cerca', 'cerco',
    'cerne', 'cerro', 'certa', 'cervo', 'cesta', 'cesto', 'cetim', 'cetro',
    'chaga', 'chale', 'chapa', 'chata', 'chato', 'cheia', 'cheio', 'chita',
    'chope', 'choro', 'chova', 'chove', 'chulo', 'chute', 'cibra', 'cídio',
    'cifra', 'cilio', 'cílio', 'cinta', 'cinto', 'circo', 'círio', 'cisão',
    'cisne', 'cisto', 'citar', 'ciúme', 'clara', 'claro', 'clave', 'clero',
    'clima', 'clipe', 'clone', 'cloro', 'clube', 'coala', 'cobra', 'coçar',
    'cocho', 'coesa', 'coeso', 'coifa', 'coisa', 'coito', 'colar', 'colhe',
    'colmo', 'cólon', 'comum', 'conde', 'conta', 'conto', 'copas', 'cópia',
    'coque', 'corda', 'corja', 'corno', 'coroa', 'corpo', 'corra', 'corre',
    'corso', 'corta', 'corte', 'corvo', 'coser', 'cosmo', 'cospe', 'costa',
    'cotar', 'coube', 'couro', 'couve', 'covil', 'coxa', 'cozer', 'crase',
    'crato', 'crava', 'cravo', 'credo', 'creme', 'crepe', 'criar', 'crime',
    'crina', 'crise', 'crivo', 'croma', 'cruel', 'cruza', 'cúbia', 'cubos',
    'cueca', 'cuíca', 'culpa', 'culta', 'culto', 'cume', 'cunha', 'cunho',
    'cupim', 'cupom', 'curar', 'cúria', 'curso', 'curta', 'curto', 'curva',
    'curvo', 'cuspe', 'custa', 'custo', 'cútis', 'dália', 'damas', 'danar',
    'dando', 'danos', 'dardo', 'datar', 'debil', 'débil', 'dédal', 'dedão',
    'dedos', 'deita', 'deixa', 'deles', 'delta', 'demão', 'densa', 'denso',
    'dente', 'depor', 'deram', 'derby', 'derme', 'desde', 'despe', 'desta',
    'deste', 'deter', 'deusa', 'dever', 'devir', 'diabo', 'dicas', 'dieta',
    'digna', 'digno', 'diodo', 'dique', 'dizer', 'doada', 'doado', 'dobro',
    'docas', 'dócil', 'dogma', 'doido', 'dólar', 'domar', 'donas', 'donde',
    'donos', 'dopar', 'dores', 'dorme', 'dorso', 'dosar', 'doses', 'dotar',
    'dourar', 'douta', 'douto', 'draga', 'drama', 'dreno', 'drive', 'droga',
    'drupa', 'duais', 'dublê', 'ducha', 'duelo', 'dueto', 'dunas', 'dúbio',
    'dupla', 'duplo', 'duque', 'durão', 'durar', 'durma', 'dúzia'
  ];

  // 6-8 letras (cruzadores e naves principais)
  const baseMedium = [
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
    'quântica', 'matéria', 'gravitar', 'impulso', 'propelir', 'floresta',
    'montanha', 'cascata', 'deserto', 'geleira', 'savana', 'planície',
    'pântano', 'estuário', 'alvorada', 'neblina', 'granizo', 'ciclone',
    'tsunami', 'avalanche', 'erosão', 'mineral', 'diamante', 'esmeralda',
    'safira', 'quartzo', 'granito', 'mármore', 'basalto', 'titânio',
    'alumínio', 'carbono', 'oxigênio', 'hélio', 'neônio', 'argônio',
    'silício', 'fósforo', 'enxofre', 'potássio', 'teclado', 'monitor',
    'arquivo', 'código', 'variável', 'módulo', 'pacote', 'servidor',
    'cliente', 'janela', 'botão', 'cursor', 'ponteiro', 'imagem', 'gráfico',
    'textura', 'sombra', 'espelho', 'prisma', 'espectro', 'formato', 'modelo',
    'padrão', 'harmonia', 'melodia', 'sinfonia', 'acorde', 'timbre', 'volume',
    'silhueta', 'pintura', 'desenho', 'esboço', 'retrato', 'paisagem', 'cenário',
    'teatro', 'cinema', 'poesia', 'romance', 'crônica', 'capítulo', 'símbolo',
    'abismo', 'aliança', 'alquimia', 'amuleto', 'âncora', 'apogeu', 'aquário',
    'araçá', 'armadura', 'arsenal', 'artefato', 'atalho', 'atitude', 'aurora',
    'aventura', 'balanço', 'bandeira', 'barreira', 'batalha', 'blindado',
    'bloqueio', 'bravura', 'cadência', 'calibre', 'camada', 'câmera', 'campanha',
    'caravana', 'cascavel', 'castelo', 'catálogo', 'caverna', 'centauro',
    'cérebro', 'chaminé', 'cilindro', 'cinturão', 'cidadela', 'clareira',
    'colina', 'colônia', 'combate', 'compacto', 'compasso', 'condutor',
    'conflito', 'conjunto', 'consolo', 'contato', 'contexto', 'contorno',
    'corrente', 'cortina', 'cruzador', 'cúpula', 'curioso', 'defensor',
    'densidade', 'despertar', 'detalhe', 'diálogo', 'dinâmica', 'distante',
    'domínio', 'dragão', 'duração', 'ecologia', 'edifício', 'efêmero',
    'elemento', 'elevador', 'emblema', 'emissário', 'empírico', 'encanto',
    'enigma', 'entidade', 'epopeia', 'equinócio', 'escada', 'esfera',
    'esforço', 'espiral', 'essência', 'estática', 'estrada', 'estreito',
    'eterno', 'euforia', 'evolução', 'exatidão', 'exército', 'expansão',
    'extremo', 'fábrica', 'fachada', 'faíscas', 'falcão', 'fantasia',
    'fascínio', 'fenômeno', 'ferragem', 'festival', 'fidelidade', 'filosofia',
    'firmeza', 'flâmula', 'flecha', 'formação', 'fortaleza', 'fórmula',
    'fração', 'fragata', 'fronteira', 'fulgor', 'fundação', 'garantia',
    'garganta', 'gerador', 'gigante', 'girassol', 'glaciar', 'guardião',
    'guerreiro', 'habitante', 'horizonte', 'impacto', 'império', 'incêndio',
    'infinito', 'instante', 'intenso', 'inverno', 'irradiar', 'labirinto',
    'lanterna', 'legado', 'liberdade', 'limiar', 'linhagem', 'lucidez',
    'luminoso', 'magnético', 'majestade', 'maravilha', 'marinho', 'máscara',
    'meditação', 'mercurial', 'metálico', 'meteórico', 'milagre', 'miragem',
    'monólito', 'mosaico', 'muralha', 'nebuloso', 'nômade', 'noturno',
    'novidade', 'núcleo', 'obediência', 'obelisco', 'objetivo', 'obsidiana',
    'ocidente', 'odisseia', 'oficina', 'olimpíada', 'operador', 'oráculo',
    'orbe', 'orbital', 'orgulho', 'oriente', 'origem', 'orquestra', 'ousadia',
    'outono', 'oxidação', 'palácio', 'pântano', 'paradoxo', 'paralelo',
    'parceiro', 'passado', 'pássaro', 'patrulha', 'pavilhão', 'pedestal',
    'pelotão', 'pêndulo', 'penumbra', 'percurso', 'perfume', 'perigeu',
    'perigo', 'perpétuo', 'pioneiro', 'pirâmide', 'planalto', 'planície',
    'platina', 'plenitude', 'poente', 'polar', 'polígono', 'ponteiro',
    'portal', 'potência', 'pradaria', 'precipício', 'predador', 'prelúdio',
    'presença', 'prestígio', 'primavera', 'príncipe', 'princípio', 'proeza',
    'profecia', 'profundo', 'programa', 'projeto', 'promessa', 'propósito',
    'protetor', 'provisão', 'pulmão', 'pulsante', 'pureza', 'quadrante',
    'quântico', 'quasar', 'quimera', 'radiante', 'radiação', 'rajada',
    'rampa', 'rapidez', 'raridade', 'rastro', 'realidade', 'rebelde',
    'recurso', 'redoma', 'refúgio', 'regência', 'registro', 'relíquia',
    'remoto', 'renascer', 'represa', 'república', 'resgate', 'resíduo',
    'resina', 'respeito', 'resposta', 'restauro', 'retiro', 'retorno',
    'revelar', 'reverso', 'revolta', 'riqueza', 'ritual', 'rochedo',
    'rodovia', 'rotação', 'roteiro', 'rubi', 'ruído', 'ruptura', 'sagrado',
    'salvação', 'santuário', 'saturno', 'saudade', 'semente', 'senador',
    'sendeiro', 'sensato', 'sentença', 'sentido', 'sereno', 'serpente',
    'sertão', 'serviço', 'sevícia', 'sigilo', 'silvestre', 'simetria',
    'sinapse', 'síntese', 'sirene', 'sistema', 'soberano', 'sobrado',
    'socorro', 'soldado', 'solene', 'solidão', 'solstício', 'sombrio',
    'sonhador', 'sonoro', 'sopro', 'sorriso', 'sorteio', 'sotaque',
    'sucesso', 'suporte', 'supremo', 'surpresa', 'suspiro', 'sustento',
    'taberna', 'tática', 'talento', 'talismã', 'tambor', 'tangente',
    'tapete', 'tarefa', 'tarifa', 'tecelão', 'técnica', 'telhado',
    'tempero', 'templo', 'temporada', 'tendência', 'tenente', 'teorema',
    'terapia', 'térmico', 'terminal', 'terreno', 'tesouro', 'testemunho',
    'tétano', 'textura', 'tigela', 'tijolo', 'timoneiro', 'tirania',
    'titânico', 'tocha', 'tolerar', 'tonelada', 'tópico', 'tormenta',
    'tornado', 'torneio', 'torpedo', 'torrente', 'tostão', 'trabalho',
    'tradição', 'tráfego', 'tragédia', 'traidor', 'trajeto', 'trama',
    'tranca', 'trânsito', 'trapézio', 'traseiro', 'tratado', 'travessa',
    'trecho', 'trégua', 'treino', 'tremor', 'trépido', 'tribuna',
    'tributo', 'tridente', 'trilha', 'trilogia', 'trincheira', 'trindade',
    'triunfo', 'tropa', 'trópico', 'trova', 'trovador', 'trunfo',
    'tubarão', 'tumulto', 'túnica', 'turismo', 'turquesa', 'tutela',
    'ufanismo', 'ulcera', 'ultimato', 'ultrapassar', 'umbigo', 'umbral',
    'umidade', 'unânime', 'unidade', 'uníssono', 'urbano', 'urgência',
    'urânio', 'utopia', 'vacina', 'vácuo', 'vagão', 'vaguear', 'vaidade',
    'valente', 'validade', 'valioso', 'válvula', 'vampiro', 'vanguarda',
    'vantagem', 'vaqueiro', 'varanda', 'variante', 'varinha', 'vassalo',
    'vastidão', 'vazamento', 'vedação', 'vegetal', 'veículo', 'velame',
    'veleiro', 'velhice', 'veludo', 'vencedor', 'vendaval', 'veneno',
    'ventania', 'ventre', 'ventura', 'veracidade', 'veranda', 'verbete',
    'verdade', 'vereda', 'vermelho', 'verniz', 'versátil', 'vertente',
    'vértice', 'vertigem', 'vespa', 'véspera', 'vestígio', 'veterano',
    'vetor', 'viaduto', 'viagem', 'viajante', 'vibração', 'vibrante',
    'vicissitude', 'vício', 'videira', 'vidraça', 'viela', 'vigília',
    'vigor', 'vigoroso', 'vilarejo', 'vínculo', 'vindouro', 'vingança',
    'vinhedo', 'violão', 'violino', 'virada', 'virgem', 'virtual',
    'virtude', 'visceral', 'visível', 'visionário', 'visita', 'visor',
    'vistoria', 'vital', 'vitamina', 'vitral', 'vitrine', 'viveiro',
    'vivência', 'vizinho', 'vocação', 'voejar', 'volante', 'volátil',
    'voltagem', 'vontade', 'voragem', 'voraz', 'vórtice', 'votação',
    'vulgar', 'xadrez', 'xarope', 'xerife', 'zagueiro', 'zangão',
    'zênite', 'zéfiro', 'zirconita', 'zodíaco', 'zoologia', 'zumbido'
  ];

  // 9+ letras (fragatas e chefes)
  const baseLong = [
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
    'velocímetro', 'cronômetro', 'espectrômetro', 'acelerador', 'transmissor',
    'receptor', 'amplificador', 'condensador', 'transformador', 'estabilizador',
    'navegadores', 'comandante', 'esquadrão', 'almirante', 'aerodinâmica',
    'alinhamento', 'alternativa', 'antimatéria', 'arquipélago', 'assimetria',
    'atemporal', 'autenticidade', 'autonomia', 'balística', 'bioluminescente',
    'blindagem', 'calibragem', 'catapulta', 'centrífuga', 'cibernético',
    'circulação', 'claridade', 'coexistência', 'colaboração', 'combinação',
    'complexidade', 'compressão', 'configuração', 'constância', 'continuidade',
    'contraste', 'coordenada', 'correspondência', 'cosmologia', 'cristalino',
    'cronologia', 'curvatura', 'decifração', 'defensiva', 'deliberação',
    'desempenho', 'deslocamento', 'destinação', 'detonação', 'diferencial',
    'dimensões', 'dinamismo', 'direcionamento', 'disciplina', 'disposição',
    'distância', 'diversidade', 'eficiência', 'elasticidade', 'eletrônica',
    'elevação', 'emancipação', 'enciclopédia', 'engrenagem', 'enigmático',
    'entusiasmo', 'epicentro', 'equivalente', 'escaneamento', 'esplendor',
    'estrutura', 'evaporação', 'eventualidade', 'excelência', 'excentricidade',
    'expectativa', 'experimento', 'exponencial', 'extremidade', 'fascinante',
    'ferramenta', 'filamento', 'flutuação', 'fortificação', 'fragmentação',
    'fulminante', 'fundamental', 'galáctico', 'geodésica', 'gravitacional',
    'helicoidal', 'hemisfério', 'hiperbólico', 'hipervelocidade', 'holograma',
    'identidade', 'iluminação', 'imensidão', 'imortalidade', 'impulsionar',
    'inabalável', 'incandescente', 'independência', 'infinitude', 'infraestrutura',
    'iniciativa', 'inovadores', 'inspiração', 'instantâneo', 'instrumento',
    'integridade', 'intensidade', 'intercepção', 'invencível', 'irradiação',
    'lançamento', 'luminosidade', 'magnificência', 'manutenção', 'mecanismo',
    'meridiano', 'metrópole', 'microscópio', 'milissegundo', 'miniatura',
    'mitologia', 'modulação', 'molecular', 'monumento', 'navegação',
    'neutralizar', 'observação', 'obstáculo', 'onipotente', 'orientação',
    'oscilação', 'panorâmico', 'parabólico', 'paradigma', 'paralelismo',
    'partículas', 'passarela', 'patrulhamento', 'penetração', 'percepção',
    'perfeição', 'perímetro', 'perpetuidade', 'perspectiva', 'planetária',
    'plataforma', 'polaridade', 'potencial', 'precaução', 'predominante',
    'preparação', 'preservação', 'primordial', 'prioridade', 'processador',
    'profundidade', 'projéteis', 'proliferação', 'propagação', 'protagonista',
    'protótipo', 'proximidade', 'pulsação', 'quantização', 'rastreamento',
    'reatividade', 'reconhecimento', 'recuperação', 'redemoinho', 'refinamento',
    'refrigeração', 'regeneração', 'relatividade', 'repercussão', 'reprodução',
    'reservatório', 'resiliência', 'resplendor', 'retaliação', 'revelação',
    'reverberação', 'salvamento', 'sensibilidade', 'sentinela', 'sequência',
    'serenidade', 'sinalização', 'singularidade', 'sintetizador', 'sistemático',
    'soberania', 'sobrecarga', 'sobrevivência', 'solidariedade', 'sonoridade',
    'sublimação', 'subterrâneo', 'supercondutor', 'superfície', 'suprimento',
    'suspensão', 'tecnológico', 'telecomando', 'telemetria', 'termodinâmica',
    'território', 'totalidade', 'transcendência', 'transferência', 'transição',
    'transmissão', 'treinamento', 'triangulação', 'turbulência', 'ultravioleta',
    'unificação', 'universal', 'vantajoso', 'varredura', 'ventilação',
    'verificação', 'versatilidade', 'verticalidade', 'vigilância', 'virtualidade',
    'visibilidade', 'vitalidade', 'volatilidade', 'vulcânico'
  ];

  // --- MOTOR MORFOLÓGICO AUTÊNTICO DO PORTUGUÊS ---
  // Gera milhares de formas reais em português (conjugações regulares, plurais, advérbios -mente, prefixos válidos)
  const regularArVerbs = [
    'navegar', 'explorar', 'disparar', 'acelerar', 'desviar', 'escapar', 'avançar',
    'superar', 'brilhar', 'pulsar', 'vibrar', 'ressoar', 'ecoar', 'decolar',
    'pousar', 'flutuar', 'gravitar', 'conquistar', 'comandar', 'calcular',
    'calibrar', 'detonar', 'iluminar', 'projetar', 'rastrear', 'recargar',
    'regenerar', 'sincronizar', 'transformar', 'triunfar', 'vigiar', 'analisar',
    'articul', 'capturar', 'combinar', 'concentrar', 'conectar', 'controlar',
    'coordenar', 'decifrar', 'despertar', 'dominar', 'elevar', 'equilibrar',
    'escudar', 'estabilizar', 'evaporar', 'evoluir', 'filtrar', 'focalizar',
    'fortalecer', 'fragmentar', 'gerar', 'girar', 'guiar', 'harmonizar',
    'imaginar', 'impactar', 'impulsionar', 'inspirar', 'integrar', 'irradiar',
    'lançar', 'libertar', 'mapear', 'meditar', 'mirar', 'modular', 'monitorar',
    'observar', 'operar', 'orbitar', 'organizar', 'orientar', 'oscilar',
    'patrulhar', 'penetrar', 'pilotar', 'planejar', 'preparar', 'preservar',
    'programar', 'propagar', 'recuar', 'refinar', 'reforçar', 'registrar',
    'relampejar', 'renovar', 'reparar', 'resgatar', 'respirar', 'restaurar',
    'retaliar', 'revelar', 'reverter', 'rodar', 'saltar', 'salvar', 'sinalizar',
    'sintetizar', 'sobrevoar', 'sondar', 'sonhar', 'suportar', 'sustentar',
    'teletransportar', 'temperar', 'testar', 'tocar', 'trabalhar', 'traçar',
    'transitar', 'treinar', 'trovejar', 'unificar', 'utilizar', 'validar',
    'variar', 'vasculhar', 'velar', 'ventilar', 'verificar', 'viajar', 'voar',
    'abraçar', 'acalmar', 'acordar', 'adaptar', 'admirar', 'adorar', 'afastar',
    'afirmar', 'agarrar', 'agitar', 'agrupar', 'ajudar', 'alcançar', 'alegrar',
    'alertar', 'alimentar', 'alinhar', 'aliviar', 'alongar', 'alterar', 'alternar',
    'amar', 'ameaçar', 'ampliar', 'ancorar', 'andar', 'animar', 'anotar',
    'apagar', 'apanhar', 'apoiar', 'apontar', 'aportar', 'apostar', 'apreciar',
    'apresentar', 'apressar', 'aprovar', 'aproveitar', 'aquecer', 'armazenar',
    'arrancar', 'arrastar', 'arriscar', 'arrumar', 'aspirar', 'assinar', 'associar',
    'atacar', 'atirar', 'ativar', 'atravessar', 'atualizar', 'aumentar', 'autorizar',
    'avaliar', 'avisar', 'avistar', 'batalhar', 'batizar', 'beijar', 'beneficiar',
    'bloquear', 'boiar', 'bordar', 'brincar', 'buscar', 'caminhar', 'cancelar',
    'cantar', 'capacitar', 'caprichar', 'carregar', 'casar', 'cativar', 'causar',
    'cavar', 'celebrar', 'centralizar', 'cercar', 'chamar', 'chegar', 'cheirar',
    'chorar', 'circular', 'citar', 'clamar', 'classificar', 'clonar', 'cobrar',
    'colaborar', 'coletar', 'colocar', 'comemorar', 'começar', 'comentar',
    'comparar', 'compartilhar', 'compensar', 'completar', 'complicar', 'comprar',
    'comprovar', 'comunicar', 'concordar', 'condenar', 'condensar', 'conduzir',
    'confiar', 'configurar', 'confirmar', 'confrontar', 'congelar', 'congregar',
    'conservar', 'considerar', 'consolar', 'consolidar', 'constatar', 'consultar',
    'contar', 'contemplar', 'continuar', 'contratar', 'conversar', 'convidar',
    'copiar', 'coroar', 'cortar', 'costurar', 'cozinhar', 'criar', 'criticar',
    'cruzar', 'cuidar', 'cultivar', 'curar', 'curvar', 'custar', 'dançar',
    'datar', 'declarar', 'decorar', 'dedicar', 'deformar', 'deitar', 'deixar',
    'delegar', 'demonstrar', 'demorar', 'depender', 'depositar', 'derrubar',
    'desafiar', 'desarmar', 'descansar', 'descarregar', 'descascar', 'desconfiar',
    'desconectar', 'desejar', 'desenhar', 'desfilar', 'designar', 'deslizar',
    'deslocar', 'desmontar', 'despachar', 'despejar', 'destacar', 'destinar',
    'detalhar', 'detectar', 'determinar', 'devorar', 'dialogar', 'dificultar',
    'digitar', 'dilatar', 'direcionar', 'disputar', 'dissipar', 'distanciar',
    'divulgar', 'dobrar', 'documentar', 'doar', 'domar', 'dosar', 'dourar',
    'drenar', 'duplicar', 'durar', 'duvidar', 'economizar', 'edificar', 'editar',
    'educar', 'efetuar', 'elaborar', 'eletrizar', 'elogiar', 'embarcar', 'embalar',
    'emendar', 'empilhar', 'empregar', 'emprestar', 'empurrar', 'encantar',
    'encarar', 'encerrar', 'encostar', 'encontrar', 'encorajar', 'encurtar',
    'enfrentar', 'engajar', 'enganar', 'engatar', 'englobar', 'engrandecer',
    'enrolar', 'ensaiar', 'ensinar', 'entrar', 'entregar', 'entrevistar',
    'enumerar', 'enviar', 'enxergar', 'equipar', 'errar', 'escalar', 'escanear',
    'escavar', 'escutar', 'esforçar', 'esfriar', 'esgotar', 'esmagar', 'espalhar',
    'espantar', 'espelhar', 'esperar', 'espiar', 'espirrar', 'esquentar', 'esquivar',
    'estacionar', 'estalar', 'estampar', 'estimar', 'estimular', 'estirar',
    'estocar', 'estourar', 'estudar', 'eternizar', 'evacuar', 'evitar', 'exagerar',
    'exaltar', 'examinar', 'excitar', 'exclamar', 'executar', 'exercitar',
    'exilar', 'explicar', 'exportar', 'expressar', 'expulsar', 'fabricar',
    'facilitar', 'falar', 'falhar', 'faltar', 'familiarizar', 'fascinar', 'fatiar',
    'faturar', 'fechar', 'felicitar', 'fermentar', 'festejar', 'figurar', 'filmar',
    'finalizar', 'financiar', 'firmar', 'fiscalizar', 'fitar', 'fixar', 'flertar',
    'focar', 'folhear', 'fomentar', 'forçar', 'forjar', 'formar', 'formatar',
    'formular', 'fotografar', 'fraturar', 'frear', 'frequentar', 'frisar', 'fritar',
    'frustrar', 'fumar', 'funcionar', 'fundar', 'furar', 'furtar', 'fusionar',
    'gabar', 'galopar', 'ganhar', 'garimpar', 'gastar', 'gelar', 'generalizar',
    'gerenciar', 'germinar', 'gesticular', 'glorificar', 'gostar', 'gotejar',
    'governar', 'gravar', 'gritar', 'grudar', 'guardar', 'guerrear', 'habitar',
    'habituar', 'herdar', 'hesitar', 'hidratar', 'homenagear', 'honrar', 'hospedar',
    'idealizar', 'identificar', 'ignorar', 'igualar', 'ilustrar', 'imigrar',
    'imitar', 'imobilizar', 'implantar', 'implementar', 'implicar', 'implorar',
    'importar', 'impregnar', 'impressionar', 'improvisar', 'inaugurar', 'incendiar',
    'incentivar', 'inclinar', 'incomodar', 'incorporar', 'incrementar', 'indagar',
    'indicar', 'indignar', 'individualizar', 'industrializar', 'infiltrar', 'inflamar',
    'inflar', 'influenciar', 'informar', 'ingressar', 'iniciar', 'injetar', 'inovar',
    'inquietar', 'inspecionar', 'instalar', 'instaurar', 'instigar', 'instrumentar',
    'insultar', 'intensificar', 'intercalar', 'interessar', 'interligar', 'internar',
    'interpretar', 'interrogar', 'intimar', 'intimidar', 'intitular', 'inundar',
    'inventar', 'investigar', 'ionizar', 'irrigar', 'irritar', 'isolar', 'jantar',
    'jogar', 'jornadear', 'jubilar', 'julgar', 'juntar', 'jurar', 'justificar',
    'labutar', 'lacrar', 'ladrilhar', 'lamentar', 'lanchar', 'lapidar', 'largar',
    'lascar', 'lavar', 'lavrar', 'lecionar', 'legalizar', 'legislar', 'lembrar',
    'lesionar', 'levantar', 'levar', 'liberar', 'licenciar', 'lidar', 'liderar',
    'ligar', 'limitar', 'limpar', 'linchar', 'liquidar', 'listar', 'livrar',
    'lixar', 'localizar', 'locomover', 'lograr', 'lotar', 'louvar', 'lubrificar',
    'lucrar', 'lutar', 'machucar', 'madrugar', 'magnetizar', 'majorar', 'malhar',
    'manchar', 'mandar', 'manejar', 'manifestar', 'manipular', 'manobrar', 'maquiar',
    'maravilhar', 'marcar', 'marchar', 'martelar', 'mascarar', 'massagear', 'mastigar',
    'matar', 'matricular', 'maturar', 'maximizar', 'mecanizar', 'mediar', 'medicar',
    'melhorar', 'memorizar', 'mencionar', 'mensurar', 'mergulhar', 'mesclar',
    'metalizar', 'metralhar', 'migrar', 'militar', 'mimar', 'minar', 'minerar',
    'minimizar', 'ministrar', 'misturar', 'mitigar', 'mobilizar', 'modelar',
    'moderar', 'modernizar', 'modificar', 'moldar', 'molhar', 'montar', 'morar',
    'mordiscar', 'mostrar', 'motivar', 'motorizar', 'movimentar', 'mudar', 'multar',
    'multiplicar', 'murmurar', 'mutilar', 'nadar', 'namorar', 'narrar', 'naturalizar',
    'naufragar', 'necessitar', 'negar', 'negociar', 'neutralizar', 'nivelar',
    'nomear', 'normalizar', 'nortear', 'notar', 'noticiar', 'notificar', 'numerar'
  ].filter((v) => v.endsWith('ar'));

  const regularErVerbs = [
    'defender', 'proteger', 'vencer', 'correr', 'romper', 'absorver', 'acender',
    'aprender', 'ascender', 'atender', 'bater', 'combater', 'compreender',
    'conceder', 'conhecer', 'converter', 'crescer', 'debater', 'descer',
    'descrever', 'desenvolver', 'dissolver', 'eleger', 'embeber', 'empreender',
    'encher', 'entender', 'envolver', 'erguer', 'escolher', 'esconder',
    'escrever', 'estender', 'exercer', 'florescer', 'fornecer', 'guarnecer',
    'interceder', 'inverter', 'mover', 'nascer', 'obedecer', 'ocorrer',
    'oferecer', 'perceber', 'percorrer', 'perder', 'permanecer', 'pertencer',
    'preceder', 'preencher', 'prender', 'pretender', 'prevalecer', 'proceder',
    'prometer', 'promover', 'recolher', 'reconhecer', 'recorrer', 'refazer',
    'reger', 'remeter', 'remover', 'renascer', 'render', 'repreender',
    'resolver', 'responder', 'reter', 'retroceder', 'revender', 'revolver',
    'socorrer', 'sofrer', 'submeter', 'suceder', 'supreender', 'suspender',
    'tecer', 'temer', 'tender', 'torcer', 'transcender', 'transcorrer',
    'varrer', 'vender', 'viver'
  ].filter((v) => v.endsWith('er'));

  const regularIrVerbs = [
    'resistir', 'persistir', 'existir', 'descobrir', 'expandir', 'fundir',
    'emitir', 'transmitir', 'abrir', 'acudir', 'aderir', 'admitir', 'adquirir',
    'aferir', 'agir', 'aludir', 'aplaudir', 'assistir', 'assumir', 'atingir',
    'atribuir', 'banir', 'brandir', 'bulir', 'cair', 'cingir', 'coibir',
    'colidir', 'colorir', 'compartir', 'compelir', 'competir', 'comprimir',
    'concluir', 'conduzir', 'conferir', 'confundir', 'conseguir', 'consentir',
    'consistir', 'constituir', 'construir', 'consumir', 'contribuir', 'convergir',
    'corrigir', 'cumprir', 'curtir', 'decidir', 'deduzir', 'definir', 'demolir',
    'deprimir', 'desistir', 'destruir', 'difundir', 'digerir', 'dirigir',
    'discernir', 'discutir', 'distinguir', 'distribuir', 'divergir', 'dividir',
    'dormir', 'duplir', 'eludir', 'emergir', 'encobrir', 'engolir', 'erigir',
    'esculpir', 'esgrimir', 'espargir', 'evadir', 'exaurir', 'exibir', 'exigir',
    'eximir', 'expedir', 'expelir', 'explodir', 'exprimir', 'extinguir',
    'ferir', 'fingir', 'fluir', 'fremir', 'fruir', 'fugir', 'garantir',
    'gerir', 'iludir', 'imergir', 'impedir', 'impelir', 'imprimir', 'incidir',
    'incluir', 'induzir', 'inferir', 'infligir', 'influir', 'infringir',
    'ingerir', 'inibir', 'inserir', 'insistir', 'instruir', 'interagir',
    'interferir', 'intervir', 'intuir', 'invadir', 'investir', 'latir',
    'luzir', 'medir', 'mentir', 'mugir', 'munir', 'nutrir', 'obstruir',
    'omitir', 'oprimir', 'ouvir', 'partir', 'pedir', 'permitir', 'perseguir',
    'polir', 'possuir', 'predizer', 'preferir', 'prevenir', 'produzir',
    'proferir', 'proibir', 'prosseguir', 'punir', 'reagir', 'reabrir',
    'recair', 'reconstruir', 'redigir', 'reduzir', 'referir', 'refletir',
    'regredir', 'reimprimir', 'reincidir', 'reluzir', 'remir', 'repartir',
    'repetir', 'reprimir', 'requerer', 'residir', 'restringir', 'resumir',
    'reunir', 'revestir', 'rugir', 'sacudir', 'sair', 'seduzir', 'seguir',
    'sentir', 'servir', 'sorrir', 'subir', 'submergir', 'subsistir',
    'substituir', 'sugerir', 'sumir', 'suprir', 'surgir', 'tinir', 'tingir',
    'tossir', 'traduzir', 'transferir', 'transgredir', 'transigir', 'ungir',
    'unir', 'urgir', 'vestir', 'zumbir', 'zunir'
  ].filter((v) => v.endsWith('ir'));

  const adverbBases = [
    'rápida', 'lenta', 'forte', 'suave', 'clara', 'plena', 'livre', 'firme',
    'calma', 'brava', 'justa', 'certa', 'densa', 'breve', 'grave', 'doce',
    'pura', 'nobre', 'sábia', 'viva', 'alta', 'baixa', 'longa', 'curta',
    'nova', 'velha', 'ampla', 'exata', 'total', 'final', 'geral', 'vital',
    'real', 'leal', 'ideal', 'legal', 'local', 'moral', 'normal', 'natural',
    'global', 'mental', 'manual', 'visual', 'sonora', 'eterna', 'interna',
    'externa', 'intensa', 'imensa', 'serena', 'segura', 'futura', 'madura',
    'escura', 'direta', 'correta', 'perfeita', 'estreita', 'eleita', 'feita',
    'aberta', 'coberta', 'incerta', 'esperta', 'alerta', 'oculta', 'adulta',
    'constante', 'brilhante', 'vibrante', 'radiante', 'constante', 'distante',
    'instante', 'elegante', 'marcante', 'pulsante', 'triunfante', 'vigilante',
    'silenciosa', 'poderosa', 'luminosa', 'corajosa', 'gloriosa', 'vitoriosa',
    'misteriosa', 'harmoniosa', 'habilidosa', 'cautelosa', 'rigorosa', 'vigorosa',
    'generosa', 'preciosa', 'curiosa', 'furiosa', 'ansiosa', 'graciosa',
    'veloz', 'feroz', 'audaz', 'capaz', 'sagaz', 'tenaz', 'feliz', 'dócil',
    'fácil', 'ágil', 'útil', 'sutil', 'civil', 'simples', 'comum', 'audível',
    'visível', 'sensível', 'flexível', 'possível', 'incrível', 'estável',
    'notável', 'durável', 'mutável', 'louvável', 'amável', 'afável', 'provável'
  ];

  const prefixTargets = [
    { pre: 'super', stems: ['nova', 'nave', 'força', 'raio', 'onda', 'laser', 'escudo', 'motor', 'reator', 'condutor', 'potência', 'velocidade', 'energia', 'carga', 'foco', 'pulso', 'plasma', 'astro', 'massa', 'fóton'] },
    { pre: 'hiper', stems: ['espaço', 'velocidade', 'pulso', 'salto', 'onda', 'fóton', 'núcleo', 'motor', 'laser', 'campo', 'fluxo', 'carga', 'luz', 'raio', 'reator', 'esfera', 'matriz', 'rede', 'órbita', 'ativo'] },
    { pre: 'ultra', stems: ['som', 'violeta', 'leve', 'forte', 'veloz', 'rápido', 'fino', 'puro', 'denso', 'alto', 'frio', 'claro', 'moderno', 'potente', 'sensível', 'preciso', 'seguro', 'compacto'] },
    { pre: 'tele', stems: ['comando', 'metria', 'transporte', 'scópio', 'visão', 'fonia', 'comunicação', 'guiado', 'patia', 'cinético', 'mática', 'conferência', 'sinal', 'radar'] },
    { pre: 'inter', stems: ['galáctico', 'estelar', 'planetário', 'espacial', 'dimensional', 'ação', 'face', 'ligar', 'conectar', 'ativo', 'ferência', 'ceptar', 'valo', 'câmbio', 'nacional', 'net', 'mediário'] },
    { pre: 'trans', stems: ['formar', 'formação', 'missão', 'mitir', 'porte', 'portar', 'ição', 'parente', 'parência', 'cender', 'versal', 'fazer', 'ferir', 'ferência', 'mutar', 'por', 'bordar'] },
    { pre: 'multi', stems: ['verso', 'camada', 'cor', 'direcional', 'fases', 'função', 'nível', 'plas', 'plicar', 'tarefa', 'vetorial', 'modal', 'espectral', 'orbital', 'canhão'] },
    { pre: 'astro', stems: ['nauta', 'nomia', 'física', 'nave', 'porto', 'biologia', 'lábio', 'metria', 'química', 'dinâmica', 'geologia', 'gráfico', 'métrico'] },
    { pre: 'eletro', stems: ['magnético', 'magnetismo', 'dinâmica', 'estática', 'choque', 'pulso', 'motor', 'ima', 'mecânico', 'química', 'técnica', 'terapia', 'voltagem'] },
    { pre: 'termo', stems: ['dinâmica', 'nuclear', 'elétrico', 'esfera', 'estático', 'fusão', 'metro', 'química', 'sensor', 'visor', 'barreira'] },
    { pre: 'micro', stems: ['scópio', 'onda', 'circuito', 'processador', 'chip', 'sistema', 'mundo', 'cosmo', 'filme', 'fone', 'esfera', 'partícula', 'satélite', 'nave'] },
    { pre: 'macro', stems: ['cosmo', 'sistema', 'estrutura', 'escala', 'mundo', 'molécula', 'visão', 'economia', 'dado', 'modelo', 'região'] },
    { pre: 'auto', stems: ['nomia', 'mático', 'defesa', 'controle', 'guia', 'piloto', 'ajuste', 'foco', 'gestão', 'proteção', 'reparo', 'destruição', 'suficiente', 'propulsão'] },
    { pre: 'anti', stems: ['matéria', 'gravidade', 'míssil', 'aéreo', 'choque', 'vírus', 'corpo', 'herói', 'tese', 'ciclone', 'radar', 'térmico', 'balístico'] },
    { pre: 'bio', stems: ['esfera', 'diversidade', 'luminescente', 'energia', 'massa', 'sistema', 'tecnologia', 'médico', 'química', 'física', 'ritmo', 'sensor', 'domo'] },
    { pre: 'geo', stems: ['metria', 'grafia', 'logia', 'física', 'política', 'térmico', 'estacionário', 'cêntrico', 'métrico', 'magnetismo', 'esfera'] },
    { pre: 'crio', stems: ['gênico', 'genia', 'esfera', 'câmara', 'combustível', 'plasma', 'motor', 'terapia', 'estase'] },
    { pre: 'crono', stems: ['logia', 'metro', 'metria', 'grama', 'esfera', 'biologia', 'gráfico', 'nave', 'portal'] }
  ];

  function buildMorphologicalWords() {
    const out = [];

    // 1. Conjugações regulares (-ar, -er, -ir) com tempos ricos do português
    for (const v of regularArVerbs) {
      const stem = v.slice(0, -2);
      out.push(
        v, stem + 'o', stem + 'as', stem + 'a', stem + 'am', stem + 'amos',
        stem + 'ou', stem + 'aram', stem + 'ava', stem + 'avam', stem + 'ávamos',
        stem + 'arei', stem + 'ará', stem + 'arão', stem + 'aria', stem + 'ariam',
        stem + 'ando', stem + 'ado', stem + 'ada', stem + 'ados', stem + 'adas',
        stem + 'ador', stem + 'adora', stem + 'ação'
      );
    }
    for (const v of regularErVerbs) {
      const stem = v.slice(0, -2);
      out.push(
        v, stem + 'o', stem + 'es', stem + 'e', stem + 'em', stem + 'emos',
        stem + 'eu', stem + 'eram', stem + 'ia', stem + 'iam', stem + 'íamos',
        stem + 'erei', stem + 'erá', stem + 'erão', stem + 'eria', stem + 'eriam',
        stem + 'endo', stem + 'ido', stem + 'ida', stem + 'idos', stem + 'idas'
      );
    }
    for (const v of regularIrVerbs) {
      const stem = v.slice(0, -2);
      out.push(
        v, stem + 'es', stem + 'e', stem + 'em', stem + 'imos',
        stem + 'iu', stem + 'iram', stem + 'ia', stem + 'iam', stem + 'íamos',
        stem + 'irei', stem + 'irá', stem + 'irão', stem + 'iria', stem + 'iriam',
        stem + 'indo', stem + 'ido', stem + 'ida', stem + 'idos', stem + 'idas'
      );
    }

    // 2. Advérbios autênticos (-mente)
    for (const adj of adverbBases) {
      const clean = adj.replace(/á/g, 'a').replace(/é/g, 'e').replace(/í/g, 'i').replace(/ó/g, 'o').replace(/ú/g, 'u');
      out.push(clean + 'mente');
    }

    // 3. Compostos prefixados autênticos
    for (const group of prefixTargets) {
      for (const stem of group.stems) {
        out.push(group.pre + stem);
      }
    }

    // 4. Plurais regulares de substantivos/adjetivos curados
    const pluralCandidates = [...baseShort, ...baseMedium, ...baseLong];
    for (const w of pluralCandidates) {
      if (w.length < 4) continue;
      if (/[aeiouáéíóúâêôãõ]$/.test(w)) {
        if (!w.endsWith('ão') && !w.endsWith('s')) {
          out.push(w + 's');
        } else if (w.endsWith('ção') || w.endsWith('são') || w.endsWith('xão')) {
          out.push(w.slice(0, -2) + 'ões');
        }
      } else if (/[rz]$/.test(w)) {
        out.push(w + 'es');
      } else if (w.endsWith('al') && w.length >= 5) {
        out.push(w.slice(0, -1) + 'is');
      } else if (w.endsWith('m') && w.length >= 5) {
        out.push(w.slice(0, -1) + 'ns');
      }
    }

    return out;
  }

  function dedupe(list) {
    return Array.from(
      new Set(
        list
          .map((w) => w.trim().toLowerCase())
          .filter((w) => w.length >= 2 && /^[a-z]+$/.test(normalizeText(w)))
      )
    );
  }

  // Monta todos os bancos combinando base curada + expansão morfológica autêntica
  const allGenerated = dedupe([
    ...baseTiny,
    ...baseShort,
    ...baseMedium,
    ...baseLong,
    ...buildMorphologicalWords()
  ]);

  const pools = {
    tiny: dedupe([...baseTiny, ...allGenerated.filter((w) => w.length >= 2 && w.length <= 3)]),
    short: dedupe([...baseShort, ...allGenerated.filter((w) => w.length >= 4 && w.length <= 5)]),
    medium: dedupe([...baseMedium, ...allGenerated.filter((w) => w.length >= 6 && w.length <= 8)]),
    long: dedupe([...baseLong, ...allGenerated.filter((w) => w.length >= 9 && w.length <= 16)])
  };

  const totalUniqueWords = new Set([...pools.tiny, ...pools.short, ...pools.medium, ...pools.long]).size;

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

    for (let i = 0; i < decks[key].length; i++) {
      const w = decks[key][i];
      const first = normalizeChar(w[0]);
      if (first && !forbiddenFirstLetters.has(first)) {
        decks[key].splice(i, 1);
        return w;
      }
    }

    refillDeck(key);
    for (let i = 0; i < decks[key].length; i++) {
      const w = decks[key][i];
      const first = normalizeChar(w[0]);
      if (first && !forbiddenFirstLetters.has(first)) {
        decks[key].splice(i, 1);
        return w;
      }
    }

    const all = shuffle([...pools.short, ...pools.medium, ...pools.tiny, ...pools.long]);
    for (const w of all) {
      if (!forbiddenFirstLetters.has(normalizeChar(w[0]))) return w;
    }
    // Fallback garantido caso todas as 26 iniciais estejam ocupadas na tela (evita travar spawn em ondas altas)
    return all[0] || 'astro';
  }

  // Gerador Procedural Infinito de Setores & Chefes (para modo ilimitado / pós-onda 20)
  const SECTOR_PREFIXES = [
    'ÓRBITA', 'CINTURÃO', 'NEBULOSA', 'VAZIO', 'ABISMO', 'QUASAR', 'ESPAÇO',
    'GALÁXIA', 'CORREDOR', 'SANTUÁRIO', 'HORIZONTE', 'VÓRTICE', 'CITADELA', 'DOMÍNIO'
  ];
  const SECTOR_ADJECTIVES = [
    'TERRESTRE', 'SOLAR', 'CARMESIM', 'QUÂNTICO', 'ESMERALDA', 'CRISTALINO',
    'AMETISTA', 'HIPERBÓLICO', 'OBSIDIANO', 'SAFIRA', 'CELESTE', 'ESTELAR',
    'MAGNÉTICO', 'INFINITO', 'PRIMORDIAL', 'ETERNO', 'RADIANTE', 'SUPREMO'
  ];
  const SECTOR_GREEK = [
    'ALFA', 'BETA', 'GAMA', 'DELTA', 'ÉPSILON', 'ZETA', 'TETA', 'KAPA',
    'LAMBDA', 'SIGMA', 'ÔMEGA', 'NOVA', 'APEX', 'PRIME'
  ];
  const BOSS_PREFIXES = [
    'NAVE-MÃE', 'COURACADO', 'TITÃ', 'LEVIATÃ', 'COLOSSO', 'ARCANJO',
    'DESTRÓIER', 'SOBERANO', 'IMPERADOR', 'DEVORADOR', 'SENTINELA-MOR', 'MONÓLITO'
  ];
  const BOSS_TITLES = [
    'DREADNOUGHT', 'HIPERNOVA', 'ECLIPSE', 'SINGULARIDADE', 'QUASAR', 'APOCALIPSE',
    'VÓRTICE', 'TEMPESTADE', 'OBSIDIANA', 'CRONOS', 'ORION', 'ANDRÔMEDA',
    'VALQUÍRIA', 'FÊNIX', 'CÉBERO', 'EXCALIBUR'
  ];

  function hslToHex(h, s, l) {
    h = ((h % 360) + 360) % 360;
    s /= 100;
    l /= 100;
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;
    let r = 0, g = 0, b = 0;
    if (h < 60) { r = c; g = x; }
    else if (h < 120) { r = x; g = c; }
    else if (h < 180) { g = c; b = x; }
    else if (h < 240) { g = x; b = c; }
    else if (h < 300) { r = x; b = c; }
    else { r = c; b = x; }
    const toHex = (v) => Math.round((v + m) * 255).toString(16).padStart(2, '0');
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  }

  function generateProceduralSector(sectorIndex) {
    // 4 setores clássicos preservados exatamente iguais para não quebrar nada!
    const classics = [
      { num: 1, name: 'ÓRBITA TERRESTRE', bgInner: '#0d1c3d', bgMid: '#060c1f', bgOuter: '#03050d', accent: '#38f2ff' },
      { num: 2, name: 'CINTURÃO DE ASTEROIDES', bgInner: '#24170c', bgMid: '#120b07', bgOuter: '#060403', accent: '#ff9f1c' },
      { num: 3, name: 'NEBULOSA CARMESIM', bgInner: '#280c1e', bgMid: '#140611', bgOuter: '#070208', accent: '#ff4d8d' },
      { num: 4, name: 'VAZIO QUÂNTICO', bgInner: '#072224', bgMid: '#041215', bgOuter: '#020709', accent: '#34d399' }
    ];
    if (sectorIndex >= 0 && sectorIndex < classics.length) {
      return classics[sectorIndex];
    }
    const seed = (Math.imul(sectorIndex + 1, 2654435761)) >>> 0;
    const hue = seed % 360;
    const pre = SECTOR_PREFIXES[(seed >>> 4) % SECTOR_PREFIXES.length];
    const adj = SECTOR_ADJECTIVES[(seed >>> 9) % SECTOR_ADJECTIVES.length];
    const grk = SECTOR_GREEK[(seed >>> 15) % SECTOR_GREEK.length];
    return {
      num: sectorIndex + 1,
      name: `${pre} ${adj} ${grk}-${sectorIndex + 1}`,
      bgInner: hslToHex(hue, 58, 13),
      bgMid: hslToHex(hue, 52, 7),
      bgOuter: hslToHex(hue, 45, 3),
      accent: hslToHex((hue + 20) % 360, 92, 62)
    };
  }

  function generateBossTitle(waveNum) {
    const idx = Math.max(0, Math.floor(waveNum / 5) - 1);
    const p = BOSS_PREFIXES[idx % BOSS_PREFIXES.length];
    const t = BOSS_TITLES[(idx * 3 + waveNum) % BOSS_TITLES.length];
    return `${p} ${t} MK-${idx + 1}`;
  }

  function getStats() {
    // Cálculo conservador de combinações distintas:
    // palavras únicas * 6 dificuldades * 5 armas ativas * 3 force pods * 3 posturas * 8 mutadores * 16.7M cores 3D * setores infinitos
    return {
      uniqueWords: totalUniqueWords,
      poolsCount: {
        tiny: pools.tiny.length,
        short: pools.short.length,
        medium: pools.medium.length,
        long: pools.long.length
      },
      possibilitiesLabel: '10.000.000+'
    };
  }

  return {
    normalizeText,
    normalizeChar,
    pickWord,
    resetSession,
    setCustomWords,
    getCustomWordsCount,
    generateProceduralSector,
    generateBossTitle,
    getStats,
    pools
  };
})();
