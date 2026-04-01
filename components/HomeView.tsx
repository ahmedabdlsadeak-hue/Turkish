import React from 'react';
import { AppView } from '../types';
import { CULTURE_TIPS } from '../constants';

interface HomeViewProps {
  onNavigate: (view: AppView) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  const quickStart = [
    {
      view: AppView.ALPHABET,
      title: 'الأبجدية التركية',
      desc: 'تعلم الحروف ونطقها الصحيح',
      icon: 'fa-font',
      color: 'from-blue-500 to-blue-600',
      bgLight: 'bg-blue-50',
      borderColor: 'border-blue-200',
    },
    {
      view: AppView.VOCABULARY,
      title: 'المفردات',
      desc: 'كلمات وجمل أساسية للحياة اليومية',
      icon: 'fa-book-open',
      color: 'from-emerald-500 to-emerald-600',
      bgLight: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
    },
    {
      view: AppView.GRAMMAR,
      title: 'القواعد',
      desc: 'الضمائر، الأزمنة، وبناء الجمل',
      icon: 'fa-spell-check',
      color: 'from-amber-500 to-amber-600',
      bgLight: 'bg-amber-50',
      borderColor: 'border-amber-200',
    },
    {
      view: AppView.AI_TUTOR,
      title: 'المعلم الذكي',
      desc: 'تحدث مع المعلم الذكي وتمرن',
      icon: 'fa-robot',
      color: 'from-purple-500 to-purple-600',
      bgLight: 'bg-purple-50',
      borderColor: 'border-purple-200',
    },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-l from-indigo-600 via-indigo-700 to-purple-700 rounded-3xl p-8 md:p-12 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 text-8xl">
            <i className="fa-solid fa-language"></i>
          </div>
          <div className="absolute bottom-5 left-10 text-6xl">
            <i className="fa-solid fa-mosque"></i>
          </div>
        </div>
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1.5 mb-4 text-sm">
            <i className="fa-solid fa-sparkles"></i>
            <span>مرحباً بك في Turkify</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3 leading-tight">
            تعلم اللغة التركية<br />
            <span className="text-yellow-300">بطريقة ذكية وممتعة</span>
          </h1>
          <p className="text-indigo-100 text-lg max-w-lg">
            دروس تفاعلية، مفردات عملية، قواعد مبسطة، ومعلم ذكي يرافقك في رحلتك
          </p>
          <button
            onClick={() => onNavigate(AppView.ALPHABET)}
            className="mt-6 bg-white text-indigo-700 font-bold px-8 py-3 rounded-xl hover:bg-indigo-50 transition-all shadow-lg hover:shadow-xl active:scale-95"
          >
            <i className="fa-solid fa-rocket ml-2"></i>
            ابدأ التعلم الآن
          </button>
        </div>
      </div>

      {/* Quick Start Cards */}
      <div>
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <i className="fa-solid fa-compass text-indigo-600"></i>
          الأقسام الرئيسية
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickStart.map((item) => (
            <button
              key={item.view}
              onClick={() => onNavigate(item.view)}
              className={`${item.bgLight} ${item.borderColor} border rounded-2xl p-6 text-right hover:shadow-lg transition-all duration-300 active:scale-95 group`}
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center text-white text-xl mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                <i className={`fa-solid ${item.icon}`}></i>
              </div>
              <h3 className="font-bold text-gray-800 mb-1">{item.title}</h3>
              <p className="text-sm text-gray-500">{item.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Daily Phrase */}
      <div className="bg-gradient-to-l from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-3">
          <i className="fa-solid fa-lightbulb text-emerald-600"></i>
          <h3 className="font-bold text-emerald-800">جملة اليوم</h3>
        </div>
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="flex-1">
            <p className="text-2xl font-bold text-emerald-900 mb-1" dir="ltr">
              "Hayatta en hakiki mürşit ilimdir"
            </p>
            <p className="text-gray-600">
              "أصدق مرشد في الحياة هو العلم" — مصطفى كمال أتاتورك
            </p>
          </div>
          <div className="bg-white/80 rounded-xl p-3 text-center min-w-fit">
            <div className="text-xs text-gray-500 mb-1">النطق</div>
            <div className="text-sm font-medium text-emerald-700" dir="ltr">
              ها-يات-تا إين ها-كي-كي مور-شيد إي-ليم-دير
            </div>
          </div>
        </div>
      </div>

      {/* Culture Tips */}
      <div>
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <i className="fa-solid fa-landmark text-indigo-600"></i>
          لمحات ثقافية
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CULTURE_TIPS.map((tip, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center mb-3">
                <i className={`fa-solid ${tip.icon} text-indigo-600`}></i>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">{tip.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{tip.content}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'حرف', value: '29', icon: 'fa-font', color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'كلمة', value: '80+', icon: 'fa-book', color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'درس قواعد', value: '5', icon: 'fa-list-check', color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'معلم ذكي', value: 'AI', icon: 'fa-robot', color: 'text-purple-600', bg: 'bg-purple-50' },
        ].map((stat, idx) => (
          <div
            key={idx}
            className={`${stat.bg} rounded-2xl p-5 text-center border border-gray-100`}
          >
            <i className={`fa-solid ${stat.icon} ${stat.color} text-2xl mb-2`}></i>
            <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
            <div className="text-xs text-gray-500">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeView;
