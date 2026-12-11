interface Illustration { src: string; alt: string }
export interface Project {
  id: string;
  title: string;
  context: string;
  technologies: string[];
  description?: string;
  problem?: string;
  solution?: string;
  architecture?: string;
  contribution?: string;
  results?: string;
  evidence?: string;
  repository?: { url: string; public: boolean };
  demo?: string;
  screenshots?: Illustration[];
  diagrams?: Illustration[];
}
export const projects: Project[] = [
  { id: 'calculadora', title: 'Sistema distribuido con Kafka y ZeroC Ice', context: 'Sistemas distribuidos',
    problem: 'Tramitar solicitudes de cálculo entre componentes distribuidos.',
    solution: 'La calculadora combina middleware, mensajería y validación de solicitudes JSON.',
    technologies: ['Python', 'Apache Kafka', 'ZeroC Ice', 'Docker Compose'],
    repository: { url: 'https://github.com/mariovda/distributed-calculator', public: false } },
  { id: 'festivales', title: 'Aplicación de gestión de festivales', context: 'Aplicación de escritorio', repository: { url: 'https://github.com/mariovda/festival-management', public: false }, technologies: ['C#', '.NET', 'WPF', 'XAML'] },
  { id: 'grafos', title: 'Análisis de datos mediante grafos', context: 'Algoritmos y estructuras de datos', repository: { url: 'https://github.com/mariovda/harry-potter-graph-analysis', public: false }, technologies: ['Java', 'BFS', 'DFS', 'CSV'] },
];
export const contact: { location: string; cv?: string; github?: string; email?: string; linkedin?: string } = {
  github: 'https://github.com/mariovda', location: 'Ciudad Real, España',
};