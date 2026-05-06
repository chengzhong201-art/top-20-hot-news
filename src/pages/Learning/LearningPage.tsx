import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Volume2, RotateCw, CheckCircle, XCircle, Mic, Headphones, BookOpen, PenTool } from 'lucide-react';
import { flashcards, exercises } from '@/data/staticData';

const learningTabs = [
  { id: 'vocabulary', label: '单词记忆', icon: BookOpen },
  { id: 'grammar', label: '语法练习', icon: PenTool },
  { id: 'speaking', label: '口语跟读', icon: Mic },
  { id: 'listening', label: '听力训练', icon: Headphones },
];

function FlashcardExercise() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [direction, setDirection] = useState(0);

  const currentCard = flashcards[currentIndex];

  const handleNext = () => {
    if (currentIndex < flashcards.length - 1) {
      setDirection(1);
      setIsFlipped(false);
      setTimeout(() => setCurrentIndex(prev => prev + 1), 150);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setDirection(-1);
      setIsFlipped(false);
      setTimeout(() => setCurrentIndex(prev => prev - 1), 150);
    }
  };

  return (
    <div className="max-w-lg mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <span className="text-sm text-gray-500">
          {currentIndex + 1} / {flashcards.length}
        </span>
        <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-brand-primary"
            initial={{ width: 0 }}
            animate={{ width: `${((currentIndex + 1) / flashcards.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <div className="perspective-1000 mb-8">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: direction * 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -direction * 50 }}
          transition={{ duration: 0.2 }}
          className="relative h-80 cursor-pointer"
          onClick={() => setIsFlipped(!isFlipped)}
        >
          <motion.div
            className="w-full h-full preserve-3d relative"
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          >
            {/* Front */}
            <div className="absolute inset-0 backface-hidden">
              <div className="w-full h-full bg-gradient-to-br from-brand-primary to-brand-accent rounded-2xl shadow-xl
                              flex flex-col items-center justify-center p-8 text-white">
                <h3 className="font-display text-4xl font-bold mb-4">{currentCard.word}</h3>
                <p className="text-white/80 text-lg">{currentCard.pronunciation}</p>
                <p className="text-white/60 text-sm mt-8">点击翻转查看释义</p>
              </div>
            </div>

            {/* Back */}
            <div className="absolute inset-0 backface-hidden rotate-y-180">
              <div className="w-full h-full bg-white rounded-2xl shadow-xl border-2 border-brand-primary/20
                              flex flex-col items-center justify-center p-8">
                <h3 className="font-display text-2xl font-bold text-brand-dark mb-2">{currentCard.meaning}</h3>
                <p className="text-gray-500 text-center mb-4">{currentCard.example}</p>
                <p className="text-gray-400 text-sm text-center">{currentCard.exampleTranslation}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="flex items-center justify-center gap-4">
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="px-6 py-3 bg-gray-100 text-gray-600 rounded-xl font-medium
                     disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-200 transition-colors"
        >
          上一个
        </button>
        <button
          onClick={() => setIsFlipped(!isFlipped)}
          className="p-3 bg-brand-primary/10 text-brand-primary rounded-xl hover:bg-brand-primary/20 transition-colors"
        >
          <RotateCw className="w-6 h-6" />
        </button>
        <button
          onClick={handleNext}
          disabled={currentIndex === flashcards.length - 1}
          className="px-6 py-3 bg-brand-primary text-white rounded-xl font-medium
                     disabled:opacity-40 disabled:cursor-not-allowed hover:bg-brand-primary/90 transition-colors"
        >
          下一个
        </button>
      </div>
    </div>
  );
}

function GrammarExercise() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  const currentExercise = exercises[currentIndex];

  const handleSelect = (answer: string) => {
    if (showResult) return;
    setSelectedAnswer(answer);
    setShowResult(true);
    if (answer === currentExercise.correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < exercises.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  if (!currentExercise) {
    return (
      <div className="text-center py-12">
        <CheckCircle className="w-16 h-16 text-brand-success mx-auto mb-4" />
        <h3 className="font-display text-2xl font-bold text-brand-dark mb-2">练习完成！</h3>
        <p className="text-gray-600">你的得分: {score} / {exercises.length}</p>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <span className="text-sm text-gray-500">
          {currentIndex + 1} / {exercises.length}
        </span>
        <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-brand-primary"
            animate={{ width: `${((currentIndex + 1) / exercises.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-6">
        <h3 className="font-display text-xl font-bold text-brand-dark mb-6">
          {currentExercise.question}
        </h3>

        {currentExercise.options && (
          <div className="space-y-3">
            {currentExercise.options.map((option, index) => {
              const isSelected = selectedAnswer === option;
              const isCorrect = option === currentExercise.correctAnswer;
              const showCorrect = showResult && isCorrect;
              const showWrong = showResult && isSelected && !isCorrect;

              return (
                <motion.button
                  key={index}
                  onClick={() => handleSelect(option)}
                  disabled={showResult}
                  whileHover={!showResult ? { scale: 1.02 } : {}}
                  whileTap={!showResult ? { scale: 0.98 } : {}}
                  className={`w-full p-4 rounded-xl text-left font-medium transition-all duration-200 ${
                    showCorrect
                      ? 'bg-brand-success/10 border-2 border-brand-success text-brand-success'
                      : showWrong
                      ? 'bg-brand-danger/10 border-2 border-brand-danger text-brand-danger'
                      : isSelected
                      ? 'bg-brand-primary/10 border-2 border-brand-primary text-brand-primary'
                      : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100 text-brand-dark'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {showCorrect && <CheckCircle className="w-5 h-5" />}
                    {showWrong && <XCircle className="w-5 h-5" />}
                    <span>{option}</span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        )}

        {currentExercise.type === 'fill_blank' && (
          <div className="mt-4">
            <input
              type="text"
              value={selectedAnswer || ''}
              onChange={(e) => setSelectedAnswer(e.target.value)}
              disabled={showResult}
              placeholder="输入你的答案..."
              className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-brand-primary focus:outline-none
                         disabled:bg-gray-50"
            />
            {!showResult && (
              <button
                onClick={() => selectedAnswer && handleSelect(selectedAnswer)}
                className="mt-4 w-full py-3 bg-brand-primary text-white rounded-xl font-medium hover:bg-brand-primary/90 transition-colors"
              >
                提交答案
              </button>
            )}
          </div>
        )}

        <AnimatePresence>
          {showResult && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-6 p-4 bg-brand-background rounded-xl"
            >
              <p className="text-sm text-gray-600">
                <span className="font-medium">解析：</span>
                {currentExercise.explanation}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {showResult && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center"
        >
          <button
            onClick={handleNext}
            className="px-8 py-3 bg-brand-primary text-white rounded-xl font-medium hover:bg-brand-primary/90 transition-colors"
          >
            {currentIndex < exercises.length - 1 ? '下一题' : '完成练习'}
          </button>
        </motion.div>
      )}
    </div>
  );
}

function SpeakingExercise() {
  const [isRecording, setIsRecording] = useState(false);
  const [score, setScore] = useState<number | null>(null);

  const handleToggleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      setScore(Math.floor(Math.random() * 30) + 70);
    } else {
      setIsRecording(true);
      setScore(null);
    }
  };

  return (
    <div className="max-w-lg mx-auto">
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-6">
        <h3 className="font-display text-xl font-bold text-brand-dark mb-4">
          跟读练习
        </h3>
        <p className="text-gray-600 mb-6">请朗读以下句子，系统将为你的发音评分</p>

        <div className="bg-brand-background rounded-xl p-6 mb-6">
          <p className="font-display text-2xl text-brand-dark mb-2">
            "Hello, how are you today?"
          </p>
          <p className="text-gray-500">"你好，你今天怎么样？"</p>
        </div>

        <button
          onClick={() => {}}
          className="flex items-center gap-2 text-brand-primary hover:text-brand-primary/80 mb-6"
        >
          <Volume2 className="w-5 h-5" />
          <span className="text-sm">播放标准发音</span>
        </button>

        {/* Waveform visualization */}
        <div className="h-24 bg-brand-dark rounded-xl mb-6 flex items-center justify-center overflow-hidden">
          {isRecording ? (
            <div className="flex items-center gap-1">
              {Array.from({ length: 40 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-1.5 bg-brand-secondary rounded-full"
                  animate={{
                    height: [10, Math.random() * 60 + 10, 10],
                  }}
                  transition={{
                    duration: 0.5,
                    repeat: Infinity,
                    delay: i * 0.05,
                  }}
                />
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-1">
              {Array.from({ length: 40 }).map((_, i) => (
                <div
                  key={i}
                  className="w-1.5 bg-white/20 rounded-full"
                  style={{ height: '10px' }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Recording button */}
        <div className="flex justify-center">
          <button
            onClick={handleToggleRecording}
            className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
              isRecording
                ? 'bg-brand-danger animate-pulse'
                : 'bg-brand-primary hover:bg-brand-primary/90'
            }`}
          >
            <Mic className="w-7 h-7 text-white" />
          </button>
        </div>
        <p className="text-center text-sm text-gray-500 mt-3">
          {isRecording ? '正在录音... 点击停止' : '点击开始录音'}
        </p>
      </div>

      {score !== null && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center"
        >
          <h4 className="font-display text-lg font-bold text-brand-dark mb-2">发音评分</h4>
          <div className="text-4xl font-bold text-brand-primary mb-2">{score}分</div>
          <p className="text-gray-500 text-sm">
            {score >= 90 ? '发音非常标准！' : score >= 70 ? '发音不错，继续练习！' : '还需要多加练习'}
          </p>
        </motion.div>
      )}
    </div>
  );
}

function ListeningExercise() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);

  const handleCheck = () => {
    setShowResult(true);
  };

  return (
    <div className="max-w-lg mx-auto">
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-6">
        <h3 className="font-display text-xl font-bold text-brand-dark mb-4">
          听力训练
        </h3>
        <p className="text-gray-600 mb-6">听录音，写出你听到的内容</p>

        {/* Audio player */}
        <div className="bg-brand-background rounded-xl p-6 mb-6">
          <div className="flex items-center justify-center">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-14 h-14 bg-brand-primary rounded-full flex items-center justify-center
                         hover:bg-brand-primary/90 transition-colors"
            >
              {isPlaying ? (
                <div className="flex items-center gap-0.5">
                  <div className="w-1 h-4 bg-white rounded" />
                  <div className="w-1 h-4 bg-white rounded" />
                </div>
              ) : (
                <Headphones className="w-6 h-6 text-white ml-1" />
              )}
            </button>
          </div>
          <div className="mt-4 h-2 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-brand-primary"
              animate={isPlaying ? { width: ['0%', '100%'] } : { width: '0%' }}
              transition={isPlaying ? { duration: 5, ease: 'linear' } : { duration: 0.3 }}
            />
          </div>
        </div>

        {/* Input */}
        <div className="space-y-4">
          <textarea
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="输入你听到的内容..."
            rows={3}
            className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-brand-primary focus:outline-none resize-none"
          />
          <button
            onClick={handleCheck}
            disabled={!userAnswer.trim()}
            className="w-full py-3 bg-brand-primary text-white rounded-xl font-medium
                       disabled:opacity-40 disabled:cursor-not-allowed hover:bg-brand-primary/90 transition-colors"
          >
            提交答案
          </button>
        </div>

        {showResult && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-6 p-4 bg-brand-success/10 border border-brand-success/20 rounded-xl"
          >
            <p className="text-brand-success font-medium mb-2">参考答案：</p>
            <p className="text-brand-dark">"Hello, how are you today?"</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default function LearningPage() {
  const { type } = useParams<{ type: string }>();
  const [activeTab, setActiveTab] = useState(type || 'vocabulary');

  const renderExercise = () => {
    switch (activeTab) {
      case 'vocabulary':
        return <FlashcardExercise />;
      case 'grammar':
        return <GrammarExercise />;
      case 'speaking':
        return <SpeakingExercise />;
      case 'listening':
        return <ListeningExercise />;
      default:
        return <FlashcardExercise />;
    }
  };

  return (
    <div className="min-h-screen bg-brand-background">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="section-padding py-4">
          <div className="max-w-4xl mx-auto">
            <Link
              to="/courses/en"
              className="inline-flex items-center gap-2 text-gray-500 hover:text-brand-dark mb-4 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>返回课程</span>
            </Link>

            <h1 className="font-display text-2xl font-bold text-brand-dark mb-4">互动学习</h1>

            {/* Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {learningTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;

                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm whitespace-nowrap
                               transition-all duration-200 ${
                      isActive
                        ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/20'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Exercise Content */}
      <div className="section-padding py-8">
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderExercise()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
