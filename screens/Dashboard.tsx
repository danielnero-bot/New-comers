import React from 'react';
import { Screen } from '../types';
import { BottomNav } from '../components/BottomNav';

interface DashboardProps {
  onNavigate: (screen: Screen) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  return (
    <div className="relative mx-auto flex h-full min-h-screen w-full max-w-md flex-col bg-background-light dark:bg-background-dark overflow-x-hidden">
      {/* Top App Bar */}
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10">
        <button className="flex size-12 shrink-0 items-center text-gray-800 dark:text-gray-200">
          <span className="material-symbols-outlined">menu</span>
        </button>
        <h2 className="text-gray-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
          Follow-up Care
        </h2>
        <div className="flex w-12 items-center justify-end">
          <button 
            onClick={() => onNavigate(Screen.ADD_CONVERT)}
            className="text-primary-dark text-base font-bold leading-normal tracking-[0.015em] shrink-0"
          >
            Add New
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="flex flex-wrap gap-4 p-4">
        <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl bg-white dark:bg-[#1C2431] p-4 border border-gray-200 dark:border-gray-700 shadow-sm">
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium leading-normal">Needs Attention</p>
          <p className="text-red-500 tracking-light text-2xl font-bold leading-tight">12</p>
        </div>
        <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl bg-white dark:bg-[#1C2431] p-4 border border-gray-200 dark:border-gray-700 shadow-sm">
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium leading-normal">Mentors Assigned</p>
          <p className="text-gray-900 dark:text-white tracking-light text-2xl font-bold leading-tight">28</p>
        </div>
        <div className="flex min-w-full flex-1 flex-col gap-2 rounded-xl bg-white dark:bg-[#1C2431] p-4 border border-gray-200 dark:border-gray-700 shadow-sm">
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium leading-normal">Total Converts</p>
          <p className="text-gray-900 dark:text-white tracking-light text-2xl font-bold leading-tight">40</p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-4 py-3">
        <label className="flex flex-col min-w-40 h-12 w-full">
          <div className="flex w-full flex-1 items-stretch rounded-lg h-full bg-gray-200 dark:bg-gray-800">
            <div className="text-gray-500 dark:text-gray-400 flex items-center justify-center pl-4">
              <span className="material-symbols-outlined">search</span>
            </div>
            <input
              className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-gray-900 dark:text-white focus:outline-none bg-transparent h-full placeholder:text-gray-500 dark:placeholder:text-gray-400 px-2 text-base font-normal leading-normal"
              placeholder="Search for a person"
            />
          </div>
        </label>
      </div>

      {/* Chips */}
      <div className="flex gap-3 px-4 py-3 overflow-x-auto scrollbar-hide">
        <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary-dark px-4">
          <p className="text-white text-sm font-medium leading-normal">All</p>
        </button>
        <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-gray-200 dark:bg-gray-800 px-4">
          <p className="text-gray-800 dark:text-gray-300 text-sm font-medium leading-normal">Needs Mentor</p>
        </button>
        <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-gray-200 dark:bg-gray-800 px-4">
          <p className="text-gray-800 dark:text-gray-300 text-sm font-medium leading-normal">Needs Prayer</p>
        </button>
        <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-gray-200 dark:bg-gray-800 px-4">
          <p className="text-gray-800 dark:text-gray-300 text-sm font-medium leading-normal">Urgent</p>
        </button>
      </div>

      {/* List Items */}
      <div className="flex flex-col gap-3 p-4 pb-24">
        {/* Item 1 */}
        <div onClick={() => onNavigate(Screen.PROFILE)} className="flex flex-col gap-4 rounded-xl bg-white dark:bg-gray-900/50 p-4 border border-gray-200 dark:border-gray-800 cursor-pointer active:bg-gray-50 dark:active:bg-gray-800/50 transition-colors">
          <div className="flex gap-4 justify-between items-start">
            <div className="flex items-start gap-4">
              <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-12 w-12" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAXTdZdMwh6s42Vc7IK4AUqi3wMUOUwsBr4QsRdyWLQpA_zwv2rvALvelN2Tr8SCnV9DxUzQ0Rrx0R31qjSBUAd3SK6CAsT30QVEbiQc5V0wtVytk9WbxAFGK-FSUYp-0afp5h3KAo6CR2J0GjrRHm-XLbKGtklR9E7IsebGmTL7sZ4EhO7p28NjqTPml9hdkt6AsYNMDQBolointEkq-UNp6YSqdVC0NcY4JHJpwkHGTcS9bgyGJ22nvuWpZGNjDhjREcrk2EF8js5")' }}></div>
              <div className="flex flex-1 flex-col justify-center">
                <p className="text-gray-900 dark:text-white text-base font-medium leading-normal">Sarah Johnson</p>
                <p className="text-gray-500 dark:text-gray-400 text-sm font-normal leading-normal">Joined on October 26, 2023</p>
              </div>
            </div>
            <div className="shrink-0">
              <div className="flex items-center justify-center rounded-full bg-red-500/10 px-3 py-1">
                <p className="text-xs font-medium text-red-500">Needs Mentor</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-200 dark:border-gray-800 pt-3 flex justify-between items-center">
            <p className="text-gray-500 dark:text-gray-400 text-sm">No mentor assigned yet.</p>
            <button className="rounded-lg bg-primary-dark/20 px-4 py-2 text-sm font-semibold text-primary-dark">Assign</button>
          </div>
        </div>

        {/* Item 2 */}
        <div onClick={() => onNavigate(Screen.PROFILE)} className="flex flex-col gap-4 rounded-xl bg-white dark:bg-gray-900/50 p-4 border border-gray-200 dark:border-gray-800 cursor-pointer active:bg-gray-50 dark:active:bg-gray-800/50 transition-colors">
          <div className="flex gap-4 justify-between items-start">
            <div className="flex items-start gap-4">
              <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-12 w-12" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCaE6SBMUiA7BWtJVMGdXtWFgTQOu8DLdaxjWKhybyJzVJbEegChVzXWNjss3HvWqX0XtfiXP7_sCqsmnoIG3ST1nMktti5r583gB4E0hqoEf4-JMrjxSCxcEKtAPXl-lPZmiVgK-qln-ei83wLwj3A21jFafe5oAC1G3Pq9HfLjIYTfh9s4Du4RBq5EIqShhISnCf_zDFQXJsxXVv7qg1J_4PsfD0bHh61_AkxwSlbscvrdOAq1k8yj222i9wyB1sqkK4wDSNXmJOk")' }}></div>
              <div className="flex flex-1 flex-col justify-center">
                <p className="text-gray-900 dark:text-white text-base font-medium leading-normal">Michael Chen</p>
                <p className="text-gray-500 dark:text-gray-400 text-sm font-normal leading-normal">Joined on October 24, 2023</p>
              </div>
            </div>
            <div className="shrink-0">
              <div className="flex items-center justify-center rounded-full bg-yellow-500/10 px-3 py-1">
                <p className="text-xs font-medium text-yellow-500">In Progress</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-200 dark:border-gray-800 pt-3 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-gray-500 dark:text-gray-400 text-base">person</span>
              <p className="text-gray-500 dark:text-gray-400 text-sm">Mentor: Jane Doe</p>
            </div>
            <button className="rounded-lg bg-gray-200 dark:bg-gray-800 px-4 py-2 text-sm font-semibold text-gray-800 dark:text-gray-200">Log</button>
          </div>
        </div>

        {/* Item 3 */}
        <div onClick={() => onNavigate(Screen.PROFILE)} className="flex flex-col gap-4 rounded-xl bg-white dark:bg-gray-900/50 p-4 border border-gray-200 dark:border-gray-800 cursor-pointer active:bg-gray-50 dark:active:bg-gray-800/50 transition-colors">
          <div className="flex gap-4 justify-between items-start">
            <div className="flex items-start gap-4">
              <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-12 w-12" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBY_Iwm1tNLNLgGXsoaMqKmBDxccp-wZnn4xZWxlSUEwUCaA-BXJgMKOl4FaqzN5v3XvIxcUNWn_HCbBSj7IzAC2ge5WI_-77fYfrZk5G4-1UtwgFu_9dEp6Sk-bSz5fF7Y8OfOajB6AYcnP_M9wMwewCNz9XlfEfGXFZ04amBJMT6mA-VdQOJbImi_Mw7MBkyyjEPynB2I4jCHTEQ-oOappJVUcYgNtP_OKuiBEnzz1FlAC3KmK9-0oyUAhYT2MzLkZ5ICb4feEY_2")' }}></div>
              <div className="flex flex-1 flex-col justify-center">
                <p className="text-gray-900 dark:text-white text-base font-medium leading-normal">Emily Rodriguez</p>
                <p className="text-gray-500 dark:text-gray-400 text-sm font-normal leading-normal">Joined on September 15, 2023</p>
              </div>
            </div>
            <div className="shrink-0">
              <div className="flex items-center justify-center rounded-full bg-green-500/10 px-3 py-1">
                <p className="text-xs font-medium text-green-500">Thriving</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-200 dark:border-gray-800 pt-3 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-gray-500 dark:text-gray-400 text-base">person</span>
              <p className="text-gray-500 dark:text-gray-400 text-sm">Mentor: David Smith</p>
            </div>
            <button className="rounded-lg bg-gray-200 dark:bg-gray-800 px-4 py-2 text-sm font-semibold text-gray-800 dark:text-gray-200">View</button>
          </div>
        </div>
      </div>

      <BottomNav activeScreen={Screen.DASHBOARD} onNavigate={onNavigate} />
    </div>
  );
};

export default Dashboard;