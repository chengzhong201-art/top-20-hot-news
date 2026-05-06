import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Home,
  BookOpen,
  GraduationCap,
  BarChart3,
  MessageCircle,
  User,
  LogOut,
  Languages,
} from 'lucide-react';
import { useUserStore } from '@/stores/userStore';

const navItems = [
  { path: '/', icon: Home, label: '首页' },
  { path: '/courses/en', icon: BookOpen, label: '课程' },
  { path: '/learning/vocabulary', icon: GraduationCap, label: '学习' },
  { path: '/progress', icon: BarChart3, label: '进度' },
  { path: '/community', icon: MessageCircle, label: '社区' },
  { path: '/profile', icon: User, label: '我的' },
];

export default function Sidebar() {
  const location = useLocation();
  const { user, logout } = useUserStore();

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-brand-primary text-white hidden lg:flex flex-col z-50">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-gradient-to-br from-brand-secondary to-orange-400 rounded-xl flex items-center justify-center">
            <Languages className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold">LinguaFlow</h1>
            <p className="text-xs text-white/60">沉浸式语言学习</p>
          </div>
        </div>

        {user && (
          <div className="flex items-center gap-3 mb-6 p-3 bg-white/10 rounded-xl">
            <img
              src={user.avatar}
              alt={user.username}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm truncate">{user.username}</p>
              <p className="text-xs text-white/60">{user.totalXP} XP</p>
            </div>
          </div>
        )}

        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path ||
              (item.path !== '/' && location.pathname.startsWith(item.path.split('/')[1] === '' ? '/' : '/' + item.path.split('/')[1]));

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-white/20 text-white shadow-lg'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute left-0 w-1 h-8 bg-brand-secondary rounded-r-full"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto p-6">
        <button
          onClick={logout}
          className="flex items-center gap-3 px-4 py-3 text-white/70 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-200 w-full"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">退出登录</span>
        </button>
      </div>
    </aside>
  );
}
