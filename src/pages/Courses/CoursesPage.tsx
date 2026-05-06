import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, BookOpen, Crown, ChevronRight } from 'lucide-react';
import { getCoursesByLanguage, getLanguageById, getUnitsByCourse } from '@/data/staticData';
import { useLearningStore } from '@/stores/learningStore';

export default function CoursesPage() {
  const { lang } = useParams<{ lang: string }>();
  const language = getLanguageById(lang || 'en');
  const languageCourses = getCoursesByLanguage(lang || 'en');
  const { setCurrentCourse } = useLearningStore();

  const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  if (!language) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">语言未找到</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-background">
      {/* Header */}
      <div className="bg-brand-primary text-white py-12 section-padding">
        <div className="max-w-7xl mx-auto">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>返回首页</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="text-6xl">{language.flag}</span>
              <div>
                <h1 className="font-display text-4xl font-bold">{language.name}课程</h1>
                <p className="text-white/70 mt-1">{language.description}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Level Path */}
      <div className="section-padding py-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-2xl font-bold text-brand-dark mb-8">学习路径</h2>

          <div className="relative">
            {/* Connection line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-success via-brand-secondary to-brand-danger hidden md:block" />

            <div className="space-y-6">
              {levels.map((level, index) => {
                const courses = languageCourses.filter(c => c.level === level);
                const isUnlocked = index <= 1;
                const isCompleted = index === 0;

                return (
                  <motion.div
                    key={level}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="relative"
                  >
                    <div className="flex items-start gap-4 md:gap-8">
                      {/* Level node */}
                      <div className="relative z-10 flex-shrink-0">
                        <div
                          className={`w-16 h-16 rounded-2xl flex items-center justify-center font-bold text-lg
                                      transition-all duration-300 ${
                            isCompleted
                              ? 'bg-brand-success text-white shadow-lg shadow-brand-success/30'
                              : isUnlocked
                              ? 'bg-white text-brand-primary shadow-lg border-2 border-brand-primary'
                              : 'bg-gray-200 text-gray-400 border-2 border-gray-300'
                          }`}
                        >
                          {level}
                        </div>
                      </div>

                      {/* Courses */}
                      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                        {courses.length > 0 ? (
                          courses.map((course) => (
                            <Link
                              key={course.id}
                              to={`/course/${course.id}`}
                              onClick={() => setCurrentCourse(course)}
                              className={`group block bg-white rounded-xl p-5 shadow-sm border transition-all duration-300
                                          hover:shadow-lg hover:-translate-y-0.5 ${
                                isUnlocked
                                  ? 'border-gray-100 cursor-pointer'
                                  : 'border-gray-200 opacity-60 cursor-not-allowed'
                              }`}
                            >
                              <div className="flex items-start justify-between mb-3">
                                <h3 className="font-display text-lg font-bold text-brand-dark group-hover:text-brand-primary transition-colors">
                                  {course.title}
                                </h3>
                                {course.isPremium && (
                                  <Crown className="w-5 h-5 text-brand-secondary" />
                                )}
                              </div>

                              <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                                {course.description}
                              </p>

                              <div className="flex items-center gap-4 text-gray-400 text-xs">
                                <div className="flex items-center gap-1">
                                  <BookOpen className="w-3 h-3" />
                                  <span>{course.totalUnits} 单元</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  <span>{course.estimatedHours} 小时</span>
                                </div>
                                <ChevronRight className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                              </div>
                            </Link>
                          ))
                        ) : (
                          <div className="bg-gray-50 rounded-xl p-5 border border-dashed border-gray-200">
                            <p className="text-gray-400 text-sm">该等级课程即将上线</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
