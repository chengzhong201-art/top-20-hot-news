import { motion } from 'framer-motion';
import { Heart, MessageCircle, Trophy, BookOpen } from 'lucide-react';
import { posts } from '@/data/staticData';
import { getLanguageById } from '@/data/staticData';
import { useCommunityStore } from '@/stores/communityStore';

const userAvatars: Record<string, string> = {
  u1: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=50&h=50&fit=crop&crop=face',
  u2: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop&crop=face',
  u3: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face',
  u4: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face',
};

const userNames: Record<string, string> = {
  u1: 'LanguageLearner',
  u2: 'SarahChen',
  u3: 'MikeWang',
  u4: 'EmmaLi',
};

export default function ActivityFeed() {
  const { likePost } = useCommunityStore();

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
            学习动态
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            看看其他学习者都在做什么，分享你的学习成果
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {posts.slice(0, 4).map((post, index) => {
            const language = getLanguageById(post.languageId);
            return (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
              >
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={userAvatars[post.userId]}
                    alt={userNames[post.userId]}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-sm text-brand-dark">
                      {userNames[post.userId]}
                    </p>
                    <div className="flex items-center gap-2">
                      <span
                        className="text-xs px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: language?.color + '15',
                          color: language?.color,
                        }}
                      >
                        {language?.name}
                      </span>
                      <span className="text-xs text-gray-400">
                        {post.createdAt.toLocaleDateString('zh-CN')}
                      </span>
                    </div>
                  </div>
                  <Trophy className="w-5 h-5 text-amber-500" />
                </div>

                <p className="text-gray-700 text-sm leading-relaxed mb-4">
                  {post.content}
                </p>

                <div className="flex items-center gap-6 text-gray-400">
                  <button
                    onClick={() => likePost(post.id)}
                    className="flex items-center gap-1.5 hover:text-brand-danger transition-colors"
                  >
                    <Heart className="w-4 h-4" />
                    <span className="text-xs">{post.likes}</span>
                  </button>
                  <div className="flex items-center gap-1.5">
                    <MessageCircle className="w-4 h-4" />
                    <span className="text-xs">{post.comments.length}</span>
                  </div>
                  <div className="flex items-center gap-1.5 ml-auto">
                    <BookOpen className="w-4 h-4" />
                    <span className="text-xs">学习打卡</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
