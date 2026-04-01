import React, { useState } from 'react';
import { AppView, Progress } from '../types';

interface SidebarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  progress: Progress;
}

const navItems = [
  { view: AppView.HOME, label: 'الرئيسية', icon: 'fa-home' },
  { view: AppView.ALPHABET, label: 'الأبجدية', icon: 'fa-font' },
  { view: AppView.VOCABULARY, label: 'المفردات', icon: 'fa-book-open' },
  { view: AppView.GRAMMAR, label: 'القواعد', icon: 'fa-spell-check' },
  { view: AppView.AI_TUTOR, label: 'المعلم الذكي', icon: 'fa-robot' },
];

const Sidebar: React.FC<SidebarProps> = ({ currentView, onNavigate, progress }) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`${
        collapsed ? 'w-20' : 'w-64'
      } bg-gradient-to-b from-indigo-700 via-indigo-800 to-indigo-900 text-white flex flex-col transition-all duration-300 shadow-xl relative hidden md:flex`}
    >
      {/* Logo */}
      <div className="p-5 border-b border-indigo-600/50 flex items-center gap-3">
        <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-xl font-bold flex-shrink-0">
          <i className="fa-solid fa-language"></i>
        </div>
        {!collapsed && (
          <div className="animate-fadeIn">
            <h1 className="text-lg font-bold leading-tight">Turkify</h1>
            <p className="text-xs text-indigo-200">تعلم التركية بسهولة</p>
          </div>
        )}
      </div>

      {/* Collapse button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -left-3 top-16 w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center text-xs hover:bg-indigo-500 transition shadow-md"
      >
        <i className={`fa-solid ${collapsed ? 'fa-chevron-left' : 'fa-chevron-right'}`}></i>
      </button>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.view}
            onClick={() => onNavigate(item.view)}
            className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
              currentView === item.view
                ? 'bg-white/20 text-white shadow-lg shadow-indigo-900/30'
                : 'text-indigo-200 hover:bg-white/10 hover:text-white'
            }`}
          >
            <i className={`fa-solid ${item.icon} text-lg w-6 text-center flex-shrink-0`}></i>
            {!collapsed && <span className="animate-fadeIn">{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Progress section */}
      {!collapsed && (
        <div className="p-4 m-3 bg-white/10 rounded-xl animate-fadeIn">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-indigo-200">المستوى</span>
            <span className="text-sm font-bold text-yellow-300">{progress.level}</span>
          </div>
          <div className="flex items-center gap-2">
            <i className="fa-solid fa-star text-yellow-400 text-sm"></i>
            <span className="text-sm font-semibold">{progress.xp} XP</span>
          </div>
          <div className="mt-2 h-1.5 bg-indigo-900/50 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-l from-yellow-400 to-yellow-300 rounded-full transition-all duration-500"
              style={{ width: `${Math.min((progress.xp % 200) / 2, 100)}%` }}
            ></div>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
