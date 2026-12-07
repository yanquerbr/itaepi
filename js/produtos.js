// ============================================================
//  PRODUTOS E KITS DA ITAEPI
//  Para mudar o catálogo, edite só este arquivo (Bloco de Notas).
//  - foto: nome do arquivo na pasta img (deixe "" se ainda não tem foto)
//  - opcoes: "tamanho", "numero", "cor", "corCapacete" ou "" (sem opção)
//  - ca: número do CA (deixe "" se ainda não tem)
//  - fotoPorOpcao: foto diferente para cada cor, ex.: { "Âmbar": "giroflex-ambar.webp", "Azul": "giroflex-azul.webp" }
//  - caPorOpcao: quando cada cor/tamanho tem um CA diferente, ex.: { "Preta": "42899", "Branca": "46933" }
// ============================================================

const CATEGORIAS = [
  { id: "luvas",        nome: "Luvas",             resumo: "Vaqueta, raspa, PU, nitrilon, látex, anticorte…", foto: "luva-vaqueta.webp" },
  { id: "calcados",     nome: "Calçados",          resumo: "Botinas bico PVC, composite, nobuck, manobreiro e sapato", foto: "botina-elastico.webp" },
  { id: "oculos",       nome: "Óculos",            resumo: "Águia, RJ e de sobrepor", foto: "oculos-aguia.webp" },
  { id: "capacetes",    nome: "Capacetes",         resumo: "Capacete de segurança", foto: "capacete.webp" },
  { id: "auditiva",     nome: "Proteção auditiva", resumo: "Plugs de silicone e espuma, abafador concha", foto: "plug-silicone-15db.webp" },
  { id: "visibilidade", nome: "Visibilidade",      resumo: "Colete, bandeirola e giroflex de sinalização", foto: "colete.webp" },
  { id: "solda",        nome: "Solda e raspa",     resumo: "Máscara de solda, avental, blusão e perneira de raspa", foto: "mascara-solda.webp" },
  { id: "pele",         nome: "Cremes e pele",     resumo: "Creme protetor, protetor solar e desengraxante", foto: "creme-luvex-special.webp" },
  { id: "chuva",        nome: "Chuva",             resumo: "Capa de chuva e conjuntos impermeáveis", foto: "capa-chuva-amarela.webp" }
];

