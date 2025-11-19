import React from 'react';
import { Screen } from '../types';

interface BottomNavProps {
  activeScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, onNavigate }) => {
  const navItems = [
    { icon: 'home', label: 'Home', screen: Screen.DASHBOARD },
    { icon: 'dashboard', label: 'Milestones', screen: Screen.MILESTONES },
    { icon: 'event', label: 'Attendance', screen: Screen.ATTENDANCE },
    { icon: 'person', label: 'Profile', screen: Screen.PROFILE },
  ];

  return (
    <div className="h-16 flex-shrink-0">
      <div className="fixed bottom-0 left-0 right-0 h-16 bg-white dark:bg-background-dark border-t border-slate-200 dark:border-slate-800 z-40">
        <div className="flex justify-around items-center h-full max-w-md mx-auto">
          {navItems.map((item) => {
            const isActive = activeScreen === item.screen;
            return (
              <button
                key={item.label}
                onClick={() => onNavigate(item.screen)}
                className={`flex flex-col items-center gap-1 p-2 transition-colors ${
                  isActive ? 'text-primary-dark' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <span className={`material-symbols-outlined ${isActive ? 'filled' : ''}`}>{item.icon}</span>
                <span className="text-[10px] font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};