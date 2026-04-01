import React, { useState } from 'react';
import { VOCABULARY } from '../constants';

interface VocabularyViewProps {
  onComplete: () => void;
}

const VocabularyView: React.FC<VocabularyViewProps> = ({ onComplete }) => {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [learnedWords, setLearnedWords] = useState<Set<string>>(new Set());

  const totalWords = VOCABULARY.reduce((sum, cat) => sum + cat.words.length, 0);

  const handleWordClick = (word: string) => {
    setLearnedWords((prev) => {
      const next = new Set(prev);
      if (next.has(word)) {
        next.delete(word);
      } else {
        next.add(word);
        if (next.size === totalWords && prev.size < totalWords) {
          onComplete();
        }
      }
      return next;
    });
  };

  const toggleCategory = (id: string) => {
    setExpandedCategory(expandedCategory === id ? null : id);
  };

  return (
    <div className="animate-fadeIn">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          <i className="fas fa-book text-emerald-600 ml-2"></i>
          المفردات التركية
        </h1>
        <p className="text-gray-500">تعلم الكلمات والجمل الأساسية مصنفة حسب الموضوع</p>

        <div className="mt-4 flex items-center gap-3">
          <div className="flex-1 bg-gray-200 rounded-full h-3">
            <div
              className="bg-emerald-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${(learnedWords.size / totalWords) * 100}%` }}
            ></div>
          </div>
          <span className="text-sm font-bold text-emerald-600">{learnedWords.size}/{totalWords}</span>
        </div>
      </div>

      <div className="space-y-4">
        {VOCABULARY.map((category) => {
          const isExpanded = expandedCategory === category.id;
          const categoryLearnedCount = category.words.filter(w => learnedWords.has(w.tr)).length;

          return (
            <div key={category.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <button
                onClick={() => toggleCategory(category.id)}
                className="w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center">
                    <i className={`fas ${category.icon} text-emerald-600 text-lg`}></i>
                  </div>
                  <div className="text-right">
                    <h3 className="font-bold text-gray-800">{category.title}</h3>
                    <p className="text-xs text-gray-500">{categoryLearnedCount}/{category.words.length} كلمات</p>
                  </div>
                </div>
                <i className={`fas fa-chevron-down text-gray-400 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}></i>
              </button>

              {isExpanded && (
                <div className="border-t border-gray-100 p-4 animate-fadeIn">
                  <div className="space-y-2">
                    {category.words.map((word) => {
                      const isLearned = learnedWords.has(word.tr);
                      return (
                        <button
                          key={word.tr}
                          onClick={() => handleWordClick(word.tr)}
                          className={`w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200 border
                            ${isLearned
                              ? 'bg-emerald-50 border-emerald-200'
                              : 'bg-gray-50 border-transparent hover:border-emerald-200'
                            }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 transition-colors
                              ${isLearned ? 'bg-emerald-500 border-emerald-500' : 'border-gray-300'}`}>
                              {isLearned && <i className="fas fa-check text-white text-xs"></i>}
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-gray-800">{word.tr}</p>
                              <p className="text-xs text-gray-500">{word.pron}</p>
                            </div>
                          </div>
                          <span className="text-gray-600 text-sm">{word.ar}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default VocabularyView;
