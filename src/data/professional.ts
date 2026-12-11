export interface Project {
  title: string;
  problem: string;
  solution?: string;
  technologies?: string[];
  architecture?: string;
  contribution?: string;
  results?: string;
  repository?: string;
  demo?: string;
}

export const projects: Project[] = [];
export const contact: { cv?: string; github?: string; email?: string; linkedin?: string } = {};
