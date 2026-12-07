// ============================================================
//  DETALHES DE CADA PRODUTO (página do produto)
//  sobre: texto de apresentação · uso: indicado para · detalhes: características
//  cuidados: uso e conservação. Pode editar à vontade no Bloco de Notas.
// ============================================================
const DETALHES = {
  "luva-vaqueta": {
    sobre: "Luva de segurança com palma em couro vaqueta e dorso em raspa. Une a maciez e o tato do couro vaqueta com a resistência da raspa, sendo uma das luvas mais usadas no dia a dia da indústria e da construção.",
    uso: ["Montagem e manutenção mecânica", "Manuseio de peças, ferramentas e materiais secos", "Motoristas, operadores e serviços gerais"],
    detalhes: ["Palma em vaqueta: mais tato e conforto", "Dorso em raspa: mais resistência", "Punho com elástico para melhor ajuste", "Tamanhos P, M, G e XG"],
    cuidados: ["Evite contato com óleo e água em excesso, que ressecam o couro", "Guarde em local seco e arejado"]
  },
  "luva-pigmentada": {
    sobre: "Luva tricotada em fios de algodão e poliéster com pontos de PVC (pigmentos) na palma, que aumentam a aderência. Leve, ventilada e econômica, é ideal para trabalhos leves que pedem firmeza na pega.",
    uso: ["Construção civil e manuseio de tijolos e blocos", "Almoxarifado, logística e carga leve", "Jardinagem e serviços gerais"],
    detalhes: ["Pontos antiderrapantes na palma", "Tecido que deixa a mão respirar", "Disponível nas cores preta e branca", "Punho em malha elástica"],
    cuidados: ["Não indicada para corte, calor ou produtos químicos", "Pode ser lavada à mão com sabão neutro"]
  },
  "luva-pu": {
    sobre: "Luva de malha fina com palma revestida em poliuretano (PU). Oferece muito tato e precisão, mantendo boa aderência e proteção contra abrasão leve.",
    uso: ["Montagem de peças pequenas e eletrônicos", "Indústria automotiva e metalúrgica leve", "Manuseio de peças secas ou levemente oleosas"],
    detalhes: ["Revestimento de PU na palma e pontas dos dedos", "Dorso sem revestimento, mais ventilado", "Excelente tato para trabalhos de precisão", "Tamanhos M (8) e G (9), com CA próprio de cada tamanho"],
    cuidados: ["Não indicada para corte, calor ou produtos químicos", "Substitua quando o revestimento começar a soltar"]
  },
  "luva-nitrilon": {
    sobre: "Luva de malha com palma emborrachada e acabamento rugoso, que garante pega firme mesmo em superfícies molhadas. Protege contra abrasão e dá segurança no manuseio de materiais pesados e úmidos.",
    uso: ["Construção civil, concreto e alvenaria", "Manuseio de materiais molhados ou com óleo leve", "Agricultura, jardinagem e carga e descarga"],
    detalhes: ["Banho emborrachado na palma com textura antiderrapante", "Dorso ventilado", "Tamanhos M (8) e G (9)"],
    cuidados: ["Lave com água e sabão neutro e deixe secar à sombra", "Não use perto de fontes de calor"]
  },
  "luva-latex": {
    sobre: "Luva de borracha natural (látex) de cano longo, que forma uma barreira contra água e produtos de limpeza. Bicolor e com boa elasticidade, é muito usada em limpeza pesada.",
    uso: ["Limpeza e conservação", "Manuseio de produtos de limpeza e água", "Cozinhas industriais e lavagem em geral"],
    detalhes: ["Cano longo que protege também o punho", "Palma com relevo antiderrapante", "Tamanhos P, M, G e XG"],
    cuidados: ["Pessoas alérgicas a látex não devem usar", "Lave e deixe secar do avesso antes de guardar"]
  },
  "luva-vulcanizada": {
    sobre: "Luva tricotada com banho de borracha vulcanizada na palma e nos dedos. Muito resistente à abrasão e com ótima aderência, é a escolha clássica para quem pega peso.",
    uso: ["Carga e descarga", "Construção civil, ferragens e madeira", "Manuseio de materiais ásperos e pesados"],
    detalhes: ["Banho de borracha rugosa na palma", "Alta resistência à abrasão", "Dorso em malha ventilada", "Tamanhos P, M, G e XG"],
    cuidados: ["Não indicada para produtos químicos", "Guarde longe do sol para a borracha não ressecar"]
  },
  "luva-anticorte": {
    sobre: "Luva tricotada com fios de alta resistência ao corte e palma revestida para melhor pega. Protege as mãos no manuseio de materiais cortantes sem perder a destreza.",
    uso: ["Manuseio de chapas metálicas e estamparia", "Vidraçarias e marmorarias", "Indústria de autopeças e reciclagem"],
    detalhes: ["Fibras resistentes ao corte", "Palma revestida para aderência", "Boa destreza para trabalhos finos", "Tamanhos P, M, G e XG"],
    cuidados: ["Protege contra corte, não contra perfuração por pontas", "Substitua se houver fios rompidos"]
  },
  "luva-gorila": {
    sobre: "Luva com proteção extra no dorso contra impactos e esmagamento. Indicada para atividades pesadas em que as mãos correm risco de pancadas.",
    uso: ["Mineração e petróleo", "Construção pesada e montagem industrial", "Operação de máquinas e manutenção pesada"],
    detalhes: ["Reforços no dorso e nos dedos contra impacto", "Palma com boa aderência", "Tamanhos P, M, G e XG"],
    cuidados: ["Confira se o tamanho fica firme na mão: luva folgada reduz a proteção", "Lave à mão e seque à sombra"]
  },
  "luva-raspa-curta": {
    sobre: "Luva em couro raspa, de cano curto. Robusta e resistente à abrasão, é uma luva de uso geral para serviços pesados.",
    uso: ["Serviços gerais pesados", "Manuseio de materiais ásperos, pedras e madeira", "Pequenos serviços de solda e corte"],
    detalhes: ["Couro raspa resistente", "Cano curto, mais prático no dia a dia"],
    cuidados: ["Evite molhar; se molhar, seque à sombra", "Não indicada para produtos químicos"]
  },
  "luva-raspa": {
    sobre: "Luva em couro raspa de cano longo, que protege as mãos e os antebraços. Essencial para soldadores e trabalhos com fagulhas e respingos.",
    uso: ["Solda elétrica e oxicorte", "Fundição e serralheria", "Manuseio de materiais ásperos"],
    detalhes: ["Couro raspa resistente", "Cano longo que cobre o antebraço"],
    cuidados: ["Para calor intenso, prefira a Luva Alta Temperatura", "Guarde seca e longe de óleo"]
  },
  "luva-alta-temp": {
    sobre: "Luva de couro para trabalhos perto de calor intenso. Com cano longo, protege mãos e antebraços de calor, respingos de solda e fagulhas.",
    uso: ["Solda TIG, MIG e eletrodo", "Fornos, fundição e forjaria", "Manuseio de peças aquecidas"],
    detalhes: ["Couro reforçado com isolamento térmico", "Cano longo"],
    cuidados: ["Não segure peças muito quentes por muito tempo", "Confira o limite de temperatura no CA"]
  },
  "botina-pvc": {
    sobre: "Botina de segurança de elástico com biqueira de PVC. Calça e tira com facilidade e, por não ter partes metálicas, também atende quem trabalha com eletricidade.",
    uso: ["Construção civil e indústria em geral", "Eletricistas", "Uso diário em obras e fábricas"],
    detalhes: ["Biqueira de PVC que protege os dedos", "Elástico lateral para calçar fácil", "Sem componentes metálicos", "Numeração 35 a 45"],
    cuidados: ["Limpe com pano úmido e deixe secar à sombra", "Troque a palmilha quando estiver gasta"]
  },
  "botina-composite": {
    sobre: "Botina de segurança de elástico com biqueira de composite. Leve, não conduz eletricidade nem frio e protege os dedos contra impactos.",
    uso: ["Eletricistas e manutenção elétrica", "Indústria e construção civil", "Ambientes frios ou com detector de metais"],
    detalhes: ["Biqueira de composite, mais leve que a de aço", "Não conduz eletricidade nem frio", "Elástico lateral para calçar fácil", "Numeração 35 a 45"],
    cuidados: ["Limpe com pano úmido e deixe secar à sombra", "Não seque perto de fogo ou aquecedor"]
  },
  "botina-nobuck": {
    sobre: "Botina de segurança Marluvas em couro nobuck, com cadarço. Confortável e resistente, combina proteção com um visual mais moderno.",
    uso: ["Indústria e construção civil", "Supervisores e técnicos de campo", "Quem fica muitas horas de pé"],
    detalhes: ["Couro nobuck", "Fechamento com cadarço para ajuste firme", "Marca Marluvas", "Numeração 35 a 45"],
    cuidados: ["Limpe com escova macia; evite água em excesso", "Use produtos próprios para nobuck"]
  },
  "botina-manobreiro": {
    sobre: "Botina de segurança Bracol de cano mais alto e cadarço, com proteção extra sobre o peito do pé. Dá mais firmeza ao tornozelo em terrenos irregulares e serviços pesados.",
    uso: ["Solda e metalurgia", "Mineração e construção pesada", "Terrenos irregulares"],
    detalhes: ["Cano alto com cadarço", "Proteção sobre o peito do pé", "Marca Bracol", "Numeração 35 a 45"],
    cuidados: ["Limpe com pano úmido e hidrate o couro de vez em quando", "Seque à sombra"]
  },
  "sapato-sem-bico": {
    sobre: "Sapato de segurança baixo, sem biqueira, leve e confortável para o dia a dia. Indicado onde não há risco de queda de objetos sobre os pés.",
    uso: ["Serviços gerais e manutenção leve", "Almoxarifado e áreas administrativas da fábrica", "Indústria alimentícia e de serviços"],
    detalhes: ["Modelo baixo, leve", "Sem biqueira", "Solado antiderrapante", "Numeração 35 a 45"],
    cuidados: ["Onde houver risco de impacto nos pés, use botina com biqueira", "Limpe com pano úmido"]
  },
  "oculos-aguia": {
    sobre: "Óculos de segurança modelo Águia, leve e envolvente, com lente em policarbonato. Disponível em 4 cores de lente para diferentes ambientes.",
    uso: ["Incolor: ambientes internos e uso geral", "Cinza: trabalho ao ar livre, contra o sol", "Verde e amarelo: ambientes específicos e baixa luminosidade (amarelo)"],
    detalhes: ["Lente de policarbonato resistente a impacto", "Modelo envolvente com proteção lateral", "Leve e confortável", "Cores: incolor, cinza, verde e amarelo"],
    cuidados: ["Lave com água e sabão neutro; seque com pano macio", "Guarde em saquinho ou estojo para não riscar"]
  },
  "oculos-rj": {
    sobre: "Óculos de segurança modelo RJ, com hastes reguláveis em tamanho. Lente em policarbonato com proteção lateral, em 4 cores.",
    uso: ["Indústria em geral e manutenção", "Trabalho ao ar livre (lente cinza)", "Quem precisa ajustar o tamanho da haste"],
    detalhes: ["Hastes reguláveis", "Lente de policarbonato com proteção lateral", "Cores: incolor, cinza, verde e amarelo"],
    cuidados: ["Lave com água e sabão neutro", "Não limpe a lente com papel ou camisa"]
  },
  "oculos-sobrepor": {
    sobre: "Óculos de segurança de sobrepor, feitos para usar por cima dos óculos de grau. Protege olhos e laterais sem precisar tirar os óculos comuns.",
    uso: ["Quem usa óculos de grau", "Visitantes de obras e fábricas", "Lente escura: trabalho ao ar livre"],
    detalhes: ["Cabe por cima de óculos de grau", "Proteção frontal e lateral", "Lente incolor (CA 6942) ou escura (CA 35763)"],
    cuidados: ["Lave com água e sabão neutro", "Guarde em estojo"]
  },
  "capacete": {
    sobre: "Capacete de segurança com aba frontal e suspensão interna. Protege a cabeça contra queda de objetos e batidas, e as cores ajudam a identificar funções na obra.",
    uso: ["Construção civil e mineração", "Indústria e manutenção", "Visitantes de obra"],
    detalhes: ["Casco resistente a impacto", "Suspensão com ajuste de tamanho", "8 cores: branco, amarelo, azul, vermelho, verde, laranja, cinza e preto"],
    cuidados: ["Troque o capacete depois de qualquer impacto forte", "Não pinte nem fure o casco"]
  },
  "plug-silicone-15": {
    sobre: "Protetor auditivo tipo plug, em silicone, com cordão e estojo. Reutilizável, confortável e fácil de higienizar.",
    uso: ["Ambientes com ruído de máquinas", "Construção civil e oficinas", "Uso diário e contínuo"],
    detalhes: ["Atenuação de 15 dB", "Silicone macio com 3 abas", "Cordão para não perder", "Estojo para guardar"],
    cuidados: ["Lave com água e sabão neutro e guarde no estojo", "Uso individual: não compartilhe"]
  },
  "plug-silicone-18": {
    sobre: "Protetor auditivo tipo plug, em silicone, com cordão e estojo. Tem atenuação maior, para ambientes mais barulhentos.",
    uso: ["Ruído mais alto e contínuo", "Indústria metalúrgica e marcenaria", "Operadores de máquinas"],
    detalhes: ["Atenuação de 18 dB", "Silicone macio com abas", "Cordão e estojo"],
    cuidados: ["Lave com água e sabão neutro e guarde no estojo", "Uso individual"]
  },
  "plug-espuma": {
    sobre: "Protetor auditivo de espuma, macio e descartável. Ao ser inserido, a espuma se expande e se molda ao canal do ouvido.",
    uso: ["Visitantes e uso eventual", "Ruído contínuo na indústria", "Quem prefere um protetor bem macio"],
    detalhes: ["Espuma de expansão lenta", "Descartável", "Confortável para longos períodos"],
    cuidados: ["Enrole a espuma antes de colocar e segure alguns segundos", "Não reutilize por muitos dias"]
  },
  "concha-capacete": {
    sobre: "Abafador de ruído tipo concha para acoplar no capacete de segurança. Protege a audição sem precisar de arco na cabeça.",
    uso: ["Quem já usa capacete", "Construção civil e mineração", "Ruído alto e contínuo"],
    detalhes: ["Encaixa nas fendas laterais do capacete", "Conchas com almofadas macias", "Pode ser levantado quando não estiver em uso"],
    cuidados: ["Limpe as almofadas com pano úmido", "Troque as almofadas quando ressecarem"]
  },
  "concha-comum": {
    sobre: "Abafador de ruído tipo concha com arco sobre a cabeça. Prático de colocar e tirar, ideal para quem entra e sai de áreas barulhentas.",
    uso: ["Ruído alto e contínuo", "Marcenarias, serralherias e indústria", "Quem não usa capacete"],
    detalhes: ["Arco ajustável", "Conchas com almofadas macias", "Fácil de colocar e tirar"],
    cuidados: ["Limpe as almofadas com pano úmido", "Guarde sem deixar o arco aberto ao máximo"]
  },
  "bandeirola": {
    sobre: "Bandeirola de sinalização com haste flexível e bandeira em tela com faixas refletivas. Deixa veículos e máquinas visíveis de longe, inclusive em áreas com relevo e curvas.",
    uso: ["Veículos leves em mineração e grandes obras", "Pátios industriais e áreas com máquinas pesadas", "Sinalização de veículos de apoio"],
    detalhes: ["Haste alta e flexível", "Bandeira com faixas refletivas em X", "Fixação na carroceria ou no para-choque"],
    cuidados: ["Confira a fixação antes de rodar", "Troque a bandeira quando desbotar"]
  },
  "giroflex-dni": {
    sobre: "Sinalizador giratório de LED (giroled) da DNI, com base de ímã e plug para acendedor de cigarro. Instala em segundos no teto do veículo e liga direto no carro.",
    uso: ["Veículos de apoio e manutenção", "Empilhadeiras e máquinas em pátio", "Sinalização de emergência na estrada"],
    detalhes: ["Iluminação de LED", "Base com ímã: não precisa furar", "Plug para acendedor de cigarro", "Bivolt 12V/24V · Ø 10 x 18 cm", "Cores âmbar e azul"],
    cuidados: ["Âmbar é a cor mais comum para veículos de serviço; azul tem uso restrito por lei em vias públicas", "Limpe a lente com pano úmido"]
  },
  "colete": {
    sobre: "Colete refletivo com faixas prateadas que refletem a luz dos faróis. Deixa o trabalhador visível de dia e à noite, perto de veículos e máquinas.",
    uso: ["Obras em vias e sinalização de trânsito", "Pátios, logística e estacionamentos", "Visitantes de obras"],
    detalhes: ["Tecido em cor de alta visibilidade", "Faixas refletivas", "Fechamento frontal"],
    cuidados: ["Lave à mão com sabão neutro", "Troque quando as faixas perderem o brilho"]
  },
  "mascara-solda": {
    sobre: "Máscara de solda com visor para lente de proteção. Protege rosto e olhos da radiação, das fagulhas e dos respingos da solda.",
    uso: ["Solda elétrica com eletrodo", "Serralheria e manutenção", "Oficinas e metalúrgicas"],
    detalhes: ["Casco leve e resistente", "Visor para lente de solda", "Carneira ajustável na cabeça"],
    cuidados: ["Use a tonalidade de lente certa para cada tipo de solda", "Troque a lente de proteção quando estiver respingada"]
  },
  "avental-raspa": {
    sobre: "Avental de couro raspa sem manga, que protege tronco e pernas contra fagulhas, respingos e calor.",
    uso: ["Solda e oxicorte", "Serralheria e fundição", "Esmerilhamento"],
    detalhes: ["Couro raspa", "Tiras de amarração no pescoço e na cintura"],
    cuidados: ["Mantenha longe de óleo e graxa, que pegam fogo", "Guarde seco e pendurado"]
  },
  "avental-raspa-manga": {
    sobre: "Avental de couro raspa com mangas, que protege também os braços. Ideal para solda mais pesada e posições em que as fagulhas atingem os braços.",
    uso: ["Solda pesada e acima da cabeça", "Oxicorte e fundição", "Caldeiraria"],
    detalhes: ["Couro raspa", "Mangas inteiras"],
    cuidados: ["Mantenha longe de óleo e graxa", "Guarde seco e pendurado"]
  },
  "blusao-raspa": {
    sobre: "Blusão (jaqueta) de couro raspa com mangas longas. Protege tronco, costas e braços contra fagulhas e respingos de solda.",
    uso: ["Solda em várias posições", "Caldeiraria e estruturas metálicas", "Oxicorte"],
    detalhes: ["Couro raspa", "Mangas longas e gola", "Tamanhos P, M, G e XG"],
    cuidados: ["Mantenha longe de óleo e graxa", "Guarde seco e pendurado"]
  },
  "perneira-raspa": {
    sobre: "Perneira de couro raspa, que protege canelas e peito do pé contra fagulhas, respingos e pequenos impactos.",
    uso: ["Solda e oxicorte", "Roçagem e trabalhos rurais", "Esmerilhamento"],
    detalhes: ["Couro raspa", "Cobre canela e peito do pé"],
    cuidados: ["Use por cima da calça e da botina", "Guarde seca"]
  },
  "creme-luvex-special": {
    sobre: "Creme protetor para a pele Luvex Special, conhecido como \"luva invisível\". Forma uma película que protege mãos e braços contra água, óleo e tinta, e facilita a limpeza depois do trabalho.",
    uso: ["Mecânicos e pintores", "Gráficas e indústria", "Contato com óleo, graxa, tinta e água"],
    detalhes: ["Creme protetor grupo 3: água, óleo e tinta", "Sem silicone", "Visível sob luz UV (negra), para conferir a aplicação", "Com vitamina E, hipoalergênico", "Bisnaga de 200 g"],
    cuidados: ["Aplique nas mãos limpas e secas antes de começar", "Reaplique depois de lavar as mãos"]
  },
  "creme-nutriex": {
    sobre: "Creme protetor para a pele Nutriex Luva Química Plus, 3 em 1. Protege contra água, óleo e pintura e é dermatologicamente testado.",
    uso: ["Pintura e indústria química leve", "Mecânica e manutenção", "Contato frequente com água e óleo"],
    detalhes: ["Grupo 3: água, óleo e pintura resistente", "Sem silicone", "Visível sob luz negra", "Frasco de 200 g"],
    cuidados: ["Aplique nas mãos limpas e secas antes do trabalho", "Reaplique depois de lavar as mãos"]
  },
  "protetor-solar-luvex": {
    sobre: "Protetor solar Luvex UV FPS 30 para quem trabalha exposto ao sol. Resistente à água e oil free, não deixa a pele oleosa.",
    uso: ["Trabalho ao ar livre: obras, campo e vias", "Agricultura e jardinagem", "Garis, carteiros e entregadores"],
    detalhes: ["FPS 30 e FP-UVA 17", "Resistente à água", "Oil free, dermatologicamente testado", "Bisnaga de 120 g"],
    cuidados: ["Reaplique a cada 2 horas e depois de suar muito", "Use junto com boné ou chapéu"]
  },
  "creme-desengraxante": {
    sobre: "Creme desengraxante Mavaro para limpar mãos sujas de graxa, óleo e tinta. Limpa sem abrasivos nem solventes, mantendo a pele saudável.",
    uso: ["Mecânicos e oficinas", "Gráficas e manutenção", "Limpeza das mãos no fim do expediente"],
    detalhes: ["Sem abrasivo e sem solvente", "Remove graxa e óleo", "Pote de 500 g"],
    cuidados: ["Esfregue nas mãos secas e depois enxágue com água", "Use junto com o creme protetor para melhor resultado"]
  },
  "capa-chuva-amarela": {
    sobre: "Capa de chuva longa em PVC amarelo, com capuz. Protege do tempo chuvoso e a cor forte ajuda a ser visto na obra.",
    uso: ["Obras e trabalho ao ar livre na chuva", "Vigias e porteiros", "Agricultura"],
    detalhes: ["Capa longa com capuz", "Cor amarela de fácil visualização", "Fechamento frontal", "Tamanhos P, M, G e XG"],
    cuidados: ["Deixe secar aberta antes de guardar", "Não guarde dobrada molhada"]
  },
  "conjunto-transparente": {
    sobre: "Conjunto de chuva transparente com blusa com capuz e calça. Leve e prático para levar e vestir rápido.",
    uso: ["Trabalho ao ar livre em dias de chuva", "Entregadores e serviços externos", "Uso eventual"],
    detalhes: ["Blusa com capuz e calça", "Material leve e impermeável", "Tamanhos P, M, G e XG"],
    cuidados: ["Deixe secar antes de guardar", "Evite contato com pontas e quinas"]
  },
  "conjunto-motoqueiro": {
    sobre: "Conjunto de chuva para motociclista, com jaqueta e calça impermeáveis. Mais resistente, para quem roda todo dia.",
    uso: ["Motoboys e entregadores", "Quem vai de moto para o trabalho", "Serviços externos"],
    detalhes: ["Jaqueta e calça impermeáveis", "Material mais grosso e resistente", "Tamanhos P, M, G e XG"],
    cuidados: ["Deixe secar pendurado antes de guardar", "Lave com água e sabão neutro"]
  }
};
