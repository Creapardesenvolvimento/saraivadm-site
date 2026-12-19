// Dados gerais da empresa. Alterar aqui atualiza o site inteiro
// (cabeçalho, rodapé, botões de WhatsApp e dados estruturados do Google).

export const site = {
  nome: 'Saraiva Design em Madeiras e Aços',
  nomeCurto: 'Saraiva Design',
  url: 'https://saraivadm.com.br',
  cnpj: '29.200.478/0001-47',
  email: 'contato@saraivadm.com.br',
  descricao:
    'Projetos sob medida em madeira e aço para transformar áreas externas. Pergolados, coberturas, forros e piso de madeira, desenvolvidos com técnica, qualidade e atenção aos detalhes.',

  telefones: [
    // WhatsApp comercial (cliente, 14/12/2026): usado em todos os botões de WhatsApp do site
    { exibicao: '11 5194 3920', whatsapp: '551151943920', tel: '+551151943920' },
    // Telefone fixo (sem WhatsApp)
    { exibicao: '19 4141 2204', whatsapp: null, tel: '+551941412204' },
  ],

  endereco: {
    rua: 'Av. Francisco Alfredo Júnior, 557',
    bairro: 'Swiss Park',
    cidade: 'Campinas',
    uf: 'SP',
    pais: 'BR',
    lat: -22.96106548984442,
    lng: -47.06469526309858,
  },

  // Perfis oficiais (copiados do site atual). Os preenchidos aparecem no rodapé e entram no schema (sameAs).
  redes: {
    instagram: 'https://www.instagram.com/saraivadesignoficial/',
    facebook: '',
    youtube: 'https://www.youtube.com/@saraivadesignoficial',
    pinterest: 'https://br.pinterest.com/saraivadesignoficial/',
    google: 'https://maps.google.com/?cid=9687738465255098180',
    tiktok: 'https://www.tiktok.com/@saraivadesignoficial',
    linkedin: 'https://www.linkedin.com/company/saraiva-design-em-madeirass/',
  },
};

/** Link de WhatsApp do atendimento principal, com mensagem pronta. */
export const whatsappUrl = (
  mensagem = 'Olá, vim do site oficial e gostaria de um orçamento.',
) => `https://wa.me/${site.telefones[0].whatsapp}?text=${encodeURIComponent(mensagem)}`;

/** Como cada produto aparece na mensagem de WhatsApp (lista do cliente, 14/12/2026).
 *  Fora da lista, vai o nome da página. */
const nomeNaMensagem: Record<string, string> = {
  'Pergolado em MLC': 'pergolado MLC',
  'Cobertura para pergolado': 'cobertura',
  'Telha para pergolado': 'telha',
  'Forro ripado': 'forro de madeira (ripado)',
  'Forro de lambril': 'forro de madeira (lambril)',
  'Pisos de madeira': 'piso de madeira',
  'Deck de madeira': 'deck',
};

/** "Olá, vim do site oficial, estou à procura de …" */
export const mensagemProcura = (oque: string) => `Olá, vim do site oficial, estou à procura de ${oque}.`;

/** Mensagem de WhatsApp das páginas de produto: igual em todos os botões da página. */
export const mensagemProduto = (nome: string) => {
  const proprio = /^Pergo(?!lado)/.test(nome); // PergoConfort, Pergokit (não "Pergolado")
  return mensagemProcura(nomeNaMensagem[nome] ?? (proprio ? nome : nome.charAt(0).toLowerCase() + nome.slice(1)));
};

