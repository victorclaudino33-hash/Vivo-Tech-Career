export type LessonType = 'theory' | 'practice' | 'project' | 'assessment';

export interface Lesson {
  id: string;
  title: string;
  description: string;
  type: LessonType;
  durationMinutes: number;
  objectives: string[];
}

export interface Module {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  level: 'Iniciante' | 'Intermediário' | 'Avançado';
  workloadHours: number;
  priority: number;
  technologies: string[];
  objectives: string[];
  prerequisites: string[];
  aluraUrl?: string;
  modules: Module[];
}