const PRODUTOS = [
  // ---------- LUVAS ----------
  { id: "luva-vaqueta",      cat: "luvas", nome: "Luva Vaqueta Mista",        desc: "Couro resistente. Ideal para montagem, manutenção e uso geral.",      foto: "luva-vaqueta.webp",          opcoes: "tamanho", ca: "17074" },
  { id: "luva-pigmentada",   cat: "luvas", nome: "Luva Pigmentada (de pano)", desc: "Tricotada com pontos antiderrapantes. Preta ou branca.",            foto: "luva-pano.webp",             opcoes: "corLuva", caPorOpcao: { "Preta": "42899", "Branca": "46933" } },
  { id: "luva-pu",           cat: "luvas", nome: "Luva PU",                   desc: "Leve e com ótimo tato para montagem e trabalhos de precisão.",       foto: "luva-pu.webp",               opcoes: "tamanhoMG", caPorOpcao: { "M (8)": "42405", "G (9)": "32034" } },
  { id: "luva-nitrilon",     cat: "luvas", nome: "Luva Nitrilon",             desc: "Palma emborrachada que segura firme, mesmo com óleo e umidade.",     foto: "luva-nitrilon.webp",         opcoes: "tamanhoMG", ca: "42409" },
  { id: "luva-latex",        cat: "luvas", nome: "Luva Látex",                desc: "Protege as mãos na limpeza e no contato com água e produtos.",       foto: "luva-latex.webp",            opcoes: "tamanho", ca: "33333" },
  { id: "luva-vulcanizada",  cat: "luvas", nome: "Luva Vulcanizada",          desc: "Pega firme para carga, descarga e materiais pesados.",               foto: "luva-vulcanizada.webp",      opcoes: "tamanho", ca: "42252" },
  { id: "luva-anticorte",    cat: "luvas", nome: "Luva Anticorte",            desc: "Proteção contra cortes no manuseio de chapas e vidros.",             foto: "luva-anticorte.webp",        opcoes: "tamanho", ca: "32036" },
  { id: "luva-gorila",       cat: "luvas", nome: "Luva Gorila Anti-impacto",  desc: "Reforço no dorso contra pancadas e esmagamento.",                    foto: "luva-gorila.webp",           opcoes: "tamanho", ca: "38257" },
  { id: "luva-raspa-curta",  cat: "luvas", nome: "Luva Raspa Curta",          desc: "Couro de raspa para serviços pesados e abrasivos.",                  foto: "luva-raspa-curta.webp",      opcoes: "", ca: "12869" },
  { id: "luva-raspa",        cat: "luvas", nome: "Luva Raspa Cano Longo",     desc: "Protege mãos e antebraços do calor e das fagulhas da solda.",        foto: "luva-raspa.webp",            opcoes: "" },
  { id: "luva-alta-temp",    cat: "luvas", nome: "Luva Alta Temperatura",     desc: "Para solda e trabalhos perto de calor intenso.",                     foto: "luva-alta-temperatura.webp", opcoes: "", ca: "39333" },

  // ---------- CALÇADOS ----------
  { id: "botina-pvc",       cat: "calcados", nome: "Botina de Elástico Bico de PVC", desc: "Calça fácil, biqueira de PVC e sem partes de metal: serve também para eletricista.", foto: "botina-elastico.webp",  opcoes: "numero", ca: "37385" },
  { id: "botina-composite", cat: "calcados", nome: "Botina Bico Composite",          desc: "Biqueira de composite: leve, não conduz eletricidade nem frio.",                  foto: "botina-composite.webp", opcoes: "numero", ca: "45682" },
  { id: "botina-nobuck",    cat: "calcados", nome: "Botina Nobuck Marluvas",         desc: "Couro nobuck com cadarço, confortável e resistente.",                             foto: "botina-nobuck.webp",    opcoes: "numero", ca: "45611" },
  { id: "botina-manobreiro", cat: "calcados", nome: "Botina Manobreiro Bracol",      desc: "Cano mais alto com cadarço, mais firmeza no tornozelo.",                          foto: "botina-manobreiro.webp", opcoes: "numero", ca: "48582" },
  { id: "sapato-sem-bico",  cat: "calcados", nome: "Sapato sem Bico",                desc: "Sapato de segurança baixo, leve para o dia a dia.",                               foto: "sapato-sem-bico.webp",  opcoes: "numero", ca: "16478" },

  // ---------- ÓCULOS ----------
  { id: "oculos-aguia",    cat: "oculos", nome: "Óculos Águia",       desc: "4 cores: incolor, cinza, verde e amarelo.", foto: "oculos-aguia.webp",    opcoes: "cor", ca: "34653" },
  { id: "oculos-rj",       cat: "oculos", nome: "Óculos RJ",          desc: "Haste regulável. 4 cores: incolor, cinza, verde e amarelo.", foto: "oculos-rj.webp", opcoes: "cor", ca: "9722" },
  { id: "oculos-sobrepor", cat: "oculos", nome: "Óculos de Sobrepor", desc: "Usa por cima dos óculos de grau. Lente incolor ou escura.", foto: "oculos-sobrepor.webp", opcoes: "lente2", caPorOpcao: { "Incolor": "6942", "Escura": "35763" } },

  // ---------- CABEÇA, OUVIDO E VISIBILIDADE ----------
  { id: "capacete", cat: "capacetes",    nome: "Capacete de Segurança", desc: "Protege a cabeça contra quedas de objetos e batidas. Várias cores.", foto: "capacete.webp", opcoes: "corCapacete", ca: "31469", fotoPorOpcao: { "Branco": "capacete-branco.webp", "Amarelo": "capacete-amarelo.webp", "Azul": "capacete-azul.webp", "Vermelho": "capacete-vermelho.webp", "Verde": "capacete-verde.webp", "Laranja": "capacete-laranja.webp", "Cinza": "capacete-cinza.webp", "Preto": "capacete-preto.webp" } },
  { id: "plug-silicone-15", cat: "auditiva", nome: "Plug de Silicone 15dB",  desc: "Protetor de inserção reutilizável, com cordão e estojo.",       foto: "plug-silicone-15db.webp", opcoes: "", ca: "19578" },
  { id: "plug-silicone-18", cat: "auditiva", nome: "Plug de Silicone 18dB",  desc: "Mais atenuação de ruído, com cordão e estojo.",                  foto: "plug-silicone-18db.webp", opcoes: "", ca: "11512" },
  { id: "plug-espuma",      cat: "auditiva", nome: "Plug de Espuma",         desc: "Macio e descartável, se molda ao ouvido.",                       foto: "plug-espuma.webp",        opcoes: "", ca: "5674" },
  { id: "concha-capacete",  cat: "auditiva", nome: "Abafador Concha para Capacete", desc: "Encaixa no capacete de segurança.",                       foto: "concha-capacete.webp",    opcoes: "", ca: "28007" },
  { id: "concha-comum",     cat: "auditiva", nome: "Abafador Concha Comum",  desc: "Com arco na cabeça, para ruído alto e contínuo.",                foto: "concha-comum.webp",       opcoes: "", ca: "19079" },
  { id: "bandeirola", cat: "visibilidade", nome: "Bandeirola de Sinalização", desc: "Haste com bandeira refletiva para veículos e máquinas em obra e mineração.", foto: "bandeirola.webp", opcoes: "" },
  { id: "giroflex-dni", cat: "visibilidade", nome: "Giroflex Giroled DNI", desc: "Sinalizador de LED com ímã e plug para acendedor. Bivolt 12/24V, Ø10 x 18 cm.", foto: "giroflex-ambar.webp", opcoes: "corGiroflex", fotoPorOpcao: { "Âmbar": "giroflex-ambar.webp", "Azul": "giroflex-azul.webp" } },
  { id: "colete",   cat: "visibilidade", nome: "Colete Refletivo",      desc: "Deixa o trabalhador visível perto de máquinas e veículos.", foto: "colete.webp",   opcoes: "" },

  // ---------- SOLDA E RASPA ----------
  { id: "mascara-solda",       cat: "solda", nome: "Máscara de Solda",              desc: "Protege rosto e olhos da luz e das fagulhas da solda.", foto: "mascara-solda.webp",       opcoes: "", ca: "14202" },
  { id: "avental-raspa",       cat: "solda", nome: "Avental de Raspa sem Manga",    desc: "Protege o tronco e as pernas das fagulhas.",            foto: "avental-raspa.webp",       opcoes: "" },
  { id: "avental-raspa-manga", cat: "solda", nome: "Avental de Raspa com Manga",    desc: "Cobre também os braços para solda mais pesada.",        foto: "avental-raspa-manga.webp", opcoes: "" },
  { id: "blusao-raspa",        cat: "solda", nome: "Blusão de Raspa",               desc: "Proteção completa do tronco e dos braços.",             foto: "blusao-raspa.webp",        opcoes: "tamanho" },
  { id: "perneira-raspa",      cat: "solda", nome: "Perneira de Raspa",             desc: "Protege canelas e peito do pé das fagulhas.",           foto: "perneira-raspa.webp",      opcoes: "" },

  // ---------- CREMES E PELE ----------
  { id: "creme-luvex-special",  cat: "pele", nome: "Creme Protetor Luvex Special 200g",          desc: "Luva invisível para água, óleo e tinta. Sem silicone, grupo 3.",            foto: "creme-luvex-special.webp",        opcoes: "", ca: "51279" },
  { id: "creme-nutriex",        cat: "pele", nome: "Creme Protetor Nutriex Luva Química 200g",   desc: "Protege a pele de água, óleo e pintura. Sem silicone, grupo 3.",           foto: "creme-nutriex-luva-quimica.webp", opcoes: "", ca: "43802" },
  { id: "protetor-solar-luvex", cat: "pele", nome: "Protetor Solar Luvex UV FPS 30 120g",        desc: "Para quem trabalha no sol. Resistente à água, oil free.",                   foto: "protetor-solar-luvex.webp",       opcoes: "" },
  { id: "creme-desengraxante",  cat: "pele", nome: "Creme Desengraxante Mavaro 500g",            desc: "Limpa graxa e óleo das mãos sem abrasivo nem solvente.",                    foto: "creme-desengraxante.webp",        opcoes: "" },

  // ---------- CHUVA ----------
  { id: "capa-chuva-amarela",   cat: "chuva", nome: "Capa de Chuva Amarela",            desc: "Capa longa com capuz, fácil de ver na obra.",          foto: "capa-chuva-amarela.webp",          opcoes: "tamanho" },
  { id: "conjunto-transparente", cat: "chuva", nome: "Conjunto Capa de Chuva Transparente", desc: "Blusa com capuz e calça, leve e prática.",      foto: "conjunto-chuva-transparente.webp", opcoes: "tamanho" },
  { id: "conjunto-motoqueiro",  cat: "chuva", nome: "Conjunto Motoqueiro",              desc: "Jaqueta e calça impermeáveis para quem anda de moto.", foto: "conjunto-motoqueiro.webp",         opcoes: "tamanho" }
];

