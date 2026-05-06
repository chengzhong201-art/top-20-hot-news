import { create } from 'zustand';
import type { User } from '@/types';

interface UserStore {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  register: (username: string, email: string, password: string) => Promise<void>;
}

const mockUser: User = {
  id: 'u1',
  username: 'LanguageLearner',
  email: 'learner@example.com',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face',
  nativeLanguage: 'zh',
  learningLanguages: ['en', 'ja'],
  totalXP: 2450,
  streakDays: 12,
  createdAt: new Date('2024-01-01'),
};

export const useUserStore = create<UserStore>((set) => ({
  user: mockUser,
  isAuthenticated: true,

  login: async (email: string, password: string) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (email && password) {
      set({ user: mockUser, isAuthenticated: true });
      localStorage.setItem('user', JSON.stringify(mockUser));
    }
  },

  logout: () => {
    set({ user: null, isAuthenticated: false });
    localStorage.removeItem('user');
  },

  updateProfile: (data: Partial<User>) => {
    set((state) => ({
      user: state.user ? { ...state.user, ...data } : null,
    }));
  },

  register: async (username: string, email: string, password: string) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const newUser: User = {
      id: 'u' + Date.now(),
      username,
      email,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face',
      nativeLanguage: 'zh',
      learningLanguages: [],
      totalXP: 0,
      streakDays: 0,
      createdAt: new Date(),
    };
    set({ user: newUser, isAuthenticated: true });
    localStorage.setItem('user', JSON.stringify(newUser));
  },
}));
