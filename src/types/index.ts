export interface User {
  id: string;
  username: string;
  email: string;
  avatar: string;
  nativeLanguage: string;
  learningLanguages: string[];
  totalXP: number;
  streakDays: number;
  createdAt: Date;
}

export interface Language {
  id: string;
  name: string;
  code: string;
  flag: string;
  description: string;
  totalLearners: number;
  color: string;
}

export interface Course {
  id: string;
  languageId: string;
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  title: string;
  description: string;
  thumbnail: string;
  totalUnits: number;
  estimatedHours: number;
  isPremium: boolean;
}

export interface Unit {
  id: string;
  courseId: string;
  title: string;
  order: number;
  totalLessons: number;
  description: string;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  unitId: string;
  title: string;
  order: number;
  type: 'vocabulary' | 'grammar' | 'speaking' | 'listening';
  estimatedMinutes: number;
  exercises: Exercise[];
}

export interface Exercise {
  id: string;
  lessonId: string;
  type: 'flashcard' | 'multiple_choice' | 'fill_blank' | 'speaking' | 'listening';
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  audioUrl?: string;
  imageUrl?: string;
}

export interface LearningProgress {
  id: string;
  userId: string;
  lessonId: string;
  completed: boolean;
  score: number;
  timeSpent: number;
  completedAt?: Date;
}

export interface Achievement {
  id: string;
  userId: string;
  badgeId: string;
  badgeName: string;
  badgeIcon: string;
  earnedAt: Date;
}

export interface Post {
  id: string;
  userId: string;
  languageId: string;
  content: string;
  images: string[];
  likes: number;
  comments: Comment[];
  createdAt: Date;
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  content: string;
  createdAt: Date;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  requirement: string;
  requirementValue: number;
}

export interface Flashcard {
  id: string;
  word: string;
  pronunciation: string;
  meaning: string;
  example: string;
  exampleTranslation: string;
  imageUrl?: string;
}
