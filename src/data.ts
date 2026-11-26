export type Product = {
  id: string
  name: string
  category: string
  price: number
  oldPrice?: number
  description: string
  colors: string[]
  sizes: string[]
  features: string[]
  images: string[]
}

export const categories = [
  { name: 'Todos', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85' },
  { name: 'Retráteis', image: 'https://images.unsplash.com/photo-1550226891-ef816aed4a98?auto=format&fit=crop&w=900&q=85' },
  { name: 'Reclináveis', image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=900&q=85' },
  { name: 'Sofás de canto', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85' },
  { name: '2 lugares', image: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=900&q=85' },
  { name: '3 lugares', image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=900&q=85' },
]

export const products: Product[] = [
  {
    id: 'lisboa',
    name: 'Sofá Lisboa',
    category: 'Retráteis',
    price: 3290,
    oldPrice: 3790,
    description: 'Linhas contemporâneas, assento generoso e uma composição pensada para transformar a sala em um lugar de pausa.',
    colors: ['Areia', 'Cinza', 'Fendi'],
    sizes: ['2,30 m', '2,50 m', '2,80 m'],
    features: ['Assento retrátil', 'Encosto reclinável', 'Tecido de alta resistência'],
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1500&q=90',
      'https://images.unsplash.com/photo-1550226891-ef816aed4a98?auto=format&fit=crop&w=1500&q=90'
    ]
  },
  {
    id: 'roma',
    name: 'Sofá Roma',
    category: '3 lugares',
    price: 2890,
    description: 'Volume equilibrado e acabamento elegante para ambientes que pedem presença sem excesso.',
    colors: ['Off-white', 'Caramelo', 'Cinza'],
    sizes: ['2,10 m', '2,30 m'],
    features: ['Espuma de alta densidade', 'Almofadas soltas', 'Estrutura reforçada'],
    images: [
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1500&q=90',
      'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1500&q=90'
    ]
  },
  {
    id: 'milao',
    name: 'Sofá Milão',
    category: 'Sofás de canto',
    price: 4190,
    oldPrice: 4590,
    description: 'Um desenho amplo e envolvente para criar um ponto de encontro confortável e sofisticado.',
    colors: ['Fendi', 'Cinza', 'Verde oliva'],
    sizes: ['2,80 x 2,10 m', '3,10 x 2,30 m'],
    features: ['Chaise integrada', 'Assento profundo', 'Tecido macio'],
    images: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1500&q=90',
      'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1500&q=90'
    ]
  },
  {
    id: 'florenca',
    name: 'Sofá Florença',
    category: '2 lugares',
    price: 2190,
    description: 'Proporções compactas e estética leve para apartamentos, salas menores e ambientes versáteis.',
    colors: ['Bege', 'Cinza claro', 'Terracota'],
    sizes: ['1,80 m', '2,00 m'],
    features: ['Design compacto', 'Almofadas macias', 'Pés elevados'],
    images: [
      'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1500&q=90',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1500&q=90'
    ]
  },

  {
    id: 'santorini',
    name: 'Sofá Santorini',
    category: 'Retráteis',
    price: 3590,
    oldPrice: 3990,
    description: 'Sofá de visual contemporâneo, com assentos amplos e conforto pensado para momentos de descanso em família.',
    colors: ['Bege', 'Cinza', 'Fendi'],
    sizes: ['2,30 m', '2,50 m', '2,80 m'],
    features: ['Assento retrátil', 'Encosto reclinável', 'Espuma de alta densidade'],
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1500&q=90',
      'https://images.unsplash.com/photo-1550226891-ef816aed4a98?auto=format&fit=crop&w=1500&q=90'
    ]
  },
  {
    id: 'monaco',
    name: 'Sofá Mônaco',
    category: 'Reclináveis',
    price: 3790,
    description: 'Design elegante com encostos reclináveis e assentos confortáveis para transformar a sala em um ambiente acolhedor.',
    colors: ['Cinza chumbo', 'Areia', 'Marrom'],
    sizes: ['2,20 m', '2,50 m'],
    features: ['Encosto reclinável', 'Assento retrátil', 'Braços acolchoados'],
    images: [
      'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1500&q=90',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1500&q=90'
    ]
  },
  {
    id: 'veneza',
    name: 'Sofá Veneza',
    category: 'Sofás de canto',
    price: 4890,
    oldPrice: 5290,
    description: 'Uma peça imponente que aproveita melhor os espaços e oferece conforto para receber amigos e familiares.',
    colors: ['Fendi', 'Cinza claro', 'Off-white'],
    sizes: ['2,80 x 2,10 m', '3,00 x 2,20 m'],
    features: ['Formato em L', 'Chaise integrada', 'Almofadas soltas'],
    images: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1500&q=90',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1500&q=90'
    ]
  },
  {
    id: 'siena',
    name: 'Sofá Siena',
    category: '2 lugares',
    price: 2390,
    description: 'Compacto e sofisticado, ideal para salas menores que não abrem mão de conforto e personalidade.',
    colors: ['Bege', 'Verde oliva', 'Cinza'],
    sizes: ['1,70 m', '1,90 m'],
    features: ['Design compacto', 'Estrutura reforçada', 'Pés de madeira'],
    images: [
      'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1500&q=90',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1500&q=90'
    ]
  },
  {
    id: 'verona',
    name: 'Sofá Verona',
    category: '3 lugares',
    price: 3190,
    description: 'Linhas retas, acabamento refinado e proporções equilibradas para uma sala moderna e aconchegante.',
    colors: ['Off-white', 'Cinza', 'Caramelo'],
    sizes: ['2,10 m', '2,30 m', '2,50 m'],
    features: ['Espuma de alta densidade', 'Encosto confortável', 'Estrutura em madeira'],
    images: [
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1500&q=90',
      'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1500&q=90'
    ]
  },
  {
    id: 'capri',
    name: 'Sofá Capri',
    category: 'Retráteis',
    price: 4290,
    oldPrice: 4690,
    description: 'Amplo e convidativo, com assentos extensíveis para proporcionar uma experiência superior de relaxamento.',
    colors: ['Cinza', 'Fendi', 'Marrom'],
    sizes: ['2,50 m', '2,80 m', '3,00 m'],
    features: ['Assento retrátil', 'Encosto reclinável', 'Molas ensacadas'],
    images: [
      'https://images.unsplash.com/photo-1550226891-ef816aed4a98?auto=format&fit=crop&w=1500&q=90',
      'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1500&q=90'
    ]
  },
  {
    id: 'toscana',
    name: 'Sofá Toscana',
    category: 'Sofás de canto',
    price: 5390,
    description: 'Uma composição espaçosa que une elegância e funcionalidade, perfeita para ambientes amplos.',
    colors: ['Areia', 'Cinza claro', 'Verde oliva'],
    sizes: ['2,90 x 2,20 m', '3,20 x 2,40 m'],
    features: ['Chaise lateral', 'Assento profundo', 'Almofadas decorativas'],
    images: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1500&q=90',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1500&q=90'
    ]
  },
  {
    id: 'provence',
    name: 'Sofá Provence',
    category: '2 lugares',
    price: 2590,
    description: 'Inspirado em uma estética leve e atemporal, combina delicadeza visual com conforto para o dia a dia.',
    colors: ['Off-white', 'Bege', 'Azul'],
    sizes: ['1,80 m', '2,00 m'],
    features: ['Braços arredondados', 'Almofadas soltas', 'Pés elevados'],
    images: [
      'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1500&q=90',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1500&q=90'
    ]
  },
  {
    id: 'imperial',
    name: 'Sofá Imperial',
    category: 'Reclináveis',
    price: 4590,
    oldPrice: 4990,
    description: 'Presença marcante e conforto generoso em um sofá desenvolvido para momentos prolongados de descanso.',
    colors: ['Marrom', 'Cinza chumbo', 'Preto'],
    sizes: ['2,30 m', '2,60 m', '2,90 m'],
    features: ['Encosto reclinável', 'Assento retrátil', 'Revestimento resistente'],
    images: [
      'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1500&q=90',
      'https://images.unsplash.com/photo-1550226891-ef816aed4a98?auto=format&fit=crop&w=1500&q=90'
    ]
  },
  {
    id: 'bari',
    name: 'Sofá Bari',
    category: '3 lugares',
    price: 2990,
    description: 'Sofisticação sem exageros, com design versátil que combina facilmente com diferentes estilos de decoração.',
    colors: ['Cinza claro', 'Areia', 'Fendi'],
    sizes: ['2,00 m', '2,20 m', '2,40 m'],
    features: ['Encosto fixo', 'Assento confortável', 'Pés de madeira'],
    images: [
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1500&q=90',
      'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1500&q=90'
    ]
  },
  {
    id: 'amalfi',
    name: 'Sofá Amalfi',
    category: 'Retráteis',
    price: 3890,
    description: 'Conforto em cada detalhe, com estrutura ampla e acabamento pensado para valorizar a decoração da sala.',
    colors: ['Fendi', 'Cinza', 'Bege'],
    sizes: ['2,40 m', '2,70 m', '2,90 m'],
    features: ['Assento retrátil', 'Encosto reclinável', 'Espuma de alta densidade'],
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1500&q=90',
      'https://images.unsplash.com/photo-1550226891-ef816aed4a98?auto=format&fit=crop&w=1500&q=90'
    ]
  },
  {
    id: 'florença',
    name: 'Sofá Florença Premium',
    category: 'Sofás de canto',
    price: 5790,
    oldPrice: 6290,
    description: 'Um modelo de linhas elegantes e proporções generosas, ideal para compor salas sofisticadas e acolhedoras.',
    colors: ['Off-white', 'Fendi', 'Cinza'],
    sizes: ['3,00 x 2,20 m', '3,30 x 2,40 m'],
    features: ['Formato em L', 'Chaise ampla', 'Tecido premium'],
    images: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1500&q=90',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1500&q=90'
    ]
  },
  {
    id: 'dallas',
    name: 'Sofá Dallas',
    category: '3 lugares',
    price: 3390,
    description: 'Um sofá de personalidade contemporânea, com braços confortáveis e acabamento que valoriza qualquer ambiente.',
    colors: ['Caramelo', 'Cinza', 'Verde oliva'],
    sizes: ['2,20 m', '2,40 m'],
    features: ['Almofadas de encosto', 'Estrutura reforçada', 'Design contemporâneo'],
    images: [
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1500&q=90',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1500&q=90'
    ]
  },
  {
    id: 'ibiza',
    name: 'Sofá Ibiza',
    category: '2 lugares',
    price: 2290,
    description: 'Leve e funcional, oferece uma solução elegante para apartamentos, escritórios e salas compactas.',
    colors: ['Bege', 'Cinza claro', 'Azul marinho'],
    sizes: ['1,60 m', '1,80 m'],
    features: ['Formato compacto', 'Pés elevados', 'Revestimento macio'],
    images: [
      'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1500&q=90',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1500&q=90'
    ]
  },
  {
    id: 'montreal',
    name: 'Sofá Montreal',
    category: 'Reclináveis',
    price: 4190,
    description: 'Conforto reforçado e visual robusto para quem procura praticidade e momentos de descanso.',
    colors: ['Cinza chumbo', 'Marrom', 'Preto'],
    sizes: ['2,20 m', '2,50 m'],
    features: ['Encosto reclinável', 'Assento retrátil', 'Braços acolchoados'],
    images: [
      'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1500&q=90',
      'https://images.unsplash.com/photo-1550226891-ef816aed4a98?auto=format&fit=crop&w=1500&q=90'
    ]
  },
  {
    id: 'geneve',
    name: 'Sofá Genebra',
    category: 'Sofás de canto',
    price: 4990,
    description: 'Uma proposta moderna para quem deseja aproveitar cada espaço com elegância e conforto.',
    colors: ['Cinza', 'Areia', 'Fendi'],
    sizes: ['2,70 x 2,00 m', '3,00 x 2,20 m'],
    features: ['Formato em L', 'Assento amplo', 'Almofadas removíveis'],
    images: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1500&q=90',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1500&q=90'
    ]
  },
  {
    id: 'cambridge',
    name: 'Sofá Cambridge',
    category: '3 lugares',
    price: 3590,
    description: 'Design clássico reinterpretado com linhas atuais, ideal para ambientes que valorizam elegância e conforto.',
    colors: ['Verde oliva', 'Caramelo', 'Cinza'],
    sizes: ['2,10 m', '2,30 m', '2,50 m'],
    features: ['Encosto estofado', 'Almofadas soltas', 'Pés de madeira'],
    images: [
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1500&q=90',
      'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1500&q=90'
    ]
  },
  {
    id: 'sydney',
    name: 'Sofá Sydney',
    category: 'Retráteis',
    price: 4490,
    oldPrice: 4890,
    description: 'Amplo, moderno e convidativo, com soluções de conforto para acompanhar a rotina de toda a família.',
    colors: ['Cinza claro', 'Fendi', 'Bege'],
    sizes: ['2,50 m', '2,80 m', '3,10 m'],
    features: ['Assento retrátil', 'Encosto reclinável', 'Assento de espuma especial'],
    images: [
      'https://images.unsplash.com/photo-1550226891-ef816aed4a98?auto=format&fit=crop&w=1500&q=90',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1500&q=90'
    ]
  },
  {
    id: 'londres',
    name: 'Sofá Londres',
    category: '2 lugares',
    price: 2690,
    description: 'Uma peça versátil que combina proporções equilibradas, conforto e personalidade para ambientes menores.',
    colors: ['Cinza', 'Caramelo', 'Off-white'],
    sizes: ['1,80 m', '2,00 m'],
    features: ['Design atemporal', 'Almofadas confortáveis', 'Estrutura reforçada'],
    images: [
      'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1500&q=90',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1500&q=90'
    ]
  },
  {
    id: 'orlando',
    name: 'Sofá Orlando',
    category: 'Reclináveis',
    price: 3990,
    description: 'Pensado para quem prioriza o conforto, com assentos generosos e encostos ajustáveis.',
    colors: ['Marrom', 'Cinza', 'Fendi'],
    sizes: ['2,20 m', '2,50 m', '2,70 m'],
    features: ['Encosto reclinável', 'Assento retrátil', 'Tecido de fácil manutenção'],
    images: [
      'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1500&q=90',
      'https://images.unsplash.com/photo-1550226891-ef816aed4a98?auto=format&fit=crop&w=1500&q=90'
    ]
  },
  {
    id: 'madrid',
    name: 'Sofá Madrid',
    category: 'Sofás de canto',
    price: 5590,
    oldPrice: 5990,
    description: 'Amplitude e sofisticação em uma composição que transforma a sala em um espaço perfeito para compartilhar momentos.',
    colors: ['Areia', 'Cinza claro', 'Fendi'],
    sizes: ['3,00 x 2,20 m', '3,30 x 2,40 m'],
    features: ['Chaise integrada', 'Assento profundo', 'Almofadas decorativas'],
    images: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1500&q=90',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1500&q=90'
    ]
  }
]

export const reviews = [
  ['Gilberto Prager', 'Excelente atendimento prestado pela Daniela. Loja maravilhosa. Recomendo a todos passarem por lá.'],
  ['Marcos Evangelista', 'Excelente atendimento e pós-venda exemplar!'],
  ['César Machado (NF)', 'O sofá da minha casa eu vou comprar aí!!! Só qualidade'],
  ['Cliente Delaroli', 'Tem boa variedade de opções de tamanhos e preços.'],
  ['Cliente Delaroli', 'Produtos de alta qualidade, e fácil de negociar, faz a entrega antes do prazo.'],
]
