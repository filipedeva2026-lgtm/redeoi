// Configuração central da redeoi.com — edite facilmente seus contatos, taxas e catálogo de ativos.
window.REDEOI_CONFIG = {
  brandName: 'redeoi.com',
  tagline: 'Aquisições & Negócios Imobiliários',
  whatsappNumber: '5511999999999', // Substitua pelo WhatsApp oficial com DDI + DDD (somente números)
  contactEmail: 'redeoi@gmail.com',
  usdRate: 5.78, // Taxa de conversão referencial BRL -> USD para exibição na vitrine
  eurRate: 6.25, // Taxa referencial EUR -> BRL usada apenas para ordenação
  tickerItems: [
    { label: 'AÇÚCAR ICUMSA 45', value: 'A partir de € 10 Mi', change: 'Exportação', up: true },
    { label: 'SOJA (EXPORTAÇÃO)', value: 'Valor a combinar', change: 'FOB / CIF', up: true },
    { label: 'MILHO AMARELO', value: 'Valor a combinar', change: 'Safra', up: true },
    { label: 'CAFÉ ARÁBICA', value: 'Valor a combinar', change: 'Origem', up: true },
    { label: 'MINÉRIO & METAIS', value: 'Valor a combinar', change: 'Sob Consulta', up: true },
    { label: 'USD / BRL PTAX', value: 'R$ 5,78', change: 'Ref. Mesa', up: true }
  ]
};

