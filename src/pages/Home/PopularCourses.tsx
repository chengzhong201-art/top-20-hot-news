import { motion } from 'framer-motion';
import { Clock, BookOpen, Star, Crown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { courses } from '@/data/staticData';
import { getLanguageById } from '@/data/staticData';

export default function PopularCourses() {
  const popularCourses = courses.slice(0, 4);

  return (
    <section className="py-20 section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-dark mb-4">
            热门课程推荐
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            精选最受欢迎的课程，助你快速入门
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularCourses.map((course, index) => {
            const language = getLanguageById(course.languageId);
            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link
                  to={`/course/${course.id}`}
                  className="group block bg-brand-background rounded-2xl overflow-hidden shadow-sm
                             transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                >
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <span
                        className="px-2 py-1 rounded-lg text-xs font-medium text-white"
                        style={{ backgroundColor: language?.color + 'CC' }}
                      >
                        {language?.name}
                      </span>
                      {course.isPremium && (
                        <span className="flex items-center gap-1 px-2 py-1 bg-brand-secondary/90 rounded-lg text-xs font-medium text-white">
                          <Crown className="w-3 h-3" />
                          会员
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-0.5 bg-brand-primary/10 text-brand-primary rounded text-xs font-medium">
                        {course.level}
                      </span>
                      <div className="flex items-center gap-1 text-amber-500">
                        <Star className="w-3 h-3 fill-current" />
                        <span className="text-xs font-medium">4.8</span>
                      </div>
                    </div>

                    <h3 className="font-display text-lg font-bold text-brand-dark mb-2 group-hover:text-brand-primary transition-colors">
                      {course.title}
                    </h3>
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
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
