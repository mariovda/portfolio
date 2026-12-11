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
  repository?: string;
  demo?: string;
  screenshots?: Illustration[];
  diagrams?: Illustration[];
}
export const projects: Project[] = [
  { id: 'calculadora', title: 'Sistema distribuido con Kafka y ZeroC Ice', context: 'Sistemas distribuidos',
    problem: 'Tramitar solicitudes de cálculo entre componentes distribuidos.',
    solution: 'La calculadora combina middleware, mensajería y validación de solicitudes JSON.',
    technologies: ['Python', 'Apache Kafka', 'ZeroC Ice', 'Docker Compose'],
    evidence: 'El archivo de pruebas contiene ocho escenarios definidos. Su ejecución está pendiente de verificar.' },
  { id: 'festivales', title: 'Aplicación de gestión de festivales', context: 'Pendiente de recuperar y documentar', technologies: ['C#', '.NET', 'WPF', 'XAML'] },
  { id: 'grafos', title: 'Análisis de datos mediante grafos', context: 'Pendiente de recuperar y documentar', technologies: ['Java', 'BFS', 'DFS', 'CSV'] },
  { id: 'balonmano', title: 'Proyecto web de balonmano', context: 'Documentación y evidencias en revisión', technologies: ['Desarrollo web', 'SEO', 'Keyword Mapping'] },
];
export const contact: { location: string; cv?: string; github?: string; email?: string; linkedin?: string } = {
  location: 'Ciudad Real, España',
};