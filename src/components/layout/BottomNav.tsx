import { NavLink, useLocation } from 'react-router-dom';
import {
  Home,
  BookOpen,
  GraduationCap,
  BarChart3,
  MessageCircle,
  User,
} from 'lucide-react';

const navItems = [
  { path: '/', icon: Home, label: '首页' },
  { path: '/courses/en', icon: BookOpen, label: '课程' },
  { path: '/learning/vocabulary', icon: GraduationCap, label: '学习' },
  { path: '/progress', icon: BarChart3, label: '进度' },
  { path: '/community', icon: MessageCircle, label: '社区' },
  { path: '/profile', icon: User, label: '我的' },
];

export default function BottomNav() {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 lg:hidden z-50">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path ||
            (item.path !== '/' && location.pathname.startsWith('/' + item.path.split('/')[1]));

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'text-brand-primary'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
