export interface ObjectiveItem {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  duration: string;
  recovery: string;
  description: string;
  highlights: string[];
  whatsappMessage: string;
}

export interface TreatmentItem {
  id: string;
  name: string;
  tag: string;
  duration: string;
  durability: string;
  summary: string;
  imageUrl: string;
  whatsappMessage: string;
}

export interface TestimonialItem {
  id: string;
  patientName: string;
  procedure: string;
  rating: number;
  quote: string;
  initials: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const clinicConfig = {
  brandName: 'AURA',
  brandSubtitle: 'CLÍNICA DE ESTÉTICA AVANÇADA',
  logoUrl: '/images/logo.png',
  logofooterUrl: '/images/logo-negativo.png',
  logoAlt: 'Aura Clínica de Estética Avançada',

  whatsappNumber: '5511999999999', // Substituir pelo número real do cliente (DDI + DDD + Número)
  defaultWhatsappMessage:
    'Olá! Vim pelo site da Aura Clínica e gostaria de agendar uma avaliação personalizada.',
  address: 'Av. Paulista, 1578 — Conj. 904 • Bela Vista, São Paulo - SP',
  hours: 'Segunda a Sexta: 09h às 19h • Sábado: 09h às 14h',
  instagramHandle: '@auraclinica.estetica',
};

export const heroData = {
  badge: '★ 4.9 no Google  •  +2.800 pacientes atendidas',
  title: 'Realce sua beleza natural com segurança, ciência e resultados sutis.',
  subtitle:
    'Protocolos personalizados em harmonização facial, toxina botulínica e bioestimuladores de colágeno desenvolvidos para destacar sua melhor versão sem exageros.',
  primaryCta: 'Agendar Avaliação por WhatsApp',
  secondaryCta: 'Conhecer Tratamentos',
  imageUrl:
    '/images/hero.jpg',
  imageAlt: 'Paciente com pele iluminada e aspecto natural na Aura Clínica',
};

export const marqueeItems = [
  'PROTOCOLOS INDIVIDUALIZADOS',
  'PRODUTOS CERTIFICADOS ANVISA',
  'BELEZA NATURAL SEM EXAGEROS',
  'ATENDIMENTO EXCLUSIVO',
  'TECNOLOGIA DERMATOLÓGICA AVANÇADA',
];

export const authorityMetrics = [
  {
    value: '2.800+',
    label: 'Pacientes Atendidas',
    detail: 'Histórico comprovado de segurança e satisfação',
  },
  {
    value: '100%',
    label: 'Protocolos Personalizados',
    detail: 'Planejamento anatômico individual antes de cada sessão',
  },
  {
    value: 'ANVISA',
    label: 'Produtos Certificados',
    detail: 'Rastreabilidade total e marcas líderes mundiais',
  },
];

export const objectivesData: ObjectiveItem[] = [
  {
    id: 'linhas',
    label: 'Linhas de Expressão',
    title: 'Toxina Botulínica Preventiva & Corretiva',
    subtitle: 'Suavização estratégica das rugas na testa, glabela e área dos olhos',
    duration: '30 a 40 min',
    recovery: 'Retorno imediato às atividades',
    description:
      'Aplicação precisa em pontos musculares específicos para suavizar marcas de expressão sem perder a naturalidade dos movimentos faciais.',
    highlights: [
      'Efeito descansado e rejuvenescido em até 14 dias',
      'Preservação total da expressividade natural',
      'Retorno de revisão incluso no protocolo',
    ],
    whatsappMessage:
      'Olá! Tenho interesse em suavizar linhas de expressão com Toxina Botulínica. Gostaria de agendar uma avaliação.',
  },
  {
    id: 'firmeza',
    label: 'Firmeza & Colágeno',
    title: 'Bioestimuladores de Colágeno (Sculptra / Radiesse)',
    subtitle: 'Combate à flacidez facial e recuperação da densidade da pele',
    duration: '45 min',
    recovery: 'Mínima (24h)',
    description:
      'Estímulo biológico profundo que ativa a produção natural de colágeno tipo I, devolvendo firmeza, sustentação e viço progressivo ao rosto e pescoço.',
    highlights: [
      'Aumento gradual de firmeza por até 18 meses',
      'Melhora visível do contorno sem adicionar volume artificial',
      'Ideal para prevenção e tratamento de flacidez',
    ],
    whatsappMessage:
      'Olá! Gostaria de saber mais sobre Bioestimuladores de Colágeno para firmeza da pele.',
  },
  {
    id: 'contorno',
    label: 'Contorno & Lábios',
    title: 'Preenchimento com Ácido Hialurônico',
    subtitle: 'Hidratação profunda, simetria labial e sustentação malar',
    duration: '45 a 60 min',
    recovery: '24 a 48h',
    description:
      'Reposição sutil de volumes perdidos com o tempo e definição elegante dos lábios e mandíbula, respeitando as proporções únicas do seu rosto.',
    highlights: [
      'Contorno labial definido e hidratação intensa',
      'Sustentação estrutural com aspecto leve',
      'Produtos absorvíveis e biocompatíveis',
    ],
    whatsappMessage:
      'Olá! Quero informações sobre Preenchimento Facial / Labial com foco em naturalidade.',
  },
  {
    id: 'textura',
    label: 'Textura & Manchas',
    title: 'Protocolo Laser Lavieen & Skinbooster',
    subtitle: 'Efeito glow imediato, fechamento de poros e uniformização do tom',
    duration: '40 min',
    recovery: 'Zero downtime',
    description:
      'Associação de laser de Thulium não ablativo com ativos hidratantes profundos para renovar a textura da pele e suavizar melasma e manchas solares.',
    highlights: [
      'Pele luminosa e uniforme logo na primeira semana',
      'Redução significativa de poros dilatados',
      'Procedimento confortável e seguro para todos os fototipos',
    ],
    whatsappMessage:
      'Olá! Tenho interesse no Protocolo Lavieen / Skinbooster para textura e manchas na pele.',
  },
];

export const treatmentsData: TreatmentItem[] = [
  {
    id: 'botox',
    name: 'Toxina Botulínica (Botox)',
    tag: 'Mais Procurado',
    duration: '30–40 min',
    durability: '4 a 6 meses',
    summary:
      'Suaviza linhas da testa, entre as sobrancelhas e pés de galinha mantendo sua expressão leve e natural.',
    imageUrl:
      '/public/images/tratamento-botox.jpg',
    whatsappMessage: 'Olá! Gostaria de saber valores e horários para Toxina Botulínica.',
  },
  {
    id: 'bioestimulador',
    name: 'Bioestimulador de Colágeno',
    tag: 'Rejuvenescimento',
    duration: '45 min',
    durability: 'Até 18 meses',
    summary:
      'Estimula seu próprio organismo a produzir colágeno novo, tratando flacidez com resultado progressivo.',
    imageUrl:
      '/public/images/tratamento-bioestimulador.jpg',
    whatsappMessage: 'Olá! Gostaria de agendar avaliação para Bioestimulador de Colágeno.',
  },
  {
    id: 'preenchimento',
    name: 'Preenchimento Labial & Facial',
    tag: 'Naturalidade',
    duration: '45 min',
    durability: '12 a 15 meses',
    summary:
      'Volume equilibrado, contorno elegante e hidratação profunda com ácido hialurônico de alta pureza.',
    imageUrl:
      '/public/images/tratamento-preenchimento.jpg',
    whatsappMessage: 'Olá! Gostaria de saber mais sobre Preenchimento Labial e Facial.',
  },
  {
    id: 'lavieen',
    name: 'Laser Lavieen (Efeito BB Glow)',
    tag: 'Tecnologia',
    duration: '40 min',
    durability: 'Protocolo em sessões',
    summary:
      'Uniformiza o tom da pele, trata manchas e devolve viço intenso sem descamação agressiva.',
    imageUrl:
      '/public/images/tratamento-lavieen.jpg',
    whatsappMessage: 'Olá! Quero informações sobre o protocolo de Laser Lavieen.',
  },
  {
    id: 'fios-pdo',
    name: 'Fios de Sustentação PDO',
    tag: 'Lifting Sem Corte',
    duration: '50 min',
    durability: '12 a 18 meses',
    summary:
      'Reposicionamento tecidual imediato aliado ao estímulo intenso de colágeno nas áreas tratadas.',
    imageUrl:
      '/public/images/tratamento-fios-pdo.jpg',
    whatsappMessage: 'Olá! Gostaria de saber mais sobre Fios de Sustentação PDO.',
  },
];

export const specialistData = {
  eyebrow: 'A especialista por trás da Aura Clínica',
  name: 'Dra. Amanda Reis',
  credentials: 'Biomédica Esteta • CRBM-SP 48.219 • Pós-graduada em Harmonização Orofacial',
  bioParagraphs: [
    'Com mais de 8 anos de experiência clínica e milhares de pacientes atendidas, a Dra. Amanda Reis fundou a Aura Clínica com um propósito claro: resgatar a estética baseada em ciência, segurança anatômica e respeito à identidade de cada rosto.',
    'Cada atendimento começa com um mapeamento facial detalhado para definir o mínimo necessário de intervenção com o máximo de naturalidade — sem padronizações artificiais.',
  ],
  differentials: [
    'Atendimento 100% individualizado pela própria especialista',
    'Anestesia tópica e técnicas minimamente invasivas para máximo conforto',
    'Acompanhamento pós-procedimento direto com a equipe clínica',
  ],
  imageUrl:
    '/public/images/especialista.jpg',
  ctaLabel: 'Agendar Consulta com a Dra. Amanda',
};

export const testimonialsData: TestimonialItem[] = [
  {
    id: 't1',
    patientName: 'Mariana Costa',
    procedure: 'Toxina Botulínica + Skinbooster',
    rating: 5,
    quote:
      'Sempre tive medo de ficar com o rosto congelado, mas o resultado ficou impecável. Todo mundo elogia minha pele dizendo que estou com cara de descansada.',
    initials: 'MC',
  },
  {
    id: 't2',
    patientName: 'Camila Vasconcelos',
    procedure: 'Bioestimulador de Colágeno',
    rating: 5,
    quote:
      'Atendimento pontual, clínica maravilhosa e explicação técnica muito transparente. Após 60 dias a firmeza do meu rosto mudou completamente.',
    initials: 'CV',
  },
  {
    id: 't3',
    patientName: 'Fernanda Oliveira',
    procedure: 'Preenchimento Labial Sutil',
    rating: 5,
    quote:
      'Fiz preenchimento labial e ficou extremamente delicado e proporcional. A Dra. Amanda tem mão muito leve e não empurra procedimentos desnecessários.',
    initials: 'FO',
  },
  {
    id: 't4',
    patientName: 'Juliana Mendes',
    procedure: 'Protocolo Laser Lavieen',
    rating: 5,
    quote:
      'Minhas manchas de sol suavizaram já na primeira sessão e os poros fecharam muito. Melhor investimento que fiz na minha autoestima este ano.',
    initials: 'JM',
  },
];

export const faqData: FaqItem[] = [
  {
    id: 'f1',
    question: 'Os procedimentos causam dor?',
    answer:
      'Utilizamos anestésicos tópicos de alta potência, microcânulas atraumáticas e técnicas modernas de aplicação que tornam os procedimentos extremamente confortáveis e rápidos.',
  },
  {
    id: 'f2',
    question: 'Vou ficar com o rosto inchado ou artificial?',
    answer:
      'Não. Nossa filosofia clínica prioriza doses precisas e respeita sua anatomia natural. O objetivo é que as pessoas notem você mais descansada e radiante, sem identificar que houve intervenção.',
  },
  {
    id: 'f3',
    question: 'Como funciona a primeira avaliação?',
    answer:
      'Na consulta de avaliação realizamos a análise facial completa, ouvimos suas queixas principais, verificamos possíveis contraindicações e entregamos um plano personalizado com valores e cronograma.',
  },
  {
    id: 'f4',
    question: 'Quais são as formas de pagamento?',
    answer:
      'Aceitamos Pix, cartões de débito e parcelamento em até 10x sem juros nos principais cartões de crédito para protocolos combinados.',
  },
];
