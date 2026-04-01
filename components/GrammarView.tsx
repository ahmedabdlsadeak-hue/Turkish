import React, { useState } from 'react';
import { GRAMMAR_LESSONS } from '../constants';

const GRAMMAR_CONTENT: Record<string, { explanation: string; examples: { tr: string; ar: string }[] }> = {
  pronouns: {
    explanation: 'الضمائر الشخصية في اللغة التركية هي أساس بناء الجمل. كل ضمير له لاحقة فعلية خاصة به.',
    examples: [
      { tr: 'Ben - benim', ar: 'أنا - لي' },
      { tr: 'Sen - senin', ar: 'أنت - لك' },
      { tr: 'O - onun', ar: 'هو/هي - له/لها' },
      { tr: 'Biz - bizim', ar: 'نحن - لنا' },
      { tr: 'Siz - sizin', ar: 'أنتم - لكم' },
      { tr: 'Onlar - onların', ar: 'هم - لهم' },
    ],
  },
  present_tense: {
    explanation: 'الزمن الحاضر المستمر في التركية يُشكّل بإضافة -yor إلى جذر الفعل، ثم لاحقة الضمير.',
    examples: [
      { tr: 'Geliyorum', ar: 'أنا آتٍ / أنا قادم' },
      { tr: 'Yapıyorsun', ar: 'أنت تفعل' },
      { tr: 'Gidiyoruz', ar: 'نحن نذهب' },
      { tr: 'Bakıyorlar', ar: 'هم ينظرون' },
    ],
  },
  suffixes: {
    explanation: 'لواحق الملكية تُضاف إلى نهاية الاسم للدلالة على الملكية. تتغير حسب التوافق الصوتي.',
    examples: [
      { tr: 'Evim', ar: 'بيتي' },
      { tr: 'Evin', ar: 'بيتك' },
      { tr: 'Evi', ar: 'بيته/بيتها' },
      { tr: 'Evimiz', ar: 'بيتنا' },
      { tr: 'Eviniz', ar: 'بيتكم' },
      { tr: 'Evleri', ar: 'بيتهم' },
    ],
  },
  cases: {
    explanation: 'في التركية، يتغير شكل الاسم بحسب موقعه في الجملة (حالات الاسم) عبر إضافة لواحق مختلفة.',
    examples: [
      { tr: 'Ev (yalın)', ar: 'بيت (حالة أساسية)' },
      { tr: 'Evi (belirtme)', ar: 'البيتَ (حالة المفعول به)' },
      { tr: 'Eve (yönelme)', ar: 'إلى البيت (حالة الاتجاه)' },
      { tr: 'Evde (bulunma)', ar: 'في البيت (حالة الظرف)' },
      { tr: 'Evden (ayrılma)', ar: 'من البيت (حالة الابتعاد)' },
    ],
  },
  past_tense: {
    explanation: 'الزمن الماضي الشهودي (di\'li geçmiş zaman) يُستخدم للأحداث التي شهدها المتحدث. يُشكّل بإضافة -di/-dı/-du/-dü.',
    examples: [
      { tr: 'Geldim', ar: 'جئتُ / أتيتُ' },
      { tr: 'Gördün', ar: 'رأيتَ' },
      { tr: 'Yaptı', ar: 'فعل/فعلت' },
      { tr: 'Gittik', ar: 'ذهبنا' },
    ],
  },
};

const GrammarView: React.FC = () => {
  const [selectedLesson, setSelectedLesson] = useState<string | null>(null);

  return (
    <div className="animate-fadeIn">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          <i className="fas fa-spell-check text-orange-500 ml-2"></i>
          القواعد التركية
        </h1>
        <p className="text-gray-500">تعلم أساسيات القواعد بشكل مبسط ومنظم</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {GRAMMAR_LESSONS.map((lesson) => {
          const isSelected = selectedLesson === lesson.id;
          return (
            <button
              key={lesson.id}
              onClick={() => setSelectedLesson(isSelected ? null : lesson.id)}
              className={`text-right p-5 rounded-2xl border-2 transition-all duration-200
                ${isSelected
                  ? 'bg-orange-50 border-orange-300 shadow-md'
                  : 'bg-white border-gray-100 hover:border-orange-200 hover:shadow-sm'
                }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`text-xs font-bold px-3 py-1 rounded-full
                  ${lesson.level === 'A1' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                  {lesson.level}
                </span>
                <i className={`fas fa-book-open ${isSelected ? 'text-orange-500' : 'text-gray-400'}`}></i>
              </div>
              <h3 className="font-bold text-gray-800">{lesson.title}</h3>
            </button>
          );
        })}
      </div>

      {selectedLesson && GRAMMAR_CONTENT[selectedLesson] && (
        <div className="bg-white rounded-2xl p-6 shadow-md border border-orange-100 animate-slideUp">
          <h2 className="text-xl font-bold text-gray-800 mb-3">
            {GRAMMAR_LESSONS.find(l => l.id === selectedLesson)?.title}
          </h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            {GRAMMAR_CONTENT[selectedLesson].explanation}
          </p>

          <div className="space-y-3">
            {GRAMMAR_CONTENT[selectedLesson].examples.map((example, index) => (
              <div key={index} className="flex items-center justify-between bg-gray-50 rounded-xl p-4">
                <span className="font-bold text-indigo-700">{example.tr}</span>
                <span className="text-gray-600">{example.ar}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default GrammarView;
