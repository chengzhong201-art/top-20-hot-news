import { create } from 'zustand';
import type { Achievement } from '@/types';

interface AchievementStore {
  achievements: Achievement[];
  unlockedBadges: string[];
  unlockBadge: (badgeId: string, badgeName: string, badgeIcon: string) => void;
  checkLessonCompletion: (totalLessons: number) => void;
  checkStreak: (streakDays: number) => void;
}

const mockAchievements: Achievement[] = [
  {
    id: 'a1',
    userId: 'u1',
    badgeId: 'badge1',
    badgeName: '初出茅庐',
    badgeIcon: 'Star',
    earnedAt: new Date('2024-01-10'),
  },
  {
    id: 'a2',
    userId: 'u1',
    badgeId: 'badge2',
    badgeName: '词汇达人',
    badgeIcon: 'BookOpen',
    earnedAt: new Date('2024-01-12'),
  },
  {
    id: 'a3',
    userId: 'u1',
    badgeId: 'badge5',
    badgeName: '听力高手',
    badgeIcon: 'Headphones',
    earnedAt: new Date('2024-01-14'),
  },
];

export const useAchievementStore = create<AchievementStore>((set, get) => ({
  achievements: mockAchievements,
  unlockedBadges: mockAchievements.map((a) => a.badgeId),

  unlockBadge: (badgeId: string, badgeName: string, badgeIcon: string) => {
    if (get().unlockedBadges.includes(badgeId)) return;

    const newAchievement: Achievement = {
      id: 'a' + Date.now(),
      userId: 'u1',
      badgeId,
      badgeName,
      badgeIcon,
      earnedAt: new Date(),
    };

    set((state) => ({
      achievements: [...state.achievements, newAchievement],
      unlockedBadges: [...state.unlockedBadges, badgeId],
    }));
  },

  checkLessonCompletion: (totalLessons: number) => {
    if (totalLessons >= 1 && !get().unlockedBadges.includes('badge1')) {
      get().unlockBadge('badge1', '初出茅庐', 'Star');
    }
  },

  checkStreak: (streakDays: number) => {
    if (streakDays >= 30 && !get().unlockedBadges.includes('badge6')) {
      get().unlockBadge('badge6', '学习达人', 'Flame');
    }
  },
}));
