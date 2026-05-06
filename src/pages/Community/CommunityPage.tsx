import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Send, Filter, TrendingUp, Clock, Hash } from 'lucide-react';
import { useCommunityStore } from '@/stores/communityStore';
import { getLanguageById } from '@/data/staticData';
import { languages } from '@/data/staticData';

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

const filters = [
  { id: 'all', label: '全部', icon: Hash },
  { id: 'trending', label: '热门', icon: TrendingUp },
  { id: 'recent', label: '最新', icon: Clock },
];

export default function CommunityPage() {
  const { posts, currentFilter, addPost, likePost, addComment, setFilter } = useCommunityStore();
  const [newPostContent, setNewPostContent] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [showComments, setShowComments] = useState<Record<string, boolean>>({});

  const handleSubmitPost = () => {
    if (!newPostContent.trim()) return;
    addPost(newPostContent, selectedLanguage === 'all' ? 'en' : selectedLanguage);
    setNewPostContent('');
  };

  const handleAddComment = (postId: string) => {
    const content = commentInputs[postId];
    if (!content?.trim()) return;
    addComment(postId, content);
    setCommentInputs(prev => ({ ...prev, [postId]: '' }));
  };

  const filteredPosts = posts.filter(post => {
    if (selectedLanguage !== 'all' && post.languageId !== selectedLanguage) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-brand-background">
      {/* Header */}
      <div className="bg-brand-primary text-white py-8 section-padding">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-display text-3xl font-bold mb-2">学习社区</h1>
            <p className="text-white/70">与全球学习者交流，分享你的学习心得</p>
          </motion.div>
        </div>
      </div>

      <div className="section-padding py-8">
        <div className="max-w-4xl mx-auto">
          {/* New Post */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <img
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=50&h=50&fit=crop&crop=face"
                alt="Current user"
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex-1">
                <textarea
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  placeholder="分享你的学习进展..."
                  rows={3}
                  className="w-full p-3 bg-gray-50 rounded-xl border-0 resize-none focus:ring-2 focus:ring-brand-primary/20 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <select
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                  className="px-3 py-2 bg-gray-50 rounded-lg text-sm text-gray-600 border-0 focus:ring-2 focus:ring-brand-primary/20 focus:outline-none"
                >
                  <option value="all">选择语言</option>
                  {languages.map(lang => (
                    <option key={lang.id} value={lang.id}>{lang.name}</option>
                  ))}
                </select>
              </div>

              <button
                onClick={handleSubmitPost}
                disabled={!newPostContent.trim()}
                className="flex items-center gap-2 px-6 py-2.5 bg-brand-primary text-white rounded-xl font-medium
                           disabled:opacity-40 disabled:cursor-not-allowed hover:bg-brand-primary/90 transition-colors"
              >
                <Send className="w-4 h-4" />
                发布
              </button>
            </div>
          </motion.div>

          {/* Filters */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-500">筛选：</span>
            </div>
            <div className="flex gap-2">
              {filters.map((filter) => {
                const Icon = filter.icon;
                const isActive = currentFilter === filter.id;

                return (
                  <button
                    key={filter.id}
                    onClick={() => setFilter(filter.id)}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-brand-primary text-white'
                        : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Posts */}
          <div className="space-y-4">
            {filteredPosts.map((post, index) => {
              const language = getLanguageById(post.languageId);
              const showPostComments = showComments[post.id];

              return (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
                >
                  {/* Post Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <img
                      src={userAvatars[post.userId]}
                      alt={userNames[post.userId]}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-brand-dark">{userNames[post.userId]}</p>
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
                  </div>

                  {/* Post Content */}
                  <p className="text-gray-700 leading-relaxed mb-4">{post.content}</p>

                  {/* Post Actions */}
                  <div className="flex items-center gap-6 pt-4 border-t border-gray-100">
                    <button
                      onClick={() => likePost(post.id)}
                      className="flex items-center gap-2 text-gray-400 hover:text-brand-danger transition-colors"
                    >
                      <Heart className="w-4 h-4" />
                      <span className="text-sm">{post.likes}</span>
                    </button>
                    <button
                      onClick={() => setShowComments(prev => ({ ...prev, [post.id]: !prev[post.id] }))}
                      className="flex items-center gap-2 text-gray-400 hover:text-brand-primary transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span className="text-sm">{post.comments.length}</span>
                    </button>
                  </div>

                  {/* Comments */}
                  {showPostComments && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-4 pt-4 border-t border-gray-100"
                    >
                      <div className="space-y-3 mb-4">
                        {post.comments.map((comment) => (
                          <div key={comment.id} className="flex items-start gap-3">
                            <img
                              src={userAvatars[comment.userId]}
                              alt={userNames[comment.userId]}
                              className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                            />
                            <div className="bg-gray-50 rounded-xl px-4 py-2 flex-1">
                              <p className="text-xs font-medium text-brand-dark mb-1">
                                {userNames[comment.userId]}
                              </p>
                              <p className="text-sm text-gray-600">{comment.content}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center gap-3">
                        <input
                          type="text"
                          value={commentInputs[post.id] || ''}
                          onChange={(e) => setCommentInputs(prev => ({ ...prev, [post.id]: e.target.value }))}
                          placeholder="写下你的评论..."
                          className="flex-1 px-4 py-2 bg-gray-50 rounded-xl text-sm border-0 focus:ring-2 focus:ring-brand-primary/20 focus:outline-none"
                          onKeyPress={(e) => e.key === 'Enter' && handleAddComment(post.id)}
                        />
                        <button
                          onClick={() => handleAddComment(post.id)}
                          className="p-2 bg-brand-primary text-white rounded-xl hover:bg-brand-primary/90 transition-colors"
                        >
                          <Send className="w-4 h-4" />
                        </button>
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
