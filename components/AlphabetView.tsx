import React, { useState } from 'react';
import { TURKISH_ALPHABET } from '../constants';

interface AlphabetViewProps {
  onComplete: () => void;
}

const AlphabetView: React.FC<AlphabetViewProps> = ({ onComplete }) => {
  const [selectedLetter, setSelectedLetter] = useState<number | null>(null);
  const [learnedLetters, setLearnedLetters] = useState<Set<string>>(new Set());
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizAnswer, setQuizAnswer] = useState('');
  const [quizResult, setQuizResult] = useState<'correct' | 'wrong' | null>(null);
  const [quizScore, setQuizScore] = useState(0);

  const handleLearnLetter = (char: string) => {
    setLearnedLetters((prev) => {
      const next = new Set(prev);
      next.add(char);
      if (next.size === TURKISH_ALPHABET.length) {
        onComplete();
      }
      return next;
    });
  };

  const startQuiz = () => {
    setShowQuiz(true);
    setQuizIndex(0);
    setQuizScore(0);
    setQuizAnswer('');
    setQuizResult(null);
  };

  const checkQuizAnswer = () => {
    const correct = TURKISH_ALPHABET[quizIndex].pronunciation;
    if (quizAnswer.trim() === correct.trim()) {
      setQuizResult('correct');
      setQuizScore((s) => s + 1);
    } else {
      setQuizResult('wrong');
    }
  };

  const nextQuizQuestion = () => {
    if (quizIndex < TURKISH_ALPHABET.length - 1) {
      setQuizIndex((i) => i + 1);
      setQuizAnswer('');
      setQuizResult(null);
    } else {
      setShowQuiz(false);
    }
  };

  if (showQuiz) {
    const letter = TURKISH_ALPHABET[quizIndex];
    return (
      <div className="animate-fadeIn max-w-lg mx-auto">
        <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">اختبار الحروف</h2>
            <span className="text-sm text-gray-500">
              {quizIndex + 1} / {TURKISH_ALPHABET.length}
            </span>
          </div>
          <div className="text-center mb-6">
            <div className="text-7xl font-bold text-indigo-600 mb-4">{letter.char}</div>
            <p className="text-gray-500">ما هو نطق هذا الحرف؟</p>
          </div>
          <input
            type="text"
            value={quizAnswer}
            onChange={(e) => setQuizAnswer(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !quizResult && checkQuizAnswer()}
            placeholder="اكتب النطق هنا..."
            className="w-full border border-gray-200 rounded-xl px-4 py-3 mb-4 text-center outline-none focus:border-indigo-400"
            disabled={quizResult !== null}
          />
          {quizResult && (
            <div
              className={`p-3 rounded-xl text-center mb-4 ${
                quizResult === 'correct'
                  ? 'bg-green-50 text-green-700 border border-green-200'
                  : 'bg-red-50 text-red-700 border border-red-200'
              }`}
            >
              {quizResult === 'correct' ? (
                <span>
                  <i className="fa-solid fa-check-circle ml-1"></i> صحيح!
                </span>
              ) : (
                <span>
                  <i className="fa-solid fa-times-circle ml-1"></i> الإجابة الصحيحة: {letter.pronunciation}
                </span>
              )}
            </div>
          )}
          <div className="flex gap-3">
            {!quizResult ? (
              <button
                onClick={checkQuizAnswer}
                className="flex-1 bg-indigo-600 text-white py-3 rounded-xl font-medium hover:bg-indigo-700 transition"
              >
                تحقق
              </button>
            ) : (
              <button
                onClick={nextQuizQuestion}
                className="flex-1 bg-indigo-600 text-white py-3 rounded-xl font-medium hover:bg-indigo-700 transition"
              >
                {quizIndex < TURKISH_ALPHABET.length - 1 ? 'التالي' : 'إنهاء'}
              </button>
            )}
            <button
              onClick={() => setShowQuiz(false)}
              className="px-6 bg-gray-100 text-gray-600 py-3 rounded-xl font-medium hover:bg-gray-200 transition"
            >
              خروج
            </button>
          </div>
          {/* Score */}
          <div className="mt-4 text-center text-sm text-gray-500">
            النتيجة: <span className="font-bold text-indigo-600">{quizScore}</span> / {quizIndex + (quizResult ? 1 : 0)}
          </div>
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
            <i className="fa-solid fa-font text-blue-600"></i>
            الأبجدية التركية
          </h1>
          <p className="text-gray-500 mt-1">
            تتكون من 29 حرفاً — تعلم كل حرف ونطقه مع أمثلة
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-sm text-gray-500 bg-gray-50 px-3 py-1.5 rounded-full">
            <i className="fa-solid fa-check-circle text-green-500 ml-1"></i>
            {learnedLetters.size} / {TURKISH_ALPHABET.length}
          </div>
          <button
            onClick={startQuiz}
            className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-indigo-700 transition flex items-center gap-2"
          >
            <i className="fa-solid fa-question-circle"></i>
            اختبر نفسك
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-l from-blue-500 to-indigo-500 rounded-full transition-all duration-500"
          style={{ width: `${(learnedLetters.size / TURKISH_ALPHABET.length) * 100}%` }}
        ></div>
      </div>

      {/* Letters grid */}
      <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-10 gap-3">
        {TURKISH_ALPHABET.map((letter, idx) => (
          <button
            key={letter.char}
            onClick={() => {
              setSelectedLetter(idx);
              handleLearnLetter(letter.char);
            }}
            className={`relative aspect-square rounded-2xl flex flex-col items-center justify-center text-2xl font-bold transition-all duration-200 active:scale-95 ${
              selectedLetter === idx
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 scale-105'
                : learnedLetters.has(letter.char)
                ? 'bg-green-50 text-green-700 border-2 border-green-200 hover:border-green-400'
                : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-indigo-300 hover:bg-indigo-50'
            }`}
          >
            {letter.char}
            {learnedLetters.has(letter.char) && selectedLetter !== idx && (
              <i className="fa-solid fa-check text-xs absolute top-1 left-1 text-green-500"></i>
            )}
          </button>
        ))}
      </div>

      {/* Selected letter detail */}
      {selectedLetter !== null && (
        <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm animate-slideUp">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-28 h-28 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-white text-5xl font-bold shadow-lg">
              {TURKISH_ALPHABET[selectedLetter].char}
            </div>
            <div className="flex-1 text-center md:text-right">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="text-xs text-gray-400 mb-1">النطق بالعربية</div>
                  <div className="text-lg font-bold text-gray-800">
                    {TURKISH_ALPHABET[selectedLetter].pronunciation}
                  </div>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="text-xs text-gray-400 mb-1">مثال</div>
                  <div className="text-lg font-bold text-indigo-600" dir="ltr">
                    {TURKISH_ALPHABET[selectedLetter].example}
                  </div>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="text-xs text-gray-400 mb-1">الترجمة</div>
                  <div className="text-lg font-bold text-gray-800">
                    {TURKISH_ALPHABET[selectedLetter].exampleTranslation}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Navigation arrows */}
          <div className="flex justify-center gap-4 mt-6">
            <button
              onClick={() => setSelectedLetter(Math.max(0, selectedLetter - 1))}
              disabled={selectedLetter === 0}
              className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition disabled:opacity-30"
            >
              <i className="fa-solid fa-chevron-right"></i>
            </button>
            <button
              onClick={() => {
                const next = Math.min(TURKISH_ALPHABET.length - 1, selectedLetter + 1);
                setSelectedLetter(next);
                handleLearnLetter(TURKISH_ALPHABET[next].char);
              }}
              disabled={selectedLetter === TURKISH_ALPHABET.length - 1}
              className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center hover:bg-indigo-200 transition disabled:opacity-30"
            >
              <i className="fa-solid fa-chevron-left"></i>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AlphabetView;
