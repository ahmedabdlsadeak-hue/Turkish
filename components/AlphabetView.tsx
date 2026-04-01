import React, { useState } from 'react';
import { TURKISH_ALPHABET } from '../constants';

interface AlphabetViewProps {
  onComplete: () => void;
}

const AlphabetView: React.FC<AlphabetViewProps> = ({ onComplete }) => {
  const [selectedLetter, setSelectedLetter] = useState<number | null>(null);
  const [learnedLetters, setLearnedLetters] = useState<Set<string>>(new Set());

  const handleLetterClick = (index: number) => {
    setSelectedLetter(selectedLetter === index ? null : index);
    const letter = TURKISH_ALPHABET[index];
    setLearnedLetters((prev) => {
      const next = new Set(prev);
      next.add(letter.char);
      if (next.size === TURKISH_ALPHABET.length && prev.size < TURKISH_ALPHABET.length) {
        onComplete();
      }
      return next;
    });
  };

  const progressPercent = (learnedLetters.size / TURKISH_ALPHABET.length) * 100;

  return (
    <div className="animate-fadeIn">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          <i className="fas fa-font text-indigo-600 ml-2"></i>
          الأبجدية التركية
        </h1>
        <p className="text-gray-500">تعلم الـ 29 حرفاً في الأبجدية التركية مع النطق والأمثلة</p>

        <div className="mt-4 flex items-center gap-3">
          <div className="flex-1 bg-gray-200 rounded-full h-3">
            <div
              className="bg-indigo-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
          <span className="text-sm font-bold text-indigo-600">{learnedLetters.size}/{TURKISH_ALPHABET.length}</span>
        </div>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
        {TURKISH_ALPHABET.map((letter, index) => {
          const isSelected = selectedLetter === index;
          const isLearned = learnedLetters.has(letter.char);
          return (
            <button
              key={letter.char}
              onClick={() => handleLetterClick(index)}
              className={`relative rounded-xl p-4 text-center transition-all duration-200 border-2
                ${isSelected
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg scale-105'
                  : isLearned
                    ? 'bg-indigo-50 border-indigo-200 hover:border-indigo-400'
                    : 'bg-white border-gray-200 hover:border-indigo-300 hover:shadow-md'
                }`}
            >
              {isLearned && !isSelected && (
                <div className="absolute top-1 left-1">
                  <i className="fas fa-check-circle text-green-500 text-xs"></i>
                </div>
              )}
              <div className={`text-2xl font-bold mb-1 ${isSelected ? 'text-white' : 'text-gray-800'}`}>
                {letter.char}
              </div>
              <div className={`text-xs ${isSelected ? 'text-indigo-100' : 'text-gray-500'}`}>
                {letter.pronunciation}
              </div>
            </button>
          );
        })}
      </div>

      {selectedLetter !== null && (
        <div className="mt-6 bg-white rounded-2xl p-6 shadow-md border border-indigo-100 animate-slideUp">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-indigo-600 rounded-xl flex items-center justify-center">
              <span className="text-3xl font-bold text-white">{TURKISH_ALPHABET[selectedLetter].char}</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">
                حرف {TURKISH_ALPHABET[selectedLetter].char}
              </h3>
              <p className="text-indigo-600">{TURKISH_ALPHABET[selectedLetter].pronunciation}</p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-sm text-gray-500 mb-1">مثال:</p>
            <p className="text-lg font-bold text-gray-800">{TURKISH_ALPHABET[selectedLetter].example}</p>
            <p className="text-gray-600">{TURKISH_ALPHABET[selectedLetter].exampleTranslation}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AlphabetView;
