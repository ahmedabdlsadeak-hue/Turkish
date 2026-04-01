import React, { useState } from 'react';
import { GRAMMAR_LESSONS } from '../constants';

const grammarContent: Record<string, { explanation: string; examples: { tr: string; ar: string }[]; table?: { headers: string[]; rows: string[][] } }> = {
  pronouns: {
    explanation: 'الضمائر الشخصية في اللغة التركية هي أساس بناء الجمل. كل ضمير له لاحقة فعلية خاصة به.',
    table: {
      headers: ['الضمير بالتركية', 'النطق', 'المعنى'],
      rows: [
        ['Ben', 'بين', 'أنا'],
        ['Sen', 'سين', 'أنتَ / أنتِ'],
        ['O', 'أو', 'هو / هي'],
        ['Biz', 'بيز', 'نحن'],
        ['Siz', 'سيز', 'أنتم / حضرتك'],
        ['Onlar', 'أون-لار', 'هم / هن'],
      ],
    },
    examples: [
      { tr: 'Ben öğrenciyim', ar: 'أنا طالب' },
      { tr: 'Sen güzelsin', ar: 'أنتِ جميلة' },
      { tr: 'O doktor', ar: 'هو/هي طبيب' },
      { tr: 'Biz Türkçe öğreniyoruz', ar: 'نحن نتعلم التركية' },
    ],
  },
  present_tense: {
    explanation:
      'الزمن الحاضر المستمر في التركية يتكون من جذر الفعل + -(I)yor + لاحقة الضمير. يُستخدم للتعبير عن فعل يحدث الآن.',
    table: {
      headers: ['الضمير', 'الفعل: gelmek (يأتي)', 'الفعل: yazmak (يكتب)'],
      rows: [
        ['Ben', 'geliyorum', 'yazıyorum'],
        ['Sen', 'geliyorsun', 'yazıyorsun'],
        ['O', 'geliyor', 'yazıyor'],
        ['Biz', 'geliyoruz', 'yazıyoruz'],
        ['Siz', 'geliyorsunuz', 'yazıyorsunuz'],
        ['Onlar', 'geliyorlar', 'yazıyorlar'],
      ],
    },
    examples: [
      { tr: 'Ben kitap okuyorum', ar: 'أنا أقرأ كتاباً' },
      { tr: 'O şimdi uyuyor', ar: 'هو/هي ينام الآن' },
      { tr: 'Biz kahve içiyoruz', ar: 'نحن نشرب قهوة' },
    ],
  },
  suffixes: {
    explanation:
      'لواحق الملكية تُضاف إلى نهاية الاسم للدلالة على الملكية (كتابي، كتابك...). تتغير اللاحقة حسب التوافق الصوتي.',
    table: {
      headers: ['الضمير', 'اللاحقة', 'مثال مع ev (بيت)'],
      rows: [
        ['Ben', '-(I)m', 'evim (بيتي)'],
        ['Sen', '-(I)n', 'evin (بيتك)'],
        ['O', '-(s)I', 'evi (بيته)'],
        ['Biz', '-(I)mIz', 'evimiz (بيتنا)'],
        ['Siz', '-(I)nIz', 'eviniz (بيتكم)'],
        ['Onlar', '-lArI', 'evleri (بيتهم)'],
      ],
    },
    examples: [
      { tr: 'Benim adım Ahmed', ar: 'اسمي أحمد' },
      { tr: 'Senin araban güzel', ar: 'سيارتك جميلة' },
      { tr: 'Onun evi büyük', ar: 'بيته كبير' },
    ],
  },
  cases: {
    explanation:
      'حالات الاسم في التركية تُضاف كلواحق لتحديد وظيفة الاسم في الجملة (فاعل، مفعول به، مكان، اتجاه...).',
    table: {
      headers: ['الحالة', 'اللاحقة', 'مثال مع ev (بيت)'],
      rows: [
        ['المرفوع (Yalın)', '-', 'ev'],
        ['المنصوب (Belirtme)', '-(y)I', 'evi'],
        ['الإضافة (Yönelme)', '-(y)A', 'eve'],
        ['المكان (Bulunma)', '-DA', 'evde'],
        ['الانفصال (Ayrılma)', '-DAn', 'evden'],
      ],
    },
    examples: [
      { tr: 'Eve gidiyorum', ar: 'أذهب إلى البيت' },
      { tr: 'Evde oturuyorum', ar: 'أجلس في البيت' },
      { tr: 'Evden geliyorum', ar: 'آتي من البيت' },
    ],
  },
  past_tense: {
    explanation:
      'الزمن الماضي الشهودي (di\'li geçmiş zaman) يُستخدم للأفعال التي شاهدها المتحدث أو متأكد منها. يتكون من: جذر الفعل + -DI + لاحقة الضمير.',
    table: {
      headers: ['الضمير', 'gelmek (جاء)', 'yazmak (كتب)'],
      rows: [
        ['Ben', 'geldim', 'yazdım'],
        ['Sen', 'geldin', 'yazdın'],
        ['O', 'geldi', 'yazdı'],
        ['Biz', 'geldik', 'yazdık'],
        ['Siz', 'geldiniz', 'yazdınız'],
        ['Onlar', 'geldiler', 'yazdılar'],
      ],
    },
    examples: [
      { tr: 'Dün İstanbul\'a gittim', ar: 'ذهبت إلى إسطنبول أمس' },
      { tr: 'O mektubu yazdı', ar: 'كتب الرسالة' },
      { tr: 'Biz dün geldik', ar: 'أتينا أمس' },
    ],
  },
};

