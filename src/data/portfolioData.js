export const projects = [
  {
    badge: 'PASTA_01 • CONCLUÍDO',
    status: 'Concluído',
    icon: '🐠',
    executable: 'AquaTracker_v1.exe',
    name: 'Monitor de Ecossistema',
    description:
      'Painel web interativo para monitoramento de vida marinha e qualidade da água em tempo real.',
    details:
      'Aplicação web full-stack desenvolvida para pesquisadores marinhos registrarem avistamentos de tartarugas, corais e temperatura das marés com mapas interativos e gráficos em tempo real.',
    technologies: ['React', 'Node.js', 'D3.js'],
    tags: ['React', 'TypeScript', 'Node.js', 'D3.js', 'PostgreSQL'],
    palette: 'aqua',
  },
  {
    badge: 'PASTA_02 • CONCLUÍDO',
    status: 'Concluído',
    icon: '🦁',
    executable: 'ReservaZoo_Map.exe',
    name: 'Atlas Digital do Zoológico',
    description:
      'Catálogo interativo de espécies e mapas de preservação ambiental com fichas ilustradas em pixel art.',
    details:
      'Catálogo web interativo construído com HTML5 Canvas e ilustrações em pixel art. Permite explorar habitats naturais, consultar fichas biológicas e acompanhar projetos de preservação.',
    technologies: ['HTML5 Canvas', 'TypeScript'],
    tags: ['HTML5 Canvas', 'TypeScript', 'Pixel Art', 'CSS Grid'],
    palette: 'forest',
  },
  {
    badge: 'PASTA_03 • EM DESENVOLVIMENTO',
    status: 'Em Desenvolvimento',
    icon: '🗂️',
    executable: 'XP_Collage_UI.dll',
    name: 'Biblioteca Retro UI 2000',
    description:
      'Coleção open-source de componentes inspirados no Windows XP, janelas clássicas e recortes de papel.',
    details:
      'Coleção de componentes reutilizáveis inspirados no Windows XP, janelas de diálogo clássicas e recortes de colagem com suporte completo a navegação por teclado e acessibilidade.',
    technologies: ['Tailwind CSS', 'CSS Retrô'],
    tags: ['Tailwind CSS', 'Web Components', 'Acessibilidade'],
    palette: 'sunset',
  },
];

export const skills = [
  { label: 'Front-End (React, Next.js, Tailwind CSS)', percentage: 95 },
  { label: 'Back-End (Node.js, Python, Bancos SQL)', percentage: 88 },
  { label: 'UI Design, Colagem Digital & Pixel Art', percentage: 92 },
  { label: 'Arquitetura Web, Git & Testes Automatizados', percentage: 85 },
];

export const technologies = [
  { icon: '⚡', name: 'TypeScript', info: 'Ativo • v5.x', tone: 'green' },
  { icon: '⚛️', name: 'React.js', info: 'Ativo • v19', tone: 'green' },
  { icon: '🟢', name: 'Node.js', info: 'Ativo • LTS', tone: 'green' },
  { icon: '🎨', name: 'Figma & Pixel', info: 'Design UI', tone: 'blue' },
  { icon: '🐳', name: 'Docker & Git', info: 'DevOps', tone: 'blue' },
  { icon: '🗄️', name: 'PostgreSQL', info: 'Banco Dados', tone: 'blue' },
];

export const profile = {
  name: 'Davi Coelho Almeida',
  height: '1.80m',
  country: 'Brasil',
  description:
    'Programador especializado em criar aplicações web criativas, interfaces acessíveis e sistemas robustos. Combina a organização técnica de bancos de dados com a leveza visual da praia e da natureza.',
};

export const contact = {
  displayName: profile.name,
  email: 'davinacasadodavi@gmail.com',
  tagline: '"Codando perto do mar"',
};
