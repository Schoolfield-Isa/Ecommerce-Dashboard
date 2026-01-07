
import React from 'react';
import { Search, Bell, Moon, Sun } from 'lucide-react';
import { useStore } from '../store/useStore';

export const Header = () => {
  const { isDarkMode, toggleDarkMode, sidebarCollapsed } = useStore();

  return (
    <header className={`fixed top-0 right-0 h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-all duration-300 z-40 flex items-center px-6 justify-between ${
      sidebarCollapsed ? 'left-20' : 'left-64'
    }`}>
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" size={18} />
          <input
            type="text"
            placeholder="Search analytics, orders, products..."
            className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-xl pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 dark:text-white transition-all outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        <button 
          onClick={toggleDarkMode}
          className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
          aria-label="Toggle Theme"
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        
        <div className="relative">
          <button className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors" aria-label="Notifications">
            <Bell size={20} />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 border-2 border-white dark:border-slate-900 rounded-full"></span>
          </button>
        </div>

        <div className="h-8 w-px bg-slate-200 dark:bg-slate-800 mx-1"></div>

        <button className="flex items-center gap-3 pl-2 group">
          <div className="text-right hidden sm:block text-slate-900 dark:text-white">
            <p className="text-sm font-semibold group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-none">James Wilson</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-none mt-1">Administrator</p>
          </div>
          <div className="w-10 h-10 rounded-xl overflow-hidden ring-2 ring-slate-100 dark:ring-slate-800 group-hover:ring-indigo-500 transition-all">
            <img 
              src="https://ui-avatars.com/api/?name=James+Wilson&background=6366f1&color=fff&bold=true" 
              alt="User avatar" 
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=JW&background=6366f1&color=fff';
              }}
            />
          </div>
        </button>
      </div>
    </header>
  );
};
