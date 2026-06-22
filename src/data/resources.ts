export type ResourceFormat = 'PDF' | 'Video' | 'Link' | 'Document' | 'Guide';
export type ResourceCategory = 'Assessment' | 'Curriculum' | 'Pedagogy' | 'Policy' | 'Case Study' | 'Tool';
export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Resource {
  id: string;
  title: string;
  description: string;
  category: ResourceCategory;
  format: ResourceFormat;
  difficulty: DifficultyLevel;
  thumbnailUrl: string;
  downloadUrl: string;
  tags: string[];
  featured?: boolean;
  publishedAt: string;
}

export const categories: ResourceCategory[] = ['Assessment', 'Curriculum', 'Pedagogy', 'Policy', 'Case Study', 'Tool'];
export const formats: ResourceFormat[] = ['PDF', 'Video', 'Link', 'Document', 'Guide'];

export const resources: Resource[] = [
  {
    id: '1',
    title: 'Designing Competency-Based Assessments',
    description: 'A comprehensive guide on creating effective assessments that measure student mastery of specific competencies.',
    category: 'Assessment',
    format: 'PDF',
    difficulty: 'Intermediate',
    thumbnailUrl: 'https://images.unsplash.com/photo-1454165833767-027ff33027ef?w=800&q=80',
    downloadUrl: '#',
    tags: ['assessment', 'design', 'mastery'],
    featured: true,
    publishedAt: '2024-03-15',
  },
  {
    id: '2',
    title: 'Introduction to CBE Frameworks',
    description: 'Learn the fundamental principles of Competency-Based Education and how to implement them in your institution.',
    category: 'Curriculum',
    format: 'Video',
    difficulty: 'Beginner',
    thumbnailUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80',
    downloadUrl: '#',
    tags: ['basics', 'framework', 'intro'],
    featured: true,
    publishedAt: '2024-02-10',
  },
  {
    id: '3',
    title: 'Policy Guidelines for CBE Implementation',
    description: 'Official documentation and policy recommendations for state-wide CBE adoption and credit transfer.',
    category: 'Policy',
    format: 'Document',
    difficulty: 'Advanced',
    thumbnailUrl: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80',
    downloadUrl: '#',
    tags: ['policy', 'governance', 'adoption'],
    publishedAt: '2024-01-20',
  },
  {
    id: '4',
    title: 'CBE Pedagogy: Student-Centered Learning',
    description: 'Explore teaching strategies that prioritize individual student progress and mastery over seat time.',
    category: 'Pedagogy',
    format: 'Guide',
    difficulty: 'Intermediate',
    thumbnailUrl: 'https://images.unsplash.com/photo-1524178232363-1fb28f74b0cd?w=800&q=80',
    downloadUrl: '#',
    tags: ['pedagogy', 'student-centered', 'teaching'],
    featured: true,
    publishedAt: '2024-03-01',
  },
  {
    id: '5',
    title: 'Case Study: Western Governors University',
    description: 'A deep dive into the CBE model of one of the pioneers in competency-based higher education.',
    category: 'Case Study',
    format: 'Link',
    difficulty: 'Intermediate',
    thumbnailUrl: 'https://images.unsplash.com/photo-1523050335456-c38459a0d31f?w=800&q=80',
    downloadUrl: '#',
    tags: ['WGU', 'higher-ed', 'success-story'],
    publishedAt: '2023-11-15',
  },
  {
    id: '6',
    title: 'Competency Mapping Tool',
    description: 'An interactive spreadsheet designed to help educators map learning outcomes to specific competencies.',
    category: 'Tool',
    format: 'Document',
    difficulty: 'Beginner',
    thumbnailUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    downloadUrl: '#',
    tags: ['mapping', 'planning', 'spreadsheet'],
    publishedAt: '2024-04-05',
  },
];