/** Nome do produto da página (pelo endereço), se for uma página de produto do menu */
export const produtoDaPagina = (caminho: string): string | undefined => {
  const nomes: Record<string, string> = { '/deck-de-madeira/': 'Deck de madeira', '/mlc/': 'Pergolado em MLC', '/forro-de-madeira/': 'Forro de madeira', '/pergolado-de-madeira-campinas/': 'Pergolado de madeira em Campinas', '/pergolado-metalico-campinas/': 'Pergolado metálico em Campinas', '/piso-de-madeira-campinas/': 'Piso de madeira em Campinas', '/pergolado-de-madeira-sao-paulo/': 'Pergolado de madeira em São Paulo', '/pergolado-metalico-sao-paulo/': 'Pergolado metálico em São Paulo', '/piso-de-madeira-sao-paulo/': 'Piso de madeira em São Paulo', '/pergolado-de-madeira-valinhos/': 'Pergolado de madeira em Valinhos', '/pergolado-metalico-valinhos/': 'Pergolado metálico em Valinhos', '/piso-de-madeira-valinhos/': 'Piso de madeira em Valinhos', '/pergolado-de-madeira-vinhedo/': 'Pergolado de madeira em Vinhedo', '/pergolado-metalico-vinhedo/': 'Pergolado metálico em Vinhedo', '/piso-de-madeira-vinhedo/': 'Piso de madeira em Vinhedo', '/pergolado-de-madeira-indaiatuba/': 'Pergolado de madeira em Indaiatuba', '/pergolado-metalico-indaiatuba/': 'Pergolado metálico em Indaiatuba', '/piso-de-madeira-indaiatuba/': 'Piso de madeira em Indaiatuba', '/pergolado-metalico-itu/': 'Pergolado metálico em Itu', '/piso-de-madeira-itu/': 'Piso de madeira em Itu', '/pergolado-de-madeira-sorocaba/': 'Pergolado de madeira em Sorocaba', '/pergolado-metalico-sorocaba/': 'Pergolado metálico em Sorocaba', '/piso-de-madeira-sorocaba/': 'Piso de madeira em Sorocaba', '/pergolado-de-madeira-piracicaba/': 'Pergolado de madeira em Piracicaba', '/pergolado-metalico-piracicaba/': 'Pergolado metálico em Piracicaba', '/piso-de-madeira-piracicaba/': 'Piso de madeira em Piracicaba', '/pergolado-de-madeira-atibaia/': 'Pergolado de madeira em Atibaia', '/pergolado-metalico-atibaia/': 'Pergolado metálico em Atibaia', '/piso-de-madeira-atibaia/': 'Piso de madeira em Atibaia', '/pergolado-de-madeira-itatiba/': 'Pergolado de madeira em Itatiba', '/pergolado-metalico-itatiba/': 'Pergolado metálico em Itatiba', '/piso-de-madeira-itatiba/': 'Piso de madeira em Itatiba', '/pergolado-de-madeira-braganca-paulista/': 'Pergolado de madeira em Bragança Paulista', '/pergolado-metalico-braganca-paulista/': 'Pergolado metálico em Bragança Paulista', '/piso-de-madeira-braganca-paulista/': 'Piso de madeira em Bragança Paulista', '/pergolado-de-madeira-porto-feliz/': 'Pergolado de madeira em Porto Feliz', '/pergolado-metalico-porto-feliz/': 'Pergolado metálico em Porto Feliz', '/piso-de-madeira-porto-feliz/': 'Piso de madeira em Porto Feliz', '/pergolado-de-madeira-barueri/': 'Pergolado de madeira em Barueri', '/pergolado-metalico-barueri/': 'Pergolado metálico em Barueri', '/piso-de-madeira-barueri/': 'Piso de madeira em Barueri', '/pergolado-de-madeira-santana-de-parnaiba/': 'Pergolado de madeira em Santana de Parnaíba', '/pergolado-metalico-santana-de-parnaiba/': 'Pergolado metálico em Santana de Parnaíba', '/piso-de-madeira-santana-de-parnaiba/': 'Piso de madeira em Santana de Parnaíba', '/pergolado-de-madeira-cotia/': 'Pergolado de madeira em Cotia', '/pergolado-metalico-cotia/': 'Pergolado metálico em Cotia', '/piso-de-madeira-cotia/': 'Piso de madeira em Cotia', '/pergolado-de-madeira-aruja/': 'Pergolado de madeira em Arujá', '/pergolado-metalico-aruja/': 'Pergolado metálico em Arujá', '/piso-de-madeira-aruja/': 'Piso de madeira em Arujá', '/pergolado-de-madeira-mogi-das-cruzes/': 'Pergolado de madeira em Mogi das Cruzes', '/pergolado-metalico-mogi-das-cruzes/': 'Pergolado metálico em Mogi das Cruzes', '/piso-de-madeira-mogi-das-cruzes/': 'Piso de madeira em Mogi das Cruzes', '/pergolado-de-madeira-salto/': 'Pergolado de madeira em Salto', '/pergolado-metalico-salto/': 'Pergolado metálico em Salto', '/piso-de-madeira-salto/': 'Piso de madeira em Salto', '/pergolado-de-madeira-jaguariuna/': 'Pergolado de madeira em Jaguariúna', '/pergolado-metalico-jaguariuna/': 'Pergolado metálico em Jaguariúna', '/piso-de-madeira-jaguariuna/': 'Piso de madeira em Jaguariúna', '/pergolado-de-madeira-limeira/': 'Pergolado de madeira em Limeira', '/pergolado-metalico-limeira/': 'Pergolado metálico em Limeira', '/piso-de-madeira-limeira/': 'Piso de madeira em Limeira', '/pergolado-de-madeira-louveira/': 'Pergolado de madeira em Louveira', '/pergolado-metalico-louveira/': 'Pergolado metálico em Louveira', '/piso-de-madeira-louveira/': 'Piso de madeira em Louveira', '/pergolado-de-madeira-itupeva/': 'Pergolado de madeira em Itupeva', '/pergolado-metalico-itupeva/': 'Pergolado metálico em Itupeva', '/piso-de-madeira-itupeva/': 'Piso de madeira em Itupeva', '/pergolado-de-madeira-bertioga/': 'Pergolado de madeira em Bertioga', '/pergolado-metalico-bertioga/': 'Pergolado metálico em Bertioga', '/piso-de-madeira-bertioga/': 'Piso de madeira em Bertioga', '/pergolado-de-madeira-caraguatatuba/': 'Pergolado de madeira em Caraguatatuba', '/pergolado-metalico-caraguatatuba/': 'Pergolado metálico em Caraguatatuba', '/piso-de-madeira-caraguatatuba/': 'Piso de madeira em Caraguatatuba' };
  if (nomes[caminho]) return nomes[caminho];
  for (const item of menuCompleto) {
    if (item.href === caminho) return item.label;
    for (const f of item.filhos ?? []) {
      const sub = f.sub?.find((x) => x.href === caminho);
      if (sub) return sub.label;
      if (f.href === caminho) return f.label;
    }
  }
  return undefined;
};

