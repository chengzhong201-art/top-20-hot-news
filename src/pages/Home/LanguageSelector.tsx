import { motion } from 'framer-motion';
import { ArrowRight, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { languages } from '@/data/staticData';

export default function LanguageSelector() {
  return (
    <section className="py-20 section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-dark mb-4">
            选择你想学习的语言
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            从英语到日语，从韩语到法语，探索世界各地的语言文化
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {languages.map((language, index) => (
            <motion.div
              key={language.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                to={`/courses/${language.id}`}
                className="group block bg-white rounded-2xl p-6 shadow-sm border border-gray-100
                           transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl"
                    style={{ backgroundColor: language.color + '15' }}
                  >
                    {language.flag}
                  </div>
                  <div className="flex items-center gap-1 text-gray-400 text-sm">
                    <Users className="w-4 h-4" />
                    <span>{(language.totalLearners / 10000).toFixed(0)}万</span>
                  </div>
                </div>

                <h3 className="font-display text-xl font-bold text-brand-dark mb-2 group-hover:text-brand-primary transition-colors">
                  {language.name}
                </h3>
                <p className="text-gray-500 text-sm mb-4 leading-relaxed">
                  {language.description}
                </p>

                <div className="flex items-center gap-2 text-brand-primary font-medium text-sm">
                  <span>开始学习</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
