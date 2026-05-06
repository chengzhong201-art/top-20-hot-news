## 1. 架构设计

```mermaid
graph TB
    subgraph 前端层
        A[React 18 + TypeScript]
        B[React Router]
        C[Tailwind CSS]
        D[Zustand]
        E[Framer Motion]
        F[Recharts]
    end

    subgraph 数据层
        G[localStorage]
        H[IndexedDB]
        I[JSON 静态数据]
    end

    subgraph 浏览器 API
        J[Web Audio API]
        K[MediaRecorder]
        L[SpeechRecognition]
    end

    A --> B
    A --> C
    A --> D
    A --> E
    A --> F
    A --> G
    A --> H
    A --> I
    A --> J
    A --> K
    A --> L
```

## 2. 技术描述

- **前端框架**: React@18 + TypeScript
- **初始化工具**: vite-init（react-ts 模板）
- **路由**: React Router DOM@6
- **状态管理**: Zustand
- **样式方案**: Tailwind CSS@3
- **动画库**: Framer Motion
- **图表库**: Recharts
- **图标库**: Lucide React
- **构建工具**: Vite@5
- **包管理器**: pnpm（优先）/ npm

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 首页 - 平台介绍与语言选择 |
| /courses/:lang | 课程页 - 分级课程体系 |
| /course/:id | 课程详情页 - 单元列表 |
| /learning/:type | 学习页 - 互动学习模块 |
| /progress | 进度页 - 个人仪表盘 |
| /community | 社区页 - 学习交流 |
| /profile | 用户中心 - 个人资料 |
| /login | 登录页 |
| /register | 注册页 |

## 4. 数据模型

### 4.1 数据模型定义

```mermaid
erDiagram
    USER ||--o{ LEARNING_PROGRESS : has
    USER ||--o{ ACHIEVEMENT : earns
    USER ||--o{ POST : creates
    LANGUAGE ||--o{ COURSE : contains
    COURSE ||--o{ UNIT : contains
    UNIT ||--o{ LESSON : contains
    LESSON ||--o{ EXERCISE : contains

    USER {
        string id PK
        string username
        string email
        string avatar
        string nativeLanguage
        array learningLanguages
        number totalXP
        number streakDays
        date createdAt
    }

    LANGUAGE {
        string id PK
        string name
        string code
        string flag
        string description
        number totalLearners
    }

    COURSE {
        string id PK
        string languageId FK
        string level
        string title
        string description
        string thumbnail
        number totalUnits
        number estimatedHours
    }

    UNIT {
        string id PK
        string courseId FK
        string title
        number order
        number totalLessons
        string description
    }

    LESSON {
        string id PK
        string unitId FK
        string title
        number order
        string type
        number estimatedMinutes
    }

    EXERCISE {
        string id PK
        string lessonId FK
        string type
        string question
        array options
        string correctAnswer
        string explanation
    }

    LEARNING_PROGRESS {
        string id PK
        string userId FK
        string lessonId FK
        boolean completed
        number score
        number timeSpent
        date completedAt
    }

    ACHIEVEMENT {
        string id PK
        string userId FK
        string badgeId
        string badgeName
        string badgeIcon
        date earnedAt
    }

    POST {
        string id PK
        string userId FK
        string languageId FK
        string content
        array images
        number likes
        number comments
        date createdAt
    }
```

### 4.2 数据结构定义

```typescript
// 用户类型
interface User {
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

// 语言类型
interface Language {
  id: string;
  name: string;
  code: string;
  flag: string;
  description: string;
  totalLearners: number;
  color: string;
}

// 课程类型
interface Course {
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

// 单元类型
interface Unit {
  id: string;
  courseId: string;
  title: string;
  order: number;
  totalLessons: number;
  description: string;
  lessons: Lesson[];
}

// 课时类型
interface Lesson {
  id: string;
  unitId: string;
  title: string;
  order: number;
  type: 'vocabulary' | 'grammar' | 'speaking' | 'listening';
  estimatedMinutes: number;
  exercises: Exercise[];
}

// 练习类型
interface Exercise {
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

// 学习进度类型
interface LearningProgress {
  id: string;
  userId: string;
  lessonId: string;
  completed: boolean;
  score: number;
  timeSpent: number;
  completedAt?: Date;
}

// 成就类型
interface Achievement {
  id: string;
  userId: string;
  badgeId: string;
  badgeName: string;
  badgeIcon: string;
  earnedAt: Date;
}

// 社区帖子类型
interface Post {
  id: string;
  userId: string;
  languageId: string;
  content: string;
  images: string[];
  likes: number;
  comments: Comment[];
  createdAt: Date;
}

// 评论类型
interface Comment {
  id: string;
  postId: string;
  userId: string;
  content: string;
  createdAt: Date;
}
```

