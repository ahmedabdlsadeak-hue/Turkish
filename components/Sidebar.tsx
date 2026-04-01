import React from 'react';
import { AppView, Progress } from '../types';

interface SidebarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  progress: Progress;
}

const NAV_ITEMS = [
  { view: AppView.HOME, icon: 'fa-home', label: 'الرئيسية' },
  { view: AppView.ALPHABET, icon: 'fa-font', label: 'الأبجدية' },
  { view: AppView.VOCABULARY, icon: 'fa-book', label: 'المفردات' },
  { view: AppView.GRAMMAR, icon: 'fa-spell-check', label: 'القواعد' },
  { view: AppView.AI_TUTOR, icon: 'fa-robot', label: 'المعلم الذكي' },
];

const Sidebar: React.FC<SidebarProps> = ({ currentView, onNavigate, progress }) => {
  const xpForNextLevel = 500;
  const xpPercent = Math.min((progress.xp / xpForNextLevel) * 100, 100);

  return (
    <aside className="w-64 bg-white border-l border-gray-200 flex flex-col shadow-sm hidden md:flex">
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
            <i className="fas fa-language text-white text-lg"></i>
          </div>
          <div>
            <h2 className="font-bold text-gray-800">Turkify AI</h2>
            <p className="text-xs text-gray-500">تعلم التركية بسهولة</p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-3">
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600">المستوى {progress.level}</span>
            <span className="text-indigo-600 font-bold">{progress.xp} XP</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-indigo-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${xpPercent}%` }}
            ></div>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {NAV_ITEMS.map((item) => {
          const isActive = currentView === item.view;
          return (
            <button
              key={item.view}
              onClick={() => onNavigate(item.view)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                ${isActive
                  ? 'bg-indigo-50 text-indigo-700 shadow-sm'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
                }`}
            >
              <i className={`fas ${item.icon} w-5 text-center ${isActive ? 'text-indigo-600' : 'text-gray-400'}`}></i>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-100">
        <div className="bg-gradient-to-l from-indigo-50 to-purple-50 rounded-xl p-4 text-center">
          <i className="fas fa-trophy text-yellow-500 text-2xl mb-2"></i>
          <p className="text-sm font-medium text-gray-700">
            أكملت {progress.completedLessons.length} دروس
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
