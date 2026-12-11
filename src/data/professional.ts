export interface Project {
  id: string;
  title: string;
  context: string;
  problem: string;
  solution: string;
  technologies: string[];
  architecture?: string;
  contribution?: string;
  difficulties?: string;
  results?: string;
  evidence?: string;
  repository?: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    id: 'calculadora', title: 'Calculadora distribuida', context: 'Proyecto académico · Sistemas distribuidos',
    problem: 'Tramitar solicitudes de cálculo entre componentes distribuidos.',
    solution: 'El proyecto combina middleware, mensajería y validación de solicitudes JSON.',
    technologies: ['Python', 'Apache Kafka', 'ZeroC Ice', 'Docker Compose'],
    evidence: 'El repositorio privado ssddExtraordinaria contiene un archivo de pruebas con ocho escenarios definidos. Su ejecución está pendiente de verificar.',
  },
  {
    id: 'portfolio', title: 'Inside My Mind', context: 'Diseño y desarrollo web · En desarrollo',
    problem: 'Representar cinco facetas de un perfil personal y permitir una consulta profesional directa.',
    solution: 'Cinco maquetas enlazan con sus interiores. Los enlaces HTML sostienen el recorrido y el vídeo introduce la portada.',
    architecture: 'Astro genera HTML estático a partir de componentes y datos tipados. Las imágenes WebP conservan su encuadre y los experimentos se activan al abrirlos.',
    technologies: ['Astro', 'JavaScript', 'CSS', 'SVG', 'WebP', 'Vídeo MP4'],
    evidence: 'El proceso creativo utiliza herramientas de inteligencia artificial. Mario seleccionó los recursos aprobados y definió la dirección artística. Codex ha asistido en la implementación y las comprobaciones.',
  },
];

export const contact: { cv?: string; github: string; email?: string; linkedin?: string } = {
  github: 'https://github.com/mariovda29',
};