const KITS = [
  { id: "kit-pedreiro",  nome: "Kit Pedreiro",          itens: ["capacete", "oculos-aguia", "luva-pigmentada", "botina-pvc", "plug-silicone-15"] },
  { id: "kit-visitante", nome: "Kit Visitante de Obra", itens: ["capacete", "oculos-sobrepor", "colete"] },
  { id: "kit-soldador",  nome: "Kit Soldador",          itens: ["mascara-solda", "luva-raspa", "avental-raspa", "perneira-raspa", "botina-pvc", "oculos-aguia"] },
  { id: "kit-carga",     nome: "Kit Carga e Descarga",  itens: ["luva-vulcanizada", "botina-pvc", "colete", "capacete"] }
];

const OPCOES = {
  tamanho: { rotulo: "Tamanho",       valores: ["P", "M", "G", "XG"], padrao: "G" },
  numero:  { rotulo: "Numeração",     valores: ["35","36","37","38","39","40","41","42","43","44","45"], padrao: "41" },
  corCapacete: { rotulo: "Cor do capacete", valores: ["Branco", "Amarelo", "Azul", "Vermelho", "Verde", "Laranja", "Cinza", "Preto"], padrao: "Branco" },
  lente2:  { rotulo: "Lente", valores: ["Incolor", "Escura"], padrao: "Incolor" },
  corLuva: { rotulo: "Cor", valores: ["Preta", "Branca"], padrao: "Preta" },
  tamanhoMG: { rotulo: "Tamanho", valores: ["M (8)", "G (9)"], padrao: "G (9)" },
  corGiroflex: { rotulo: "Cor", valores: ["Âmbar", "Azul"], padrao: "Âmbar" },
  cor:     { rotulo: "Cor da lente",  valores: ["Incolor", "Cinza", "Verde", "Amarelo"], padrao: "Incolor" }
};

const LOJA = {
  whatsapp: "5537998038124",
  whatsappTexto: "(37) 99803-8124",
  email: "itaepi@hotmail.com",
  instagram: "itaepi_",
  mercadolivre: "https://lista.mercadolivre.com.br/_CustId_3666438530",
  // Banco de dados (Supabase). A chave abaixo é pública de propósito; NUNCA coloque aqui a chave "secret".
  supabaseUrl: "https://qxkbwjtiurutldbcvakx.supabase.co",
  supabaseKey: "sb_publishable_eQ_2DO_hzIFywUf2UyLJgg_K-BeDHQT",
  endereco: "Rua Joaquim Tavares, 29 – Vila Tavares, Itaúna – MG",
  referencia: "Em frente ao Posto Padre Eustáquio"
};
