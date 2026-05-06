import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Globe, Settings, Bell, Shield, Crown, LogOut, Edit2, Check } from 'lucide-react';
import { useUserStore } from '@/stores/userStore';
import { languages } from '@/data/staticData';

export default function ProfilePage() {
  const { user, logout, updateProfile } = useUserStore();
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    username: user?.username || '',
    email: user?.email || '',
    nativeLanguage: user?.nativeLanguage || 'zh',
  });

  const handleSave = () => {
    updateProfile(editForm);
    setIsEditing(false);
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">请先登录</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-background">
      {/* Header */}
      <div className="bg-gradient-to-br from-brand-primary to-brand-accent text-white py-12 section-padding">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-6"
          >
            <div className="relative">
              <img
                src={user.avatar}
                alt={user.username}
                className="w-24 h-24 rounded-2xl object-cover border-4 border-white/20"
              />
              <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-brand-secondary rounded-lg flex items-center justify-center
                               hover:bg-brand-secondary/90 transition-colors">
                <Edit2 className="w-4 h-4 text-white" />
              </button>
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold">{user.username}</h1>
              <p className="text-white/70 mt-1">{user.email}</p>
              <div className="flex items-center gap-3 mt-3">
                <span className="px-3 py-1 bg-white/10 rounded-lg text-sm">{user.totalXP} XP</span>
                <span className="px-3 py-1 bg-white/10 rounded-lg text-sm flex items-center gap-1">
                  <Crown className="w-3 h-3" />
                  普通会员
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="section-padding py-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Profile Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-2 space-y-6"
            >
              {/* Personal Info Card */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-display text-lg font-bold text-brand-dark flex items-center gap-2">
                    <User className="w-5 h-5 text-brand-primary" />
                    个人信息
                  </h3>
                  <button
                    onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-brand-primary/10 text-brand-primary rounded-lg
                               text-sm font-medium hover:bg-brand-primary/20 transition-colors"
                  >
                    {isEditing ? (
                      <>
                        <Check className="w-4 h-4" />
                        保存
                      </>
                    ) : (
                      <>
                        <Edit2 className="w-4 h-4" />
                        编辑
                      </>
                    )}
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-500 mb-1">用户名</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editForm.username}
                        onChange={(e) => setEditForm(prev => ({ ...prev, username: e.target.value }))}
                        className="w-full px-4 py-2.5 bg-gray-50 rounded-xl border-0 focus:ring-2 focus:ring-brand-primary/20 focus:outline-none"
                      />
                    ) : (
                      <p className="text-brand-dark font-medium">{user.username}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm text-gray-500 mb-1">邮箱</label>
                    {isEditing ? (
                      <input
                        type="email"
                        value={editForm.email}
                        onChange={(e) => setEditForm(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full px-4 py-2.5 bg-gray-50 rounded-xl border-0 focus:ring-2 focus:ring-brand-primary/20 focus:outline-none"
                      />
                    ) : (
                      <p className="text-brand-dark font-medium">{user.email}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm text-gray-500 mb-1">母语</label>
                    {isEditing ? (
                      <select
                        value={editForm.nativeLanguage}
                        onChange={(e) => setEditForm(prev => ({ ...prev, nativeLanguage: e.target.value }))}
                        className="w-full px-4 py-2.5 bg-gray-50 rounded-xl border-0 focus:ring-2 focus:ring-brand-primary/20 focus:outline-none"
                      >
                        <option value="zh">中文</option>
                        <option value="en">英语</option>
                        <option value="ja">日语</option>
                        <option value="ko">韩语</option>
                      </select>
                    ) : (
                      <p className="text-brand-dark font-medium">
                        {editForm.nativeLanguage === 'zh' ? '中文' :
                         editForm.nativeLanguage === 'en' ? '英语' :
                         editForm.nativeLanguage === 'ja' ? '日语' :
                         editForm.nativeLanguage === 'ko' ? '韩语' : '中文'}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Learning Languages */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-display text-lg font-bold text-brand-dark flex items-center gap-2 mb-6">
                  <Globe className="w-5 h-5 text-brand-primary" />
                  正在学习的语言
                </h3>
                <div className="flex flex-wrap gap-3">
                  {user.learningLanguages.length > 0 ? (
                    user.learningLanguages.map((langId) => {
                      const language = languages.find(l => l.id === langId);
                      return (
                        <div
                          key={langId}
                          className="flex items-center gap-2 px-4 py-2 bg-brand-background rounded-xl"
                        >
                          <span className="text-2xl">{language?.flag}</span>
                          <span className="font-medium text-brand-dark">{language?.name}</span>
                        </div>
                      );
                    })
                  ) : (
                    <p className="text-gray-500 text-sm">还没有开始学习任何语言</p>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Settings Sidebar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              {/* Quick Stats */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-display text-lg font-bold text-brand-dark mb-4">学习统计</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 text-sm">注册时间</span>
                    <span className="text-brand-dark font-medium text-sm">
                      {user.createdAt.toLocaleDateString('zh-CN')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 text-sm">连续学习</span>
                    <span className="text-brand-dark font-medium text-sm">{user.streakDays} 天</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 text-sm">总经验值</span>
                    <span className="text-brand-dark font-medium text-sm">{user.totalXP} XP</span>
                  </div>
                </div>
              </div>

              {/* Settings */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-display text-lg font-bold text-brand-dark flex items-center gap-2 mb-4">
                  <Settings className="w-5 h-5 text-brand-primary" />
                  设置
                </h3>
                <div className="space-y-3">
                  <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors text-left">
                    <Bell className="w-5 h-5 text-gray-400" />
                    <span className="text-brand-dark">通知设置</span>
                  </button>
                  <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors text-left">
                    <Shield className="w-5 h-5 text-gray-400" />
                    <span className="text-brand-dark">隐私设置</span>
                  </button>
                  <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors text-left">
                    <Mail className="w-5 h-5 text-gray-400" />
                    <span className="text-brand-dark">邮件订阅</span>
                  </button>
                </div>
              </div>

              {/* Membership */}
              <div className="bg-gradient-to-br from-brand-secondary to-orange-400 rounded-2xl p-6 text-white">
                <div className="flex items-center gap-2 mb-3">
                  <Crown className="w-5 h-5" />
                  <h3 className="font-display font-bold">升级会员</h3>
                </div>
                <p className="text-white/80 text-sm mb-4">
                  解锁所有高级课程，获得专属学习报告
                </p>
                <button className="w-full py-2.5 bg-white text-brand-secondary rounded-xl font-medium
                                   hover:bg-white/90 transition-colors">
                  立即升级
                </button>
              </div>

              {/* Logout */}
              <button
                onClick={logout}
                className="w-full flex items-center justify-center gap-2 p-4 bg-white rounded-2xl shadow-sm
                           border border-gray-100 text-brand-danger hover:bg-brand-danger/5 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span className="font-medium">退出登录</span>
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