/** Mensagem das páginas que não são de produto: diz de qual página o cliente veio. Sem página = home. */
export const mensagemFlutuante = (pagina?: string) =>
  pagina
    ? `Olá, vim do site oficial (página ${pagina}) e quero mais informações.`
    : 'Olá, vim do site oficial e quero mais informações.';

/** Link do botão flutuante, no formato api.whatsapp.com pedido pelo cliente. */
export const whatsappFlutuanteUrl = (pagina?: string, produto?: string) =>
  `https://api.whatsapp.com/send/?phone=${site.telefones[0].whatsapp}&text=${encodeURIComponent(
    produto ? mensagemProduto(produto) : mensagemFlutuante(pagina),
  )}&type=phone_number&app_absent=0`;

export const mapsUrl =`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.endereco.rua} - ${site.endereco.bairro}, ${site.endereco.cidade} - ${site.endereco.uf}`,
)}`;

export const wazeUrl = `https://waze.com/ul?ll=${site.endereco.lat},${site.endereco.lng}&navigate=yes`;

export interface ItemMenu {
  label: string;
  href?: string;
  /** Texto curto do mega menu (desktop) */
  descricao?: string;
  /** sub: links dentro de um cartão do menu (ex.: Forro de madeira → Forro ripado e Forro de lambril) */
  filhos?: { label: string; href: string; descricao?: string; sub?: { label: string; href: string }[] }[];
}