## 5. 状态管理设计

### 5.1 Zustand Store 结构

```typescript
// 用户状态
interface UserStore {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

// 学习状态
interface LearningStore {
  currentLanguage: string | null;
  currentCourse: Course | null;
  currentLesson: Lesson | null;
  progress: LearningProgress[];
  setCurrentLanguage: (langId: string) => void;
  setCurrentCourse: (courseId: string) => void;
  completeLesson: (lessonId: string, score: number) => void;
  getProgress: (lessonId: string) => LearningProgress | undefined;
}

// 社区状态
interface CommunityStore {
  posts: Post[];
  currentFilter: string;
  addPost: (post: Omit<Post, 'id' | 'createdAt'>) => void;
  likePost: (postId: string) => void;
  setFilter: (filter: string) => void;
}

// 成就状态
interface AchievementStore {
  achievements: Achievement[];
  unlockedBadges: string[];
  checkAchievements: (action: string, value: number) => void;
  unlockBadge: (badgeId: string) => void;
}
```

## 6. 组件架构

### 6.1 组件层级

```
App
├── Layout
│   ├── Sidebar (桌面端)
│   ├── BottomNav (移动端)
│   └── Header
├── Pages
│   ├── HomePage
│   │   ├── HeroSection
│   │   ├── LanguageSelector
│   │   ├── PopularCourses
│   │   └── ActivityFeed
│   ├── CoursesPage
│   │   ├── LevelTree
│   │   ├── CourseCard
│   │   └── UnitAccordion
│   ├── LearningPage
│   │   ├── FlashcardExercise
│   │   ├── MultipleChoiceExercise
│   │   ├── SpeakingExercise
│   │   └── ListeningExercise
│   ├── ProgressPage
│   │   ├── StatsDashboard
│   │   ├── AchievementWall
│   │   └── StreakCalendar
│   ├── CommunityPage
│   │   ├── PostCard
│   │   ├── CommentSection
│   │   └── TopicFilter
│   └── ProfilePage
│       ├── ProfileHeader
│       ├── SettingsForm
│       └── SubscriptionCard
└── Common Components
    ├── Button
    ├── Card
    ├── ProgressBar
    ├── Badge
    ├── Modal
    └── Toast
```

## 7. 性能优化策略

### 7.1 渲染优化
- 使用 React.memo 包裹纯展示组件
- 使用 useMemo 缓存计算结果
- 使用 useCallback 缓存回调函数
- 虚拟列表渲染长列表（社区帖子、课程列表）

### 7.2 资源优化
- 图片懒加载（Intersection Observer API）
- 音频资源按需加载
- 字体文件预加载关键字体
- 使用 CSS 动画替代 JS 动画

### 7.3 数据优化
- localStorage 数据压缩存储
- IndexedDB 批量读写操作
- 学习进度增量同步

## 8. 浏览器兼容性

- **目标浏览器**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **音频支持**: Web Audio API + MediaRecorder API
- **存储支持**: localStorage + IndexedDB
- **响应式**: 支持触摸和鼠标交互

## 9. 开发环境配置

### 9.1 依赖列表

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0",
    "zustand": "^4.4.0",
    "framer-motion": "^10.16.0",
    "recharts": "^2.10.0",
    "lucide-react": "^0.294.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.0.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "@vitejs/plugin-react": "^4.2.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0",
    "tailwindcss": "^3.3.0",
    "typescript": "^5.3.0",
    "vite": "^5.0.0"
  }
}
```

### 9.2 Tailwind 配置

```javascript
// tailwind.config.js
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#1e1b4b',
          secondary: '#f97316',
          success: '#10b981',
          danger: '#f43f5e',
          background: '#f8fafc',
          dark: '#0f172a'
        }
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Noto Sans SC', 'Source Sans Pro', 'sans-serif'],
        handwritten: ['Caveat', 'cursive']
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'bounce-in': 'bounceIn 0.6s ease-out',
        'flip': 'flip 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        bounceIn: {
          '0%': { transform: 'scale(0)' },
          '50%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)' }
        },
        flip: {
          '0%': { transform: 'rotateY(0deg)' },
          '100%': { transform: 'rotateY(180deg)' }
        }
      }
    }
  },
  plugins: []
}
```

## 10. 安全考虑

- 用户密码前端加密（bcryptjs）
- XSS 防护（React 自动转义）
- CSRF 防护（后续后端对接）
- 敏感数据不存储在 localStorage
- 音频录制权限请求
