import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, BookOpen, CheckCircle, Circle, Lock, Play } from 'lucide-react';
import { getCourseById, getUnitsByCourse, getLanguageById } from '@/data/staticData';
import { useLearningStore } from '@/stores/learningStore';
import { useState } from 'react';

export default function CourseDetailPage() {
  const { id } = useParams<{ id: string }>();
  const course = getCourseById(id || '');
  const courseUnits = getUnitsByCourse(id || '');
  const language = course ? getLanguageById(course.languageId) : null;
  const { getProgress } = useLearningStore();
  const [expandedUnit, setExpandedUnit] = useState<string | null>(courseUnits[0]?.id || null);

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">课程未找到</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-background">
      {/* Header */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 section-padding">
          <Link
            to={`/courses/${course.languageId}`}
            className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>返回课程列表</span>
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-2">
              <span
                className="px-3 py-1 rounded-lg text-sm font-medium"
                style={{ backgroundColor: language?.color + 'CC', color: 'white' }}
              >
                {language?.name}
              </span>
              <span className="px-3 py-1 bg-white/20 rounded-lg text-sm font-medium text-white">
                {course.level}
              </span>
            </div>
            <h1 className="font-display text-3xl font-bold text-white">{course.title}</h1>
            <p className="text-white/70 mt-2 max-w-xl">{course.description}</p>
          </motion.div>
        </div>
      </div>

      {/* Course Info */}
      <div className="section-padding py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-6 mb-8">
            <div className="flex items-center gap-2 text-gray-600">
              <BookOpen className="w-5 h-5" />
              <span className="text-sm">{course.totalUnits} 个单元</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Clock className="w-5 h-5" />
              <span className="text-sm">{course.estimatedHours} 小时</span>
            </div>
          </div>

          {/* Units */}
          <h2 className="font-display text-2xl font-bold text-brand-dark mb-6">课程单元</h2>
          <div className="space-y-4">
            {courseUnits.map((unit, index) => {
              const isExpanded = expandedUnit === unit.id;
              const isCompleted = index === 0;
              const isLocked = index > 1;

              return (
                <motion.div
                  key={unit.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
                >
                  <button
                    onClick={() => !isLocked && setExpandedUnit(isExpanded ? null : unit.id)}
                    className="w-full flex items-center gap-4 p-5 text-left transition-colors hover:bg-gray-50"
                  >
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        isCompleted
                          ? 'bg-brand-success/10 text-brand-success'
                          : isLocked
                          ? 'bg-gray-100 text-gray-400'
                          : 'bg-brand-primary/10 text-brand-primary'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle className="w-6 h-6" />
                      ) : isLocked ? (
                        <Lock className="w-6 h-6" />
                      ) : (
                        <Circle className="w-6 h-6" />
                      )}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="font-display text-lg font-bold text-brand-dark">
                          单元 {unit.order}: {unit.title}
                        </h3>
                        {isLocked && (
                          <span className="px-2 py-0.5 bg-gray-100 text-gray-500 rounded text-xs">
                            未解锁
                          </span>
                        )}
                      </div>
                      <p className="text-gray-500 text-sm mt-1">{unit.description}</p>
                    </div>

                    <div className="flex items-center gap-4 text-gray-400 text-sm">
                      <span>{unit.totalLessons} 课时</span>
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </button>

                  {/* Lessons */}
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="border-t border-gray-100"
                    >
                      <div className="p-5 space-y-3">
                        {unit.lessons.map((lesson, lessonIndex) => {
                          const progress = getProgress(lesson.id);
                          const lessonCompleted = progress?.completed;

                          return (
                            <Link
                              key={lesson.id}
                              to={`/learning/${lesson.type}`}
                              className="flex items-center gap-4 p-4 rounded-xl bg-brand-background hover:bg-brand-primary/5
                                         transition-all duration-200 group"
                            >
                              <div
                                className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                                  lessonCompleted
                                    ? 'bg-brand-success/10 text-brand-success'
                                    : 'bg-brand-primary/10 text-brand-primary'
                                }`}
                              >
                                {lessonCompleted ? (
                                  <CheckCircle className="w-5 h-5" />
                                ) : (
                                  <Play className="w-5 h-5 ml-0.5" />
                                )}
                              </div>

                              <div className="flex-1">
                                <h4 className="font-medium text-brand-dark group-hover:text-brand-primary transition-colors">
                                  {lesson.title}
                                </h4>
                                <div className="flex items-center gap-3 mt-1 text-gray-400 text-xs">
                                  <span className="capitalize">
                                    {lesson.type === 'vocabulary' && '词汇'}
                                    {lesson.type === 'grammar' && '语法'}
                                    {lesson.type === 'speaking' && '口语'}
                                    {lesson.type === 'listening' && '听力'}
                                  </span>
                                  <span>{lesson.estimatedMinutes} 分钟</span>
                                </div>
                              </div>

                              {lessonCompleted && (
                                <span className="text-brand-success text-sm font-medium">
                                  {progress?.score}分
                                </span>
                              )}
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