// Páginas ocultas: saem do menu, do rodapé, dos cards de produtos e do assistente, mas continuam no ar,
// no sitemap e no Google (já estavam indexadas no site antigo; algumas recebem visitas e anúncios).
// Para mostrar uma página de novo, basta tirá-la desta lista.
export const paginasOcultas = [
  '/telha-para-pergolado/',
  '/pergoplac/',
  '/brise-de-madeira/',
  '/caramanchao/',
  '/gazebo/',
  '/deck-modular/',
  '/deck-hidro-spa/',
  '/forro-de-madeira/',
];
export const paginaVisivel = (href: string) => !paginasOcultas.includes(href);

// Menu do topo. Os endereços são os mesmos do site antigo (preserva o SEO).
const menuCompleto: ItemMenu[] = [
  {
    label: 'Pergolados',
    descricao: 'Estruturas sob medida em madeira nobre, aço carbono e madeira laminada colada.',
    filhos: [
      { label: 'Pergolado de madeira', href: '/pergolado-de-madeira/', descricao: 'Garapeira tipo exportação, sob medida' },
      { label: 'Pergolado metálico', href: '/pergolado-metalico/', descricao: 'Aço carbono com tratamento anticorrosivo' },
      { label: 'Pergolado em MLC', href: '/mlc/', descricao: 'Madeira engenheirada para grandes vãos' },
    ],
  },
  {
    label: 'Coberturas',
    descricao: 'Proteção contra sol, chuva e calor com telhas exclusivas Saraiva Design.',
    filhos: [
      { label: 'Cobertura para pergolado', href: '/cobertura-para-pergolado/', descricao: 'Sistema completo com calhas e vedação' },
      { label: 'Telha para pergolado', href: '/telha-para-pergolado/', descricao: 'Translúcida, com proteção UV' },
      { label: 'PergoConfort', href: '/pergoconfort/', descricao: 'Telha exclusiva com 10 anos de garantia' },
      { label: 'PergoConfort Max', href: '/pergoconfort-max/', descricao: 'Termoacústica, máximo conforto' },
      { label: 'PergoPlac', href: '/pergoplac/', descricao: 'Placa térmica entre forro e cobertura' },
    ],
  },
  {
    label: 'Forros',
    descricao: 'Acabamentos naturais que trazem sombra, conforto térmico e beleza ao ambiente.',
    filhos: [
      { label: 'Forro de palha', href: '/forro-de-palha/', descricao: 'Natural e sintético, coleções exclusivas' },
      { label: 'Forro de bambu', href: '/forro-em-esteiras-de-bambu/', descricao: 'Esteiras artesanais tratadas' },
      // Forro de madeira agrupa o ripado e o lambril (cliente, 08/12/2026)
      {
        label: 'Forro de madeira',
        href: '/forro-ripado/',
        descricao: 'Madeira nobre sob medida',
        sub: [
          { label: 'Forro ripado', href: '/forro-ripado/' },
          { label: 'Forro de lambril', href: '/forro-de-lambril/' },
        ],
      },
    ],
  },
  { label: 'Pisos de madeira', href: '/pisos-de-madeira/' },
  { label: 'Deck', href: '/deck-de-madeira/' },
  {
    label: 'Outros',
    descricao: 'Soluções em madeira para completar o seu projeto de área externa.',
    filhos: [
      { label: 'Brise de madeira', href: '/brise-de-madeira/', descricao: 'Controle de luz e ventilação' },
      { label: 'Painel ripado', href: '/painel-ripado/', descricao: 'Paredes, fachadas e muros' },
      { label: 'Caramanchão', href: '/caramanchao/', descricao: 'Charme para jardins e piscinas' },
      { label: 'Gazebo', href: '/gazebo/', descricao: 'Estrutura independente para lazer' },
      { label: 'Pergokit', href: '/pergokit/', descricao: 'Kit completo para todo o Brasil' },
      { label: 'Deck modular', href: '/deck-modular/', descricao: 'Cumaru com fixação oculta' },
      { label: 'Deck hidro-spa', href: '/deck-hidro-spa/', descricao: 'Deck sob medida para hidro e spa' },
    ],
  },
];

