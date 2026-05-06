import type { Language, Course, Unit, Lesson, Exercise, Post, Badge, Flashcard } from '@/types';

export const languages: Language[] = [
  {
    id: 'en',
    name: '英语',
    code: 'en',
    flag: '🇺🇸',
    description: '全球通用语言，商务与旅行必备',
    totalLearners: 1250000,
    color: '#3b82f6'
  },
  {
    id: 'ja',
    name: '日语',
    code: 'ja',
    flag: '🇯🇵',
    description: '探索动漫文化与商业机遇',
    totalLearners: 680000,
    color: '#ef4444'
  },
  {
    id: 'ko',
    name: '韩语',
    code: 'ko',
    flag: '🇰🇷',
    description: 'K-pop 与韩剧背后的语言魅力',
    totalLearners: 420000,
    color: '#8b5cf6'
  },
  {
    id: 'fr',
    name: '法语',
    code: 'fr',
    flag: '🇫🇷',
    description: '浪漫之语，艺术与文化的桥梁',
    totalLearners: 350000,
    color: '#06b6d4'
  },
  {
    id: 'es',
    name: '西班牙语',
    code: 'es',
    flag: '🇪🇸',
    description: '世界第二大母语，探索拉美文化',
    totalLearners: 580000,
    color: '#f59e0b'
  },
  {
    id: 'de',
    name: '德语',
    code: 'de',
    flag: '🇩🇪',
    description: '工程与哲学的语言，欧洲核心',
    totalLearners: 290000,
    color: '#10b981'
  }
];

export const courses: Course[] = [
  {
    id: 'en-a1',
    languageId: 'en',
    level: 'A1',
    title: '英语入门基础',
    description: '从零开始学习英语，掌握基础词汇和简单对话',
    thumbnail: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=300&fit=crop',
    totalUnits: 5,
    estimatedHours: 25,
    isPremium: false
  },
  {
    id: 'en-a2',
    languageId: 'en',
    level: 'A2',
    title: '英语初级进阶',
    description: '扩展词汇量，学习日常交流和基础语法',
    thumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=300&fit=crop',
    totalUnits: 6,
    estimatedHours: 30,
    isPremium: false
  },
  {
    id: 'en-b1',
    languageId: 'en',
    level: 'B1',
    title: '英语中级提升',
    description: '掌握复杂语法，能够进行流畅的日常对话',
    thumbnail: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&h=300&fit=crop',
    totalUnits: 8,
    estimatedHours: 40,
    isPremium: true
  },
  {
    id: 'ja-a1',
    languageId: 'ja',
    level: 'A1',
    title: '日语入门基础',
    description: '学习平假名、片假名和基础日常用语',
    thumbnail: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=400&h=300&fit=crop',
    totalUnits: 5,
    estimatedHours: 30,
    isPremium: false
  },
  {
    id: 'ja-a2',
    languageId: 'ja',
    level: 'A2',
    title: '日语初级进阶',
    description: '掌握基础汉字和日常会话表达',
    thumbnail: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&h=300&fit=crop',
    totalUnits: 6,
    estimatedHours: 35,
    isPremium: false
  },
  {
    id: 'ko-a1',
    languageId: 'ko',
    level: 'A1',
    title: '韩语入门基础',
    description: '学习韩文字母和基础日常对话',
    thumbnail: 'https://images.unsplash.com/photo-1538669716095-09471c8c6c7a?w=400&h=300&fit=crop',
    totalUnits: 5,
    estimatedHours: 25,
    isPremium: false
  }
];