window.REDEOI_ASSETS = [
  {
    id: 'ROI-IMV-014',
    title: 'Fazenda Dupla Safra — 4.800 Hectares em Sorriso',
    category: 'imoveis',
    categoryLabel: 'Imóveis & Terras',
    subcategory: 'Agronegócio & Terras',
    location: 'Sorriso, MT • Brasil',
    badge: 'Mandato Exclusivo',
    tags: ['Off-Market', 'CAR / GEO OK', 'Dupla Safra'],
    priceMode: 'standard',
    priceBRL: 264000000,
    unitLabel: 'Porteira Fechada',
    isCommodity: false,
    minOrder: 1,
    orderStep: 1,
    orderUnit: 'ativo',
    yieldInfo: '68 sc/ha média soja',
    image: 'assets/asset-fazenda.jpg',
    featured: true,
    specs: [
      { label: 'Área Total', value: '4.800 ha' },
      { label: 'Área Plantada', value: '3.620 ha' },
      { label: 'Armazenagem', value: 'Silo 180 mil sc' },
      { label: 'Logística', value: '12 km da BR-163' }
    ],
    compliance: [
      'Matrículas individualizadas e livres de ônus',
      'CAR, CCIR, ITR e Georreferenciamento certificados',
      'Teaser completo disponível sob assinatura de NCNDA'
    ],
    description:
      'Propriedade rural de altíssima produtividade no coração do Mato Grosso, com topografia plana, teor de argila acima de 38%, estrutura completa de recebimento e armazenagem de grãos, pista de pouso homologada e excelente índice pluviométrico.'
  },
  {
    id: 'ROI-CMD-108',
    title: 'Açúcar Branco ICUMSA 45 — Exportação FOB Santos',
    category: 'commodities',
    categoryLabel: 'Commodities',
    subcategory: 'Agroexportação',
    location: 'Porto de Santos, SP • FOB / CIF',
    badge: 'Pronto Embarque',
    tags: ['Exportação FOB/CIF', 'SGS / Intertek', 'Contrato Spot/12m'],
    priceMode: 'eur_from',
    priceEUR: 10000000,
    priceBRL: 0,
    unitLabel: 'Lote institucional exportação',
    isCommodity: true,
    minOrder: 1,
    orderStep: 1,
    orderUnit: 'lote exportação',
    yieldInfo: 'Origem Usina SP/PR',
    image: 'assets/asset-porto-commodities.jpg',
    featured: true,
    specs: [
      { label: 'Especificação', value: 'ICUMSA 45 RBU' },
      { label: 'Operação Mínima', value: 'A partir de € 10 Mi' },
      { label: 'Modalidade', value: 'FOB Santos / CIF' },
      { label: 'Pagamento', value: 'DLC / SBLC MT700' }
    ],
    compliance: [
      'Origem direta de usinas credenciadas no Centro-Sul',
      'Inspeção de qualidade e peso SGS no porto de embarque',
      'Procedimento padrão: ICPO + BCL/RWA + FCO + SPA'
    ],
    description:
      'Lote institucional de Açúcar Cristal Branco refinado padrão exportação (ICUMSA 45), ensacado em 50kg ou Big Bags de 1.000kg, para operações a partir de 10 milhões de euros. Estruturação completa com garantias bancárias internacionais e acompanhamento integral da mesa redeoi.com.'
  },
  {
    id: 'ROI-IMV-029',
    title: 'Laje Corporativa Triple-A & Cobertura — Eixo Faria Lima',
    category: 'imoveis',
    categoryLabel: 'Imóveis & Terras',
    subcategory: 'Corporativo & Alto Padrão',
    location: 'Itaim Bibi / Faria Lima, SP',
    badge: 'Renda Imediata',
    tags: ['Pronto para Escritura', 'Renda Passiva', 'LEED Gold'],
    priceMode: 'standard',
    priceBRL: 48500000,
    unitLabel: 'Valor do Ativo',
    isCommodity: false,
    minOrder: 1,
    orderStep: 1,
    orderUnit: 'ativo',
    yieldInfo: 'Cap Rate 8,4% a.a.',
    image: 'assets/asset-imovel-luxo.jpg',
    featured: true,
    specs: [
      { label: 'Área Privativa', value: '1.420 m²' },
      { label: 'Vagas', value: '36 cobertas' },
      { label: 'Contrato', value: 'Atípico 10 anos' },
      { label: 'Certificação', value: 'LEED Gold' }
    ],
    compliance: [
      'Escritura definitiva e habite-se 100% regularizados',
      'Locação vigente com inquilino institucional AAA',
      'Due Diligence jurídica e fiscal já auditada'
    ],
    description:
      'Ativo imobiliário trophy na região de maior liquidez corporativa do país. Laje inteira com pé-direito elevado, heliponto no edifício, fachada pele de vidro de alta eficiência térmica e fluxo de caixa imediato corrigido pelo IPCA.'
  },
  {
    id: 'ROI-CMD-204',
    title: 'Soja em Grão GMO #2 — Safra Brasileira Exportação',
    category: 'commodities',
    categoryLabel: 'Commodities',
    subcategory: 'Grãos & Oleaginosas',
    location: 'Paranaguá, PR / Santos, SP',
    badge: 'Lote Verificado',
    tags: ['Exportação FOB/CIF', 'SGS / Intertek', 'Contrato Anual'],
    priceMode: 'negotiable',
    priceBRL: 0,
    unitLabel: 'Sob consulta na mesa',
    isCommodity: true,
    minOrder: 1,
    orderStep: 1,
    orderUnit: 'lote (12.500 MT)',
    yieldInfo: 'Proteína mín. 34%',
    image: 'assets/asset-graos-commodities.jpg',
    featured: true,
    specs: [
      { label: 'Padrão', value: 'GMO Grade #2' },
      { label: 'Umidade Máx.', value: '14,0%' },
      { label: 'Lote Mínimo', value: '12.500 MT' },
      { label: 'Entrega', value: 'FOB / CIF ASWP' }
    ],
    compliance: [
      'Certificado fitossanitário e laudo SGS na origem',
      'Capacidade de fornecimento spot ou contrato de 12 meses',
      'Fluxo transparente com proteção NCNDA / IMFPA'
    ],
    description:
      'Fornecimento direto de soja em grão padrão exportação brasileira (Grade #2), com rastreabilidade de origem, excelente padrão proteico e janelas programadas nos principais terminais portuários do Sul e Sudeste.'
  },
  {
    id: 'ROI-ESP-007',
    title: 'Complexo Solar Fotovoltaico 42 MWp + Subestação',
    category: 'especiais',
    categoryLabel: 'Ativos Especiais',
    subcategory: 'Energia & Infraestrutura',
    location: 'Norte de Minas Gerais, MG',
    badge: 'Off-Market',
    tags: ['Off-Market', 'Renda Passiva', 'PPA Longo Prazo'],
    priceMode: 'standard',
    priceBRL: 162000000,
    unitLabel: '100% Equity / SPE',
    isCommodity: false,
    minOrder: 1,
    orderStep: 1,
    orderUnit: 'operação',
    yieldInfo: 'TIR Real ~13,8% a.a.',
    image: 'assets/asset-energia-logistica.jpg',
    featured: true,
    specs: [
      { label: 'Potência', value: '42 MWp' },
      { label: 'Status', value: 'Operacional (COD)' },
      { label: 'Contratos', value: 'PPA ACL 15 anos' },
      { label: 'Estrutura', value: 'SPE Dedicada' }
    ],
    compliance: [
      'Licenciamento ambiental e conexão ANEEL ativos',
      'Balanços auditados e data room completo sob NDA',
      'Possibilidade de aquisição integral ou co-investimento'
    ],
    description:
      'Usina solar de porte utilitário em plena operação comercial, situada em uma das zonas de maior irradiação solar do Brasil, com contratos de venda de energia de longo prazo no Mercado Livre (ACL) e garantias reais.'
  },
  {
    id: 'ROI-CMD-315',
    title: 'Café Arábica Tipo 2 — Bebida Dura Exportação',
    category: 'commodities',
    categoryLabel: 'Commodities',
    subcategory: 'Cafés Especiais & Commodities',
    location: 'Sul de Minas / Porto de Santos',
    badge: 'Origem Direta',
    tags: ['Exportação FOB/CIF', 'Peneira 17/18', 'Rastreável'],
    priceMode: 'negotiable',
    priceBRL: 0,
    unitLabel: 'Sob consulta na mesa',
    isCommodity: true,
    minOrder: 1,
    orderStep: 1,
    orderUnit: 'lote (3.000 sc)',
    yieldInfo: '180 MT por lote',
    image: 'assets/asset-cafe.jpg',
    featured: false,
    specs: [
      { label: 'Classificação', value: 'Arábica Tipo 2' },
      { label: 'Peneira', value: '17/18 Acima' },
      { label: 'Embalagem', value: 'Sacas 60 kg / Juta' },
      { label: 'Embarque', value: 'Contêiner 20ft FOB' }
    ],
    compliance: [
      'Amostras físicas disponíveis para prova de xícara',
      'Rastreabilidade de cooperativas e fazendas certificadas',
      'Documentação completa de exportação e SISCOMEX'
    ],
    description:
      'Lotes selecionados de Café Arábica de altitude do Sul de Minas e Cerrado Mineiro, bebida dura a estritamente mole, prontos para embarque conteinerizado para Europa, América do Norte, Oriente Médio e Ásia.'
  },
  {
    id: 'ROI-IMV-041',
    title: 'Condomínio Logístico Triple-A — 38.000 m² ABL',
    category: 'imoveis',
    categoryLabel: 'Imóveis & Terras',
    subcategory: 'Logística & Industrial',
    location: 'Cajamar / Rod. Anhanguera, SP',
    badge: 'Alta Liquidez',
    tags: ['Pronto para Escritura', 'Renda Passiva', 'Cross-Docking'],
    priceMode: 'standard',
    priceBRL: 148000000,
    unitLabel: 'Valor do Ativo',
    isCommodity: false,
    minOrder: 1,
    orderStep: 1,
    orderUnit: 'ativo',
    yieldInfo: 'Vacância 0% • Cap 9,1%',
    image: 'assets/asset-logistica.jpg',
    featured: false,
    specs: [
      { label: 'Área Locável', value: '38.000 m²' },
      { label: 'Pé-Direito', value: '12 metros livres' },
      { label: 'Piso', value: '6 ton/m² nivelado' },
      { label: 'Docas', value: '64 docas niveladas' }
    ],
    compliance: [
      'AVCB vigente, sprinklers J4 e certificação ambiental',
      '100% locado para operadores de e-commerce e varejo',
      'Venda direta com intermediação exclusiva redeoi.com'
    ],
    description:
      'Parque logístico de última geração localizado no principal raio de 30 km da capital paulista. Projeto modular com pátio amplo de manobras, segurança perimetral 24h e contratos consolidados de longo prazo.'
  },
  {
    id: 'ROI-CMD-412',
    title: 'Milho Amarelo Não-Transgênico / GMO — Granel',
    category: 'commodities',
    categoryLabel: 'Commodities',
    subcategory: 'Grãos & Nutrição',
    location: 'Barcarena, PA / Santos, SP',
    badge: 'Contrato Safra',
    tags: ['Exportação FOB/CIF', 'SGS / Intertek', 'Mercado Interno/Ext'],
    priceMode: 'negotiable',
    priceBRL: 0,
    unitLabel: 'Sob consulta na mesa',
    isCommodity: true,
    minOrder: 1,
    orderStep: 1,
    orderUnit: 'lote (15.000 MT)',
    yieldInfo: 'Escoamento Arco Norte',
    image: 'assets/asset-milho.jpg',
    featured: false,
    specs: [
      { label: 'Padrão', value: 'Tipo 2 Exportação' },
      { label: 'Lote Mínimo', value: '15.000 MT' },
      { label: 'Umidade Máx.', value: '14,5%' },
      { label: 'Operação', value: 'FOB / Mercado Interno' }
    ],
    compliance: [
      'Contratos diretos com originadores e tradings parceiras',
      'Laudo fitossanitário, micotoxinas e pesagem certificada',
      'Flexibilidade para entrega portuária ou FOB armazém'
    ],
    description:
      'Milho amarelo segunda safra de alta densidade, originado no Centro-Oeste com logística integrada via Arco Norte e Sudeste. Ideal para compradores industriais, granjas e importadores internacionais.'
  },
  {
    id: 'ROI-ESP-019',
    title: 'Mandato M&A — Rede de Armazéns Graneleiros & Logística',
    category: 'especiais',
    categoryLabel: 'Ativos Especiais',
    subcategory: 'M&A & Participações',
    location: 'Goiás & Mato Grosso • Multi-site',
    badge: 'Confidencial',
    tags: ['Off-Market', 'EBITDA Positivo', 'M&A Integral/Parcial'],
    priceMode: 'standard',
    priceBRL: 195000000,
    unitLabel: 'Valuation Referencial',
    isCommodity: false,
    minOrder: 1,
    orderStep: 1,
    orderUnit: 'operação',
    yieldInfo: 'EBITDA R$ 34 Mi/ano',
    image: 'assets/asset-armazem.jpg',
    featured: false,
    specs: [
      { label: 'Capacidade', value: '420.000 toneladas' },
      { label: 'Unidades', value: '4 terminais ativos' },
      { label: 'EBITDA', value: 'R$ 34 Mi / ano' },
      { label: 'Formato', value: 'Venda Total ou JV' }
    ],
    compliance: [
      'Operação estritamente confidencial (Projeto Cerrado)',
      'Demonstrações financeiras auditadas Big 4',
      'Acesso ao CIM mediante qualificação de investidor'
    ],
    description:
      'Plataforma consolidada de armazenagem estática e transbordo de grãos estrategicamente posicionada em corredores rodoviários e ferroviários do Centro-Oeste, com forte geração de caixa e espaço para expansão brownfield.'
  }
];
