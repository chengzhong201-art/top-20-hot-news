import { create } from 'zustand';
import type { Course, Lesson, LearningProgress } from '@/types';

interface LearningStore {
  currentLanguage: string | null;
  currentCourse: Course | null;
  currentLesson: Lesson | null;
  progress: LearningProgress[];
  setCurrentLanguage: (langId: string) => void;
  setCurrentCourse: (course: Course | null) => void;
  setCurrentLesson: (lesson: Lesson | null) => void;
  completeLesson: (lessonId: string, score: number) => void;
  getProgress: (lessonId: string) => LearningProgress | undefined;
  addXP: (amount: number) => void;
}

const mockProgress: LearningProgress[] = [
  { id: 'lp1', userId: 'u1', lessonId: 'en-a1-u1-l1', completed: true, score: 90, timeSpent: 600, completedAt: new Date('2024-01-10') },
  { id: 'lp2', userId: 'u1', lessonId: 'en-a1-u1-l2', completed: true, score: 85, timeSpent: 900, completedAt: new Date('2024-01-11') },
  { id: 'lp3', userId: 'u1', lessonId: 'en-a1-u1-l3', completed: true, score: 95, timeSpent: 720, completedAt: new Date('2024-01-12') },
  { id: 'lp4', userId: 'u1', lessonId: 'en-a1-u2-l1', completed: false, score: 0, timeSpent: 300 },
];

export const useLearningStore = create<LearningStore>((set, get) => ({
  currentLanguage: 'en',
  currentCourse: null,
  currentLesson: null,
  progress: mockProgress,

  setCurrentLanguage: (langId: string) => {
    set({ currentLanguage: langId });
  },

  setCurrentCourse: (course: Course | null) => {
    set({ currentCourse: course });
  },

  setCurrentLesson: (lesson: Lesson | null) => {
    set({ currentLesson: lesson });
  },

  completeLesson: (lessonId: string, score: number) => {
    const existing = get().progress.find(p => p.lessonId === lessonId);
    if (existing) {
      set((state) => ({
        progress: state.progress.map(p =>
          p.lessonId === lessonId
            ? { ...p, completed: true, score, completedAt: new Date() }
            : p
        ),
      }));
    } else {
      const newProgress: LearningProgress = {
        id: 'lp' + Date.now(),
        userId: 'u1',
        lessonId,
        completed: true,
        score,
        timeSpent: 0,
        completedAt: new Date(),
      };
      set((state) => ({ progress: [...state.progress, newProgress] }));
    }
  },

  getProgress: (lessonId: string) => {
    return get().progress.find(p => p.lessonId === lessonId);
  },

  addXP: (amount: number) => {
    // XP is managed in userStore, this is a placeholder for future integration
    console.log(`Added ${amount} XP`);
  },
}));
