import React from 'react';
import { AppView } from '../types';
import { CULTURE_TIPS } from '../constants';

interface HomeViewProps {
  onNavigate: (view: AppView) => void;
}

const SECTIONS = [
  { view: AppView.ALPHABET, icon: 'fa-font', title: 'الأبجدية التركية', desc: 'تعلم الحروف ونطقها الصحيح', color: 'from-blue-500 to-indigo-600' },
  { view: AppView.VOCABULARY, icon: 'fa-book', title: 'المفردات', desc: 'كلمات وجمل أساسية للحياة اليومية', color: 'from-emerald-500 to-teal-600' },
  { view: AppView.GRAMMAR, icon: 'fa-spell-check', title: 'القواعد', desc: 'أساسيات القواعد التركية', color: 'from-orange-500 to-red-500' },
  { view: AppView.AI_TUTOR, icon: 'fa-robot', title: 'المعلم الذكي', desc: 'تحدث مع مساعدك الذكي بالتركية', color: 'from-purple-500 to-pink-600' },
];

const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  return (
    <div className="animate-fadeIn">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-3">
          مرحباً بك في <span className="text-indigo-600">Turkify AI</span> 🇹🇷
        </h1>
        <p className="text-lg text-gray-500">منصة تعليم اللغة التركية الذكية للناطقين بالعربية</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {SECTIONS.map((section) => (
          <button
            key={section.view}
            onClick={() => onNavigate(section.view)}
            className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-indigo-200 transition-all duration-300 text-right"
          >
            <div className={`w-14 h-14 rounded-xl bg-gradient-to-bl ${section.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
              <i className={`fas ${section.icon} text-white text-xl`}></i>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{section.title}</h3>
            <p className="text-gray-500 text-sm">{section.desc}</p>
          </button>
        ))}
      </div>

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          <i className="fas fa-lightbulb text-yellow-500 ml-2"></i>
          نصائح ثقافية
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CULTURE_TIPS.map((tip, index) => (
            <div key={index} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 animate-slideUp" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center">
                  <i className={`fas ${tip.icon} text-indigo-600`}></i>
                </div>
                <h3 className="font-bold text-gray-800">{tip.title}</h3>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">{tip.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeView;