export const units: Unit[] = [
  {
    id: 'en-a1-u1',
    courseId: 'en-a1',
    title: '问候与自我介绍',
    order: 1,
    totalLessons: 4,
    description: '学习基本的问候语和自我介绍表达',
    lessons: [
      {
        id: 'en-a1-u1-l1',
        unitId: 'en-a1-u1',
        title: '基础问候语',
        order: 1,
        type: 'vocabulary',
        estimatedMinutes: 10,
        exercises: []
      },
      {
        id: 'en-a1-u1-l2',
        unitId: 'en-a1-u1',
        title: '自我介绍',
        order: 2,
        type: 'grammar',
        estimatedMinutes: 15,
        exercises: []
      },
      {
        id: 'en-a1-u1-l3',
        unitId: 'en-a1-u1',
        title: '数字与时间',
        order: 3,
        type: 'vocabulary',
        estimatedMinutes: 12,
        exercises: []
      },
      {
        id: 'en-a1-u1-l4',
        unitId: 'en-a1-u1',
        title: '听力练习：初次见面',
        order: 4,
        type: 'listening',
        estimatedMinutes: 10,
        exercises: []
      }
    ]
  },
  {
    id: 'en-a1-u2',
    courseId: 'en-a1',
    title: '日常生活',
    order: 2,
    totalLessons: 4,
    description: '描述日常生活活动和习惯',
    lessons: [
      {
        id: 'en-a1-u2-l1',
        unitId: 'en-a1-u2',
        title: '家庭与住所',
        order: 1,
        type: 'vocabulary',
        estimatedMinutes: 12,
        exercises: []
      },
      {
        id: 'en-a1-u2-l2',
        unitId: 'en-a1-u2',
        title: '日常活动',
        order: 2,
        type: 'grammar',
        estimatedMinutes: 15,
        exercises: []
      },
      {
        id: 'en-a1-u2-l3',
        unitId: 'en-a1-u2',
        title: '食物与饮料',
        order: 3,
        type: 'vocabulary',
        estimatedMinutes: 10,
        exercises: []
      },
      {
        id: 'en-a1-u2-l4',
        unitId: 'en-a1-u2',
        title: '口语：点餐对话',
        order: 4,
        type: 'speaking',
        estimatedMinutes: 15,
        exercises: []
      }
    ]
  },
  {
    id: 'en-a1-u3',
    courseId: 'en-a1',
    title: '购物与消费',
    order: 3,
    totalLessons: 3,
    description: '在商店购物和询问价格',
    lessons: [
      {
        id: 'en-a1-u3-l1',
        unitId: 'en-a1-u3',
        title: '购物词汇',
        order: 1,
        type: 'vocabulary',
        estimatedMinutes: 10,
        exercises: []
      },
      {
        id: 'en-a1-u3-l2',
        unitId: 'en-a1-u3',
        title: '价格与数量',
        order: 2,
        type: 'grammar',
        estimatedMinutes: 12,
        exercises: []
      },
      {
        id: 'en-a1-u3-l3',
        unitId: 'en-a1-u3',
        title: '听力：在商店',
        order: 3,
        type: 'listening',
        estimatedMinutes: 10,
        exercises: []
      }
    ]
  }
];

export const exercises: Exercise[] = [
  {
    id: 'ex1',
    lessonId: 'en-a1-u1-l1',
    type: 'multiple_choice',
    question: '"Hello" 的中文意思是什么？',
    options: ['再见', '你好', '谢谢', '对不起'],
    correctAnswer: '你好',
    explanation: '"Hello" 是英语中最常用的问候语，对应中文的"你好"。'
  },
  {
    id: 'ex2',
    lessonId: 'en-a1-u1-l1',
    type: 'multiple_choice',
    question: '"Good morning" 应该在什么时间使用？',
    options: ['晚上', '下午', '早上', '任何时候'],
    correctAnswer: '早上',
    explanation: '"Good morning" 意为"早上好"，通常在上午使用。'
  },
  {
    id: 'ex3',
    lessonId: 'en-a1-u1-l2',
    type: 'fill_blank',
    question: 'My name ____ John.（用适当的be动词填空）',
    correctAnswer: 'is',
    explanation: '第一人称单数 "I" 后面用 "am"，第三人称单数后面用 "is"。'
  },
  {
    id: 'ex4',
    lessonId: 'en-a1-u2-l1',
    type: 'multiple_choice',
    question: '"Kitchen" 是指哪个房间？',
    options: ['卧室', '客厅', '厨房', '浴室'],
    correctAnswer: '厨房',
    explanation: '"Kitchen" 意为"厨房"，是做饭的地方。'
  }
];

export const flashcards: Flashcard[] = [
  {
    id: 'fc1',
    word: 'Hello',
    pronunciation: '/həˈloʊ/',
    meaning: '你好；喂',
    example: 'Hello, how are you today?',
    exampleTranslation: '你好，你今天怎么样？'
  },
  {
    id: 'fc2',
    word: 'Thank you',
    pronunciation: '/ˈθæŋk juː/',
    meaning: '谢谢你',
    example: 'Thank you for your help.',
    exampleTranslation: '谢谢你的帮助。'
  },
  {
    id: 'fc3',
    word: 'Good morning',
    pronunciation: '/ɡʊd ˈmɔːrnɪŋ/',
    meaning: '早上好',
    example: 'Good morning! Did you sleep well?',
    exampleTranslation: '早上好！你睡得好吗？'
  },
  {
    id: 'fc4',
    word: 'Family',
    pronunciation: '/ˈfæməli/',
    meaning: '家庭；家人',
    example: 'My family is very important to me.',
    exampleTranslation: '我的家人对我来说非常重要。'
  },
  {
    id: 'fc5',
    word: 'Delicious',
    pronunciation: '/dɪˈlɪʃəs/',
    meaning: '美味的',
    example: 'This cake is absolutely delicious!',
    exampleTranslation: '这个蛋糕 absolutely 美味！'
  },
  {
    id: 'fc6',
    word: 'Beautiful',
    pronunciation: '/ˈbjuːtɪfl/',
    meaning: '美丽的',
    example: 'The sunset is beautiful today.',
    exampleTranslation: '今天的日落很美。'
  }
];

