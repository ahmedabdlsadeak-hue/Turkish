import React, { useState } from 'react';
import { Progress } from '../types';

interface NavbarProps {
  progress: Progress;
}

const Navbar: React.FC<NavbarProps> = ({ progress }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-100 px-4 md:px-8 py-3 flex items-center justify-between shadow-sm">
      {/* Mobile logo */}
      <div className="flex items-center gap-3 md:hidden">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white text-sm">
          <i className="fa-solid fa-language"></i>
        </div>
        <span className="font-bold text-indigo-800">Turkify</span>
      </div>

      {/* Search bar */}
      <div className="hidden md:flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-2 w-72 border border-gray-200 focus-within:border-indigo-400 transition">
        <i className="fa-solid fa-search text-gray-400 text-sm"></i>
        <input
          type="text"
          placeholder="ابحث عن درس أو كلمة..."
          className="bg-transparent outline-none text-sm text-gray-700 w-full placeholder-gray-400"
        />
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        {/* XP Badge */}
        <div className="flex items-center gap-2 bg-gradient-to-l from-yellow-50 to-orange-50 px-3 py-1.5 rounded-full border border-yellow-200">
          <i className="fa-solid fa-fire text-orange-500"></i>
          <span className="text-sm font-bold text-orange-700">{progress.xp} XP</span>
        </div>

        {/* Level badge */}
        <div className="hidden sm:flex items-center gap-1 bg-indigo-50 px-3 py-1.5 rounded-full border border-indigo-200">
          <i className="fa-solid fa-graduation-cap text-indigo-600 text-sm"></i>
          <span className="text-sm font-bold text-indigo-700">{progress.level}</span>
        </div>

        {/* Notification */}
        <button className="relative p-2 text-gray-400 hover:text-indigo-600 transition">
          <i className="fa-solid fa-bell text-lg"></i>
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* Avatar */}
        <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-md">
          <i className="fa-solid fa-user"></i>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
