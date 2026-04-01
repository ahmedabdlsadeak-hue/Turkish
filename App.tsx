
import React, { useState } from 'react';
import { AppView, Progress } from './types';
import Sidebar from './components/Sidebar';
import HomeView from './components/HomeView';
import AlphabetView from './components/AlphabetView';
import VocabularyView from './components/VocabularyView';
import GrammarView from './components/GrammarView';
import AITutorView from './components/AITutorView';
import Navbar from './components/Navbar';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.HOME);
  const [progress, setProgress] = useState<Progress>({
    xp: 120,
    level: 'A1',
    completedLessons: []
  });

  const handleNavigate = (view: AppView) => {
    setCurrentView(view);
    // Scroll to top on navigation
    const main = document.querySelector('main');
    if (main) main.scrollTop = 0;
  };

  const addXP = (amount: number) => {
    setProgress(prev => {
      const newXP = prev.xp + amount;
      let newLevel = prev.level;
      if (newXP >= 1000) newLevel = 'B2';
      else if (newXP >= 500) newLevel = 'B1';
      else if (newXP >= 200) newLevel = 'A2';
      else newLevel = 'A1';
      return { ...prev, xp: newXP, level: newLevel };
    });
  };

  return (
    <div className="flex h-screen bg-[#FDFDFF] overflow-hidden font-['Tajawal'] select-none" dir="rtl">
      <Sidebar currentView={currentView} onNavigate={handleNavigate} progress={progress} />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar progress={progress} />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-10 scroll-smooth">
          <div className="max-w-6xl mx-auto">
            {currentView === AppView.HOME && <HomeView onNavigate={handleNavigate} />}
            {currentView === AppView.ALPHABET && <AlphabetView onComplete={() => addXP(50)} />}
            {currentView === AppView.VOCABULARY && <VocabularyView onComplete={() => addXP(30)} />}
            {currentView === AppView.GRAMMAR && <GrammarView />}
            {currentView === AppView.AI_TUTOR && <AITutorView />}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