export const posts: Post[] = [
  {
    id: 'p1',
    userId: 'u1',
    languageId: 'en',
    content: '今天完成了英语 A1 课程的前三个单元！感觉进步很大，特别是听力部分。坚持就是胜利！💪',
    images: [],
    likes: 24,
    comments: [
      {
        id: 'c1',
        postId: 'p1',
        userId: 'u2',
        content: '太棒了！继续加油！',
        createdAt: new Date('2024-01-15T10:30:00')
      }
    ],
    createdAt: new Date('2024-01-15T09:00:00')
  },
  {
    id: 'p2',
    userId: 'u3',
    languageId: 'ja',
    content: '终于记住了所有平假名！接下来要开始片假名的学习了。日语真的很有趣！🎌',
    images: [],
    likes: 18,
    comments: [],
    createdAt: new Date('2024-01-14T16:20:00')
  },
  {
    id: 'p3',
    userId: 'u2',
    languageId: 'ko',
    content: '看韩剧不用字幕的目标又近了一步！今天学会了如何用韩语点餐。🍜',
    images: [],
    likes: 32,
    comments: [
      {
        id: 'c2',
        postId: 'p3',
        userId: 'u1',
        content: '我也在学韩语！一起加油！',
        createdAt: new Date('2024-01-14T18:00:00')
      },
      {
        id: 'c3',
        postId: 'p3',
        userId: 'u4',
        content: '能分享下学习心得吗？',
        createdAt: new Date('2024-01-14T19:30:00')
      }
    ],
    createdAt: new Date('2024-01-14T15:00:00')
  },
  {
    id: 'p4',
    userId: 'u4',
    languageId: 'en',
    content: '连续学习 30 天达成！解锁了"学习达人"徽章。感谢 LinguaFlow 让我养成了每天学习的习惯。',
    images: [],
    likes: 45,
    comments: [],
    createdAt: new Date('2024-01-13T08:00:00')
  }
];

export const badges: Badge[] = [
  {
    id: 'badge1',
    name: '初出茅庐',
    icon: 'Star',
    description: '完成第一节课程',
    requirement: 'lessons_completed',
    requirementValue: 1
  },
  {
    id: 'badge2',
    name: '词汇达人',
    icon: 'BookOpen',
    description: '掌握 100 个单词',
    requirement: 'words_learned',
    requirementValue: 100
  },
  {
    id: 'badge3',
    name: '语法专家',
    icon: 'PenTool',
    description: '完成 20 个语法练习',
    requirement: 'grammar_completed',
    requirementValue: 20
  },
  {
    id: 'badge4',
    name: '口语之星',
    icon: 'Mic',
    description: '完成 10 次口语练习',
    requirement: 'speaking_completed',
    requirementValue: 10
  },
  {
    id: 'badge5',
    name: '听力高手',
    icon: 'Headphones',
    description: '完成 15 个听力练习',
    requirement: 'listening_completed',
    requirementValue: 15
  },
  {
    id: 'badge6',
    name: '学习达人',
    icon: 'Flame',
    description: '连续学习 30 天',
    requirement: 'streak_days',
    requirementValue: 30
  },
  {
    id: 'badge7',
    name: '多语言大师',
    icon: 'Globe',
    description: '学习 3 种语言',
    requirement: 'languages_started',
    requirementValue: 3
  },
  {
    id: 'badge8',
    name: '社区活跃者',
    icon: 'MessageCircle',
    description: '发布 10 条动态',
    requirement: 'posts_created',
    requirementValue: 10
  }
];

export const getCoursesByLanguage = (languageId: string): Course[] => {
  return courses.filter(c => c.languageId === languageId);
};

export const getUnitsByCourse = (courseId: string): Unit[] => {
  return units.filter(u => u.courseId === courseId);
};

export const getCourseById = (courseId: string): Course | undefined => {
  return courses.find(c => c.id === courseId);
};

export const getLanguageById = (languageId: string): Language | undefined => {
  return languages.find(l => l.id === languageId);
};
