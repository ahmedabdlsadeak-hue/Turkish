import React, { useState } from 'react';
import { VOCABULARY } from '../constants';

interface VocabularyViewProps {
  onComplete: () => void;
}

const VocabularyView: React.FC<VocabularyViewProps> = ({ onComplete }) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [flippedCards, setFlippedCards] = useState<Set<string>>(new Set());
  const [learnedWords, setLearnedWords] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState('');

  const handleFlip = (wordKey: string) => {
    setFlippedCards((prev) => {
      const next = new Set(prev);
      if (next.has(wordKey)) {
        next.delete(wordKey);
      } else {
        next.add(wordKey);
      }
      return next;
    });
  };

  const handleMarkLearned = (wordKey: string) => {
    setLearnedWords((prev) => {
      const next = new Set(prev);
      next.add(wordKey);
      return next;
    });
    onComplete();
  };

  const currentCategory = VOCABULARY.find((c) => c.id === selectedCategory);

  const filteredCategories = VOCABULARY.filter((cat) => {
    if (!searchQuery) return true;
    return (
      cat.title.includes(searchQuery) ||
      cat.words.some(
        (w) => w.tr.toLowerCase().includes(searchQuery.toLowerCase()) || w.ar.includes(searchQuery)
      )
    );
  });

  if (currentCategory) {
    return (
      <div className="animate-fadeIn space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSelectedCategory(null)}
            className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-200 transition"
          >
            <i className="fa-solid fa-arrow-right"></i>
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <i className={`fa-solid ${currentCategory.icon} text-emerald-600`}></i>
              {currentCategory.title}
            </h1>
            <p className="text-gray-500 text-sm">
              اضغط على البطاقة لرؤية النطق — {currentCategory.words.length} كلمة
            </p>
          </div>
        </div>

        {/* Words grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {currentCategory.words.map((word, idx) => {
            const wordKey = `${currentCategory.id}-${idx}`;
            const isFlipped = flippedCards.has(wordKey);
            const isLearned = learnedWords.has(wordKey);

            return (
              <div
                key={wordKey}
                onClick={() => handleFlip(wordKey)}
                className={`cursor-pointer rounded-2xl p-5 border-2 transition-all duration-300 hover:shadow-md active:scale-95 ${
                  isLearned
                    ? 'bg-green-50 border-green-200'
                    : isFlipped
                    ? 'bg-indigo-50 border-indigo-200'
                    : 'bg-white border-gray-200 hover:border-indigo-300'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="text-xl font-bold text-gray-800" dir="ltr">
                    {word.tr}
                  </div>
                  {isLearned && (
                    <i className="fa-solid fa-check-circle text-green-500"></i>
                  )}
                </div>
                <div className="text-lg text-gray-600 mb-2">{word.ar}</div>

                {isFlipped && (
                  <div className="animate-fadeIn space-y-2 pt-2 border-t border-gray-100">
                    <div className="flex items-center gap-2 text-sm text-indigo-600">
                      <i className="fa-solid fa-volume-high text-xs"></i>
                      <span dir="ltr">{word.pron}</span>
                    </div>
                    {!isLearned && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMarkLearned(wordKey);
                        }}
                        className="w-full bg-green-500 text-white py-2 rounded-xl text-sm font-medium hover:bg-green-600 transition"
                      >
                        <i className="fa-solid fa-check ml-1"></i>
                        تعلمتها
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fadeIn space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <i className="fa-solid fa-book-open text-emerald-600"></i>
            المفردات التركية
          </h1>
          <p className="text-gray-500 mt-1">
            {VOCABULARY.length} قسم — {VOCABULARY.reduce((sum, c) => sum + c.words.length, 0)} كلمة
          </p>
        </div>
        <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-2 border border-gray-200 w-full sm:w-72">
          <i className="fa-solid fa-search text-gray-400 text-sm"></i>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث عن كلمة..."
            className="bg-transparent outline-none text-sm text-gray-700 w-full"
          />
        </div>
      </div>

      {/* Categories grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCategories.map((category) => {
          const learnedCount = category.words.filter((_, idx) =>
            learnedWords.has(`${category.id}-${idx}`)
          ).length;

          return (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className="bg-white rounded-2xl p-6 border border-gray-200 text-right hover:shadow-lg hover:border-emerald-300 transition-all duration-300 active:scale-95 group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 text-xl group-hover:scale-110 transition-transform">
                  <i className={`fa-solid ${category.icon}`}></i>
                </div>
                <div className="text-xs text-gray-400">
                  {learnedCount} / {category.words.length}
                </div>
              </div>
              <h3 className="font-bold text-gray-800 mb-1">{category.title}</h3>
              <p className="text-xs text-gray-400">{category.words.length} كلمة</p>
              {/* mini progress */}
              <div className="mt-3 h-1 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-400 rounded-full transition-all"
                  style={{
                    width: `${category.words.length > 0 ? (learnedCount / category.words.length) * 100 : 0}%`,
                  }}
                ></div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default VocabularyView;
