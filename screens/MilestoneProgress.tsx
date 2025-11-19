import React from 'react';
import { Screen } from '../types';
import { BottomNav } from '../components/BottomNav';

interface MilestoneProgressProps {
  onBack: () => void;
}

const MilestoneProgress: React.FC<MilestoneProgressProps> = ({ onBack }) => {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark max-w-md mx-auto">
      {/* Top App Bar */}
      <header className="sticky top-0 z-10 flex items-center justify-between bg-background-light/80 p-4 pb-3 backdrop-blur-sm dark:bg-background-dark/80">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">Milestone Progress</h1>
        <button className="flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-primary-dark text-white">
          <span className="material-symbols-outlined text-2xl">add</span>
        </button>
      </header>

      <main className="flex-1 px-4">
        {/* Search Bar */}
        <div className="py-3">
          <label className="flex h-12 w-full min-w-40 flex-col">
            <div className="flex h-full w-full flex-1 items-stretch rounded-lg">
              <div className="flex items-center justify-center rounded-l-lg border-r-0 border-slate-300 bg-slate-100 pl-4 text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                <span className="material-symbols-outlined">search</span>
              </div>
              <input
                className="form-input h-full w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg rounded-l-none border-l-0 border-slate-300 bg-slate-100 px-4 pl-2 text-base font-normal leading-normal text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-0 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400"
                placeholder="Search by name..."
              />
            </div>
          </label>
        </div>

        {/* Chips / Filters */}
        <div className="flex gap-2 overflow-x-auto py-3 scrollbar-hide">
          <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary-dark px-4">
            <p className="text-sm font-medium leading-normal text-white">All</p>
          </button>
          <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-slate-200 px-4 dark:bg-slate-800">
            <p className="text-sm font-medium leading-normal text-slate-700 dark:text-slate-300">In Progress</p>
          </button>
          <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-slate-200 px-4 dark:bg-slate-800">
            <p className="text-sm font-medium leading-normal text-slate-700 dark:text-slate-300">Completed</p>
          </button>
          <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-slate-200 px-4 dark:bg-slate-800">
            <p className="text-sm font-medium leading-normal text-slate-700 dark:text-slate-300">Baptism Pending</p>
          </button>
        </div>

        {/* Member Progress Cards Section */}
        <div className="flex flex-col gap-4 py-4 pb-24">
          
          {/* Card 1: Jane Doe */}
          <div className="flex flex-col items-stretch justify-start rounded-xl bg-white shadow-sm dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
            <div className="flex w-full flex-col items-stretch justify-center gap-4 p-4">
              <div className="flex items-center gap-4">
                <img
                  className="h-12 w-12 rounded-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZtiCJ0QeqHNj-0rTIsVZHDSJo6olvuoqT7uq8WNx4ZAXOwjzcGCTO0Kgs0qmo2ENtJczS3GCbzClUrsKuPI9gy_kOLSWVGlBtr0hudHn5DQzUK6MVmoGl12C_bqhBrqS66UcCbp8cBhjNohB6tVKR2413zjVAmOfHOZplM5U4oLZqX-JKxom47LVL45cRFv-UH0sSt-ERXkaFoVzthTsLqkTlevRWJuSq7ROMhJGgZJuRn7NqyfReUUdWCRlFY6dK17TaZCH5kIvn"
                  alt="Jane Doe"
                />
                <div className="flex-1">
                  <p className="text-lg font-bold leading-tight text-slate-900 dark:text-white">Jane Doe</p>
                  <span className="rounded-full bg-orange-500/20 px-2 py-0.5 text-xs font-medium text-orange-600 dark:text-orange-400">In Progress</span>
                </div>
                <button className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800">
                  <span className="material-symbols-outlined text-xl">edit</span>
                </button>
                <button className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800">
                  <span className="material-symbols-outlined text-xl">more_vert</span>
                </button>
              </div>
              
              {/* Progress Bar */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-400">Overall Progress</p>
                  <p className="text-sm font-semibold text-primary-dark">50%</p>
                </div>
                <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800">
                  <div className="h-2 rounded-full bg-primary-dark" style={{ width: '50%' }}></div>
                </div>
              </div>

              {/* Milestone Checklist */}
              <div className="flex flex-col gap-3 pt-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-green-500">
                      <span className="material-symbols-outlined text-sm text-white">check</span>
                    </div>
                    <p className="text-sm text-slate-800 dark:text-slate-200">Foundational Class 1: Getting Started</p>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Oct 12, 2023</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-green-500">
                      <span className="material-symbols-outlined text-sm text-white">check</span>
                    </div>
                    <p className="text-sm text-slate-800 dark:text-slate-200">Foundational Class 2: Growing in Faith</p>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Oct 19, 2023</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-5 w-5 rounded-full border-2 border-slate-300 dark:border-slate-600"></div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Foundational Class 3: Serving</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-5 w-5 rounded-full border-2 border-slate-300 dark:border-slate-600"></div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Water Baptism</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: John Smith */}
          <div className="flex flex-col items-stretch justify-start rounded-xl bg-white shadow-sm dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
            <div className="flex w-full flex-col items-stretch justify-center gap-4 p-4">
              <div className="flex items-center gap-4">
                <img
                  className="h-12 w-12 rounded-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHG-9wMRWE7xRP9PgwWIkc-uXLgKXpc-rHyFXtwgxEI5XGfZeYZf3-vQdtJ5guojI_Vyed3mz2bRO2sd5vHFprLLBVgAP4-dcaL--JTtT9ZZjpoPHroyFn7wQrTC3Fm_xFognSc_jxqRUw3AK32VdXLTtDF3pWIx1XxF3hCLpGENjHZdwD-DqV9xwHkRkbGQ7SAHUHxoy0R93__Qc1_OgZVTkky0fJjgk-CyMnWW1fGPcw9Op6DfpN59D44ZBkPDxIyL1i9CgutGWR"
                  alt="John Smith"
                />
                <div className="flex-1">
                  <p className="text-lg font-bold leading-tight text-slate-900 dark:text-white">John Smith</p>
                  <span className="rounded-full bg-green-500/20 px-2 py-0.5 text-xs font-medium text-green-600 dark:text-green-400">Completed</span>
                </div>
                <button className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800">
                  <span className="material-symbols-outlined text-xl">edit</span>
                </button>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-400">Overall Progress</p>
                  <p className="text-sm font-semibold text-green-500">100%</p>
                </div>
                <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800">
                  <div className="h-2 rounded-full bg-green-500" style={{ width: '100%' }}></div>
                </div>
              </div>

              {/* Simplified checklist for completed items */}
              <div className="flex flex-col gap-3 pt-2">
                 <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-green-500">
                      <span className="material-symbols-outlined text-sm text-white">check</span>
                    </div>
                    <p className="text-sm text-slate-800 dark:text-slate-200">All Milestones Completed</p>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Sep 24, 2023</p>
                </div>
              </div>
            </div>
          </div>

           {/* Card 3: Maria Williams (New) */}
           <div className="flex flex-col items-stretch justify-start rounded-xl bg-white shadow-sm dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
            <div className="flex w-full flex-col items-stretch justify-center gap-4 p-4">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-dark/20">
                    <span className="text-xl font-bold text-primary-dark">MW</span>
                </div>
                <div className="flex-1">
                  <p className="text-lg font-bold leading-tight text-slate-900 dark:text-white">Maria Williams</p>
                  <span className="rounded-full bg-blue-500/20 px-2 py-0.5 text-xs font-medium text-blue-600 dark:text-blue-400">New</span>
                </div>
                <button className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800">
                  <span className="material-symbols-outlined text-xl">edit</span>
                </button>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-400">Overall Progress</p>
                  <p className="text-sm font-semibold text-slate-500">0%</p>
                </div>
                <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800">
                  <div className="h-2 rounded-full bg-primary-dark" style={{ width: '0%' }}></div>
                </div>
              </div>

               <div className="flex flex-col gap-3 pt-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-5 w-5 rounded-full border-2 border-slate-300 dark:border-slate-600"></div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Foundational Class 1: Getting Started</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>
      <BottomNav activeScreen={Screen.MILESTONES} onNavigate={(s) => { if(s !== Screen.MILESTONES) onBack(); }} />
    </div>
  );
};

export default MilestoneProgress;