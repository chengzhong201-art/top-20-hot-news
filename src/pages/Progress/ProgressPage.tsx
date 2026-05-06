import { motion } from 'framer-motion';
import { BookOpen, Clock, Trophy, Flame, TrendingUp, Calendar } from 'lucide-react';
import { useUserStore } from '@/stores/userStore';
import { useLearningStore } from '@/stores/learningStore';
import { useAchievementStore } from '@/stores/achievementStore';
import { badges } from '@/data/staticData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const weeklyData = [
  { day: '周一', minutes: 45 },
  { day: '周二', minutes: 60 },
  { day: '周三', minutes: 30 },
  { day: '周四', minutes: 90 },
  { day: '周五', minutes: 45 },
  { day: '周六', minutes: 120 },
  { day: '周日', minutes: 75 },
];

const skillData = [
  { name: '词汇', value: 75, color: '#3b82f6' },
  { name: '语法', value: 60, color: '#8b5cf6' },
  { name: '口语', value: 45, color: '#f97316' },
  { name: '听力', value: 70, color: '#10b981' },
];

const iconMap: Record<string, React.ElementType> = {
  Star: Trophy,
  BookOpen: BookOpen,
  PenTool: TrendingUp,
  Mic: Flame,
  Headphones: Clock,
  Flame: Flame,
  Globe: Trophy,
  MessageCircle: BookOpen,
};

export default function ProgressPage() {
  const { user } = useUserStore();
  const { progress } = useLearningStore();
  const { achievements, unlockedBadges } = useAchievementStore();

  const completedLessons = progress.filter(p => p.completed).length;
  const totalStudyTime = progress.reduce((acc, p) => acc + p.timeSpent, 0);
  const averageScore = progress.filter(p => p.completed).reduce((acc, p) => acc + p.score, 0) / (completedLessons || 1);

  return (
    <div className="min-h-screen bg-brand-background">
      {/* Header */}
      <div className="bg-brand-primary text-white py-8 section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-display text-3xl font-bold mb-2">学习进度</h1>
            <p className="text-white/70">追踪你的学习成果，见证每一步进步</p>
          </motion.div>
        </div>
      </div>

      <div className="section-padding py-8">
        <div className="max-w-7xl mx-auto">
          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              {
                icon: BookOpen,
                label: '已完成课时',
                value: completedLessons.toString(),
                color: 'bg-blue-500',
              },
              {
                icon: Clock,
                label: '学习时长',
                value: `${Math.floor(totalStudyTime / 60)}小时`,
                color: 'bg-purple-500',
              },
              {
                icon: Trophy,
                label: '平均得分',
                value: `${Math.round(averageScore)}分`,
                color: 'bg-amber-500',
              },
              {
                icon: Flame,
                label: '连续学习',
                value: `${user?.streakDays || 0}天`,
                color: 'bg-orange-500',
              },
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
                >
                  <div className={`w-10 h-10 ${stat.color} rounded-xl flex items-center justify-center mb-3`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-2xl font-bold text-brand-dark">{stat.value}</p>
                  <p className="text-gray-500 text-sm">{stat.label}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Weekly Activity */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            >
              <h3 className="font-display text-lg font-bold text-brand-dark mb-6">本周学习时长</h3>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={weeklyData}>
                  <defs>
                    <linearGradient id="colorMinutes" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e1b4b',
                      border: 'none',
                      borderRadius: '12px',
                      color: '#fff',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="minutes"
                    stroke="#6366f1"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorMinutes)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Skills Distribution */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            >
              <h3 className="font-display text-lg font-bold text-brand-dark mb-6">技能分布</h3>
              <div className="flex items-center gap-8">
                <ResponsiveContainer width="50%" height={200}>
                  <PieChart>
                    <Pie
                      data={skillData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {skillData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex-1 space-y-3">
                  {skillData.map((skill, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: skill.color }}
                      />
                      <span className="text-sm text-gray-600 flex-1">{skill.name}</span>
                      <span className="text-sm font-bold text-brand-dark">{skill.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <h3 className="font-display text-xl font-bold text-brand-dark mb-6">成就徽章</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {badges.map((badge, index) => {
                const isUnlocked = unlockedBadges.includes(badge.id);
                const IconComponent = iconMap[badge.icon] || Trophy;

                return (
                  <motion.div
                    key={badge.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className={`relative bg-white rounded-2xl p-5 shadow-sm border transition-all duration-300 ${
                      isUnlocked
                        ? 'border-brand-secondary/30 hover:shadow-lg'
                        : 'border-gray-100 opacity-60 grayscale'
                    }`}
                  >
                    {isUnlocked && (
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-brand-success rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}

                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 ${
                        isUnlocked
                          ? 'bg-gradient-to-br from-brand-secondary to-orange-400'
                          : 'bg-gray-200'
                      }`}
                    >
                      <IconComponent className={`w-6 h-6 ${isUnlocked ? 'text-white' : 'text-gray-400'}`} />
                    </div>

                    <h4 className="font-display font-bold text-brand-dark mb-1">{badge.name}</h4>
                    <p className="text-gray-500 text-xs">{badge.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Calendar Heatmap */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-8 bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
          >
            <div className="flex items-center gap-2 mb-6">
              <Calendar className="w-5 h-5 text-brand-primary" />
              <h3 className="font-display text-lg font-bold text-brand-dark">学习日历</h3>
            </div>
            <div className="grid grid-cols-7 gap-2">
              {['一', '二', '三', '四', '五', '六', '日'].map((day) => (
                <div key={day} className="text-center text-xs text-gray-400 py-2">
                  周{day}
                </div>
              ))}
              {Array.from({ length: 28 }).map((_, i) => {
                const intensity = [0, 1, 2, 3, 2, 1, 0, 0, 2, 3, 1, 0, 2, 3, 0, 1, 2, 3, 2, 1, 0, 0, 1, 2, 3, 2, 1, 0][i] || 0;
                const colors = ['bg-gray-100', 'bg-brand-success/20', 'bg-brand-success/40', 'bg-brand-success/60', 'bg-brand-success'];

                return (
                  <div
                    key={i}
                    className={`aspect-square rounded-lg ${colors[intensity]} transition-all hover:scale-110`}
                  />
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
