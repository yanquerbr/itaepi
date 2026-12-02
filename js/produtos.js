// ============================================================
//  PRODUTOS E KITS DA ITAEPI
//  Para mudar o catálogo, edite só este arquivo (Bloco de Notas).
//  - foto: nome do arquivo na pasta img (deixe "" se ainda não tem foto)
//  - opcoes: "tamanho", "numero", "cor" ou "" (sem opção)
//  - ca: número do CA (deixe "" se ainda não tem)
// ============================================================

const CATEGORIAS = [
  { id: "luvas",      nome: "Luvas",             resumo: "Vaqueta, pigmentada, anticorte, nitrílica…", foto: "luva-vaqueta.webp" },
  { id: "calcados",   nome: "Calçados",          resumo: "Botinas bico PVC, composite, elástico e eletricista", foto: "botina-elastico.webp" },
  { id: "oculos",     nome: "Óculos",            resumo: "Águia, RJ e de sobrepor", foto: "" },
  { id: "capacetes",  nome: "Capacetes",         resumo: "Capacete de segurança", foto: "" },
  { id: "auditiva",   nome: "Proteção auditiva", resumo: "Protetor auricular", foto: "" },
  { id: "visibilidade", nome: "Visibilidade",    resumo: "Colete refletivo", foto: "" },
  { id: "solda",      nome: "Solda",             resumo: "Máscara de solda", foto: "" }
];

const PRODUTOS = [
  // ---------- LUVAS ----------
  { id: "luva-vaqueta",     cat: "luvas", nome: "Luva Vaqueta Mista",      desc: "Couro resistente. Ideal para montagem, manutenção e uso geral.", foto: "luva-vaqueta.webp",    opcoes: "tamanho" },
  { id: "luva-pigmentada",  cat: "luvas", nome: "Luva Pigmentada",         desc: "Mais firmeza para segurar tijolos e ferramentas.",               foto: "luva-pigmentada.webp", opcoes: "tamanho" },
  { id: "luva-anticorte",   cat: "luvas", nome: "Luva Anticorte",          desc: "Proteção contra cortes no manuseio de chapas e vidros.",         foto: "luva-anticorte.webp",  opcoes: "tamanho" },
  { id: "luva-nitrilica",   cat: "luvas", nome: "Luva Nitrílica",          desc: "Resiste a óleo, graxa e produtos químicos leves.",               foto: "",                     opcoes: "tamanho" },
  { id: "luva-vulcanizada", cat: "luvas", nome: "Luva Vulcanizada",        desc: "Pega firme para carga, descarga e materiais pesados.",           foto: "",                     opcoes: "tamanho" },
  { id: "luva-raspa",       cat: "luvas", nome: "Luva Raspa Cano Longo",   desc: "Protege mãos e antebraços do calor e das fagulhas da solda.",    foto: "",                     opcoes: "" },

  // ---------- CALÇADOS ----------
  { id: "botina-pvc",       cat: "calcados", nome: "Botina Bico de PVC",       desc: "Biqueira de PVC: protege os dedos e é leve para o dia todo.", foto: "", opcoes: "numero", ca: "37385" },
  { id: "botina-composite", cat: "calcados", nome: "Botina Bico Composite",    desc: "Biqueira de composite: leve, não conduz eletricidade nem frio.", foto: "", opcoes: "numero", ca: "45682" },
  { id: "botina-elastico",    cat: "calcados", nome: "Botina de Elástico",    desc: "Calça fácil e protege os pés no dia a dia da obra.",   foto: "botina-elastico.webp", opcoes: "numero" },
  { id: "botina-cadarco",     cat: "calcados", nome: "Botina de Cadarço",     desc: "Mais firmeza no tornozelo para quem anda o dia todo.", foto: "",                     opcoes: "numero" },
  { id: "botina-eletricista", cat: "calcados", nome: "Botina de Eletricista", desc: "Sem partes de metal, própria para trabalho com eletricidade.", foto: "",              opcoes: "numero" },

  // ---------- ÓCULOS ----------
  { id: "oculos-aguia",    cat: "oculos", nome: "Óculos Águia",       desc: "4 cores: incolor, cinza, verde e amarelo.", foto: "", opcoes: "cor" },
  { id: "oculos-rj",       cat: "oculos", nome: "Óculos RJ",          desc: "4 cores: incolor, cinza, verde e amarelo.", foto: "", opcoes: "cor" },
  { id: "oculos-sobrepor", cat: "oculos", nome: "Óculos de Sobrepor", desc: "Usa por cima dos óculos de grau.",           foto: "", opcoes: "" },

  // ---------- OUTROS ----------
  { id: "capacete",        cat: "capacetes",    nome: "Capacete de Segurança", desc: "Protege a cabeça contra quedas de objetos e batidas.",       foto: "", opcoes: "" },
  { id: "protetor",        cat: "auditiva",     nome: "Protetor Auricular",    desc: "Reduz o ruído de máquinas e ferramentas.",                   foto: "", opcoes: "" },
  { id: "colete",          cat: "visibilidade", nome: "Colete Refletivo",      desc: "Deixa o trabalhador visível perto de máquinas e veículos.", foto: "", opcoes: "" },
  { id: "mascara-solda",   cat: "solda",        nome: "Máscara de Solda",      desc: "Protege rosto e olhos da luz e das fagulhas da solda.",      foto: "", opcoes: "" }
];

const KITS = [
  { id: "kit-pedreiro",  nome: "Kit Pedreiro",          itens: ["capacete", "oculos-aguia", "luva-pigmentada", "botina-elastico", "protetor"] },
  { id: "kit-visitante", nome: "Kit Visitante de Obra", itens: ["capacete", "oculos-sobrepor", "colete"] },
  { id: "kit-soldador",  nome: "Kit Soldador",          itens: ["mascara-solda", "luva-raspa", "botina-elastico", "oculos-aguia"] },
  { id: "kit-carga",     nome: "Kit Carga e Descarga",  itens: ["luva-vulcanizada", "botina-elastico", "colete", "capacete"] }
];

const OPCOES = {
  tamanho: { rotulo: "Tamanho",       valores: ["P", "M", "G", "XG"], padrao: "G" },
  numero:  { rotulo: "Numeração",     valores: ["35","36","37","38","39","40","41","42","43","44","45"], padrao: "41" },
  cor:     { rotulo: "Cor da lente",  valores: ["Incolor", "Cinza", "Verde", "Amarelo"], padrao: "Incolor" }
};

const LOJA = {
  whatsapp: "5537998038124",
  whatsappTexto: "(37) 99803-8124",
  email: "itaepi@hotmail.com",
  instagram: "itaepi_",
  mercadolivre: "https://lista.mercadolivre.com.br/_CustId_3666438530",
  endereco: "Rua Joaquim Tavares, 29 – Vila Tavares, Itaúna – MG",
  referencia: "Em frente ao Posto Padre Eustáquio"
};
