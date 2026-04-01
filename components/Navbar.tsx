import React from 'react';
import { Progress } from '../types';

interface NavbarProps {
  progress: Progress;
}

const Navbar: React.FC<NavbarProps> = ({ progress }) => {
  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-bold text-indigo-600">
          <i className="fas fa-graduation-cap ml-2"></i>
          Turkify AI
        </h1>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 bg-indigo-50 px-4 py-2 rounded-full">
          <i className="fas fa-star text-yellow-500"></i>
          <span className="font-bold text-indigo-700">{progress.xp} XP</span>
        </div>

        <div className="flex items-center gap-2 bg-green-50 px-4 py-2 rounded-full">
          <i className="fas fa-layer-group text-green-600"></i>
          <span className="font-bold text-green-700">المستوى {progress.level}</span>
        </div>

        <div className="flex items-center gap-2 bg-purple-50 px-4 py-2 rounded-full">
          <i className="fas fa-check-circle text-purple-600"></i>
          <span className="font-bold text-purple-700">{progress.completedLessons.length} دروس</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