const rodapeCompleto = [
  { label: 'Pergolado de madeira', href: '/pergolado-de-madeira/' },
  { label: 'Pergolado metálico', href: '/pergolado-metalico/' },
  { label: 'Pergolado MLC', href: '/mlc/' },
  { label: 'Cobertura para pergolado', href: '/cobertura-para-pergolado/' },
  { label: 'Telha para pergolado', href: '/telha-para-pergolado/' },
  { label: 'Forro de palha', href: '/forro-de-palha/' },
  { label: 'Forro de bambu', href: '/forro-em-esteiras-de-bambu/' },
  { label: 'Forro de madeira', href: '/forro-de-madeira/' },
  { label: 'Pisos de madeira', href: '/pisos-de-madeira/' },
  { label: 'Deck de madeira', href: '/deck-de-madeira/' },
  { label: 'Pergokit', href: '/pergokit/' },
  { label: 'Brise de madeira', href: '/brise-de-madeira/' },
  { label: 'PergoConfort', href: '/pergoconfort/' },
  { label: 'PergoConfort Max', href: '/pergoconfort-max/' },
  { label: 'PergoPlac', href: '/pergoplac/' },
  { label: 'Forro ripado', href: '/forro-ripado/' },
  { label: 'Forro de lambril', href: '/forro-de-lambril/' },
  { label: 'Painel ripado', href: '/painel-ripado/' },
  { label: 'Caramanchão', href: '/caramanchao/' },
  { label: 'Gazebo', href: '/gazebo/' },
  { label: 'Deck modular', href: '/deck-modular/' },
  { label: 'Deck hidro-spa', href: '/deck-hidro-spa/' },
];

export const menuPrincipal: ItemMenu[] = menuCompleto
  .map((item) => (item.filhos ? { ...item, filhos: item.filhos.filter((f) => paginaVisivel(f.href)) } : item))
  .filter((item) => (item.href ? paginaVisivel(item.href) : item.filhos!.length > 0));

export const rodapeProdutos = rodapeCompleto.filter((l) => paginaVisivel(l.href));

export const rodapeInstitucional = [
  { label: 'Sobre nós', href: '/institucional/' },
  { label: 'Portfólio', href: '/portfolio/' },
  { label: 'Antes e depois', href: '/antes-depois/' },
  { label: 'Catálogos', href: '/catalogos/' },
  { label: 'Parcerias', href: '/parcerias/' },
  { label: 'Trabalhe conosco', href: '/trabalhe-conosco/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Mídias', href: '/redes-sociais/' },
  { label: 'Contato', href: '/contato/' },
];

// Assistente de IA (chat no canto esquerdo). O servidor fica em public/assistente/chat.php
// e usa as variáveis de ambiente do Easypanel (ver docs/assistente-ia.md).
export const assistente = {
  ativo: true,
  // 'teste': só aparece para quem abriu o link de teste (/?cpai_teste=CHAVE). 'publico': para todos.
  modo: 'publico' as 'teste' | 'publico',
  nome: 'Assistente Saraiva',
  boasVindas:
    'Olá! Posso tirar suas dúvidas sobre pergolados, coberturas, forros, pisos e decks da Saraiva Design. Pode escrever, mandar uma foto do seu espaço ou falar.',
  cor: '#7c5143',
  maxFotos: 4,
  // true só se a variável OPENAI_API_KEY estiver configurada (voz no iPhone)
  vozNoServidor: false,
  // muda a cada alteração do widget, para o navegador não usar a versão antiga em cache
  versao: '1',
};