const GrammarView: React.FC = () => {
  const [selectedLesson, setSelectedLesson] = useState<string | null>(null);

  const lesson = selectedLesson ? grammarContent[selectedLesson] : null;

  if (lesson && selectedLesson) {
    const lessonMeta = GRAMMAR_LESSONS.find((l) => l.id === selectedLesson);
    return (
      <div className="animate-fadeIn space-y-6 max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSelectedLesson(null)}
            className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-200 transition"
          >
            <i className="fa-solid fa-arrow-right"></i>
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">{lessonMeta?.title}</h1>
            <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">
              {lessonMeta?.level}
            </span>
          </div>
        </div>

        {/* Explanation */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-2">
            <i className="fa-solid fa-lightbulb text-amber-600"></i>
            <h3 className="font-bold text-amber-800">الشرح</h3>
          </div>
          <p className="text-gray-700 leading-relaxed">{lesson.explanation}</p>
        </div>

        {/* Table */}
        {lesson.table && (
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  {lesson.table.headers.map((h, i) => (
                    <th key={i} className="px-4 py-3 text-sm font-bold text-gray-700 text-right border-b">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {lesson.table.rows.map((row, i) => (
                  <tr key={i} className="hover:bg-gray-50 transition">
                    {row.map((cell, j) => (
                      <td
                        key={j}
                        className={`px-4 py-3 text-sm border-b border-gray-100 ${
                          j === 0 ? 'font-bold text-indigo-600' : 'text-gray-700'
                        }`}
                        dir={j === 0 || j === 1 ? 'ltr' : 'rtl'}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Examples */}
        <div>
          <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
            <i className="fa-solid fa-quote-right text-indigo-600"></i>
            أمثلة
          </h3>
          <div className="space-y-3">
            {lesson.examples.map((ex, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-4 border border-gray-100 flex flex-col sm:flex-row items-start sm:items-center gap-3 hover:shadow-sm transition"
              >
                <div className="flex-1 text-lg font-medium text-indigo-700" dir="ltr">
                  {ex.tr}
                </div>
                <div className="text-gray-400">
                  <i className="fa-solid fa-arrow-left"></i>
                </div>
                <div className="flex-1 text-gray-700">{ex.ar}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fadeIn space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <i className="fa-solid fa-spell-check text-amber-600"></i>
          القواعد التركية
        </h1>
        <p className="text-gray-500 mt-1">
          تعلم أساسيات قواعد اللغة التركية خطوة بخطوة
        </p>
      </div>

      {/* Lessons list */}
      <div className="space-y-3">
        {GRAMMAR_LESSONS.map((lesson, idx) => (
          <button
            key={lesson.id}
            onClick={() => setSelectedLesson(lesson.id)}
            className="w-full bg-white rounded-2xl p-5 border border-gray-200 flex items-center gap-4 hover:shadow-md hover:border-amber-300 transition-all duration-300 active:scale-[0.98] group"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-500 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:scale-110 transition-transform">
              {idx + 1}
            </div>
            <div className="flex-1 text-right">
              <h3 className="font-bold text-gray-800">{lesson.title}</h3>
              <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                المستوى {lesson.level}
              </span>
            </div>
            <i className="fa-solid fa-chevron-left text-gray-300 group-hover:text-amber-500 transition"></i>
          </button>
        ))}
      </div>
    </div>
  );
};

export default GrammarView;
