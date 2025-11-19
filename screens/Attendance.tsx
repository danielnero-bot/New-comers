import React from 'react';
import { Screen } from '../types';
import { BottomNav } from '../components/BottomNav';

interface AttendanceProps {
  onBack: () => void;
}

const Attendance: React.FC<AttendanceProps> = ({ onBack }) => {
  // Dummy data for attendance list
  const attendees = [
    {
      name: "Eleanor Pena",
      subtext: "Decision Date: 10/15/23",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA6rWnKpNWZ6bvU9yxWS95Mpp6Zd4KUI_rutbNmWfisCX4PVMeqNnkirBglTakl6PYoHjYJtPUlW_Dgds0mWhIXFhfD0BhVNA07SPNn21scEIaRn0QlT6wbJGEbce8pcPLbssWJtvXLHknoywrUXmd7aFVNF_w4-LBLRddAat_fZeu-04-qmkfg5ZN_Zbr5LB5jcUG6WIHbN3H8rcwlsJogK_Y9i0mEw-pwBeDL9R1tf6pu0kpGYAj61Gzc-LoEyUSL739RvDQlOQt_",
      checked: true
    },
    {
      name: "Jacob Jones",
      subtext: "First Visit: 10/08/23",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRYZIfq1R1HVZUyJCf7HTHtFEAmNjVm54JXwYCPAacJKZPc42yOPA8hLb5CJxWHPwQcK9uTP85wN86KG6-EpqRxF1JO0St0bMC6acwSl0KN4Mzrrid8IW7m2aEGWtRwzD9eFYdr9PKO-Ns7hgkRLc5hQKQK6BGIeXSG3q8n2TVEmKOzm4kBgGMJTzzH1AMQod5vABc7QafwY9znLD36inJU-LWoZhOTyjNgBp80y41JRnmAKvkccmovC3LQ_yVqs1i3orF5av3vKOH",
      checked: false
    },
    {
      name: "Brooklyn Simmons",
      subtext: "Decision Date: 10/01/23",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCBWC1VUSBG86EK3p3JIbsbTuAEtudvijtiT4dsICnLCjRY6_FmIPSEyWq5rBxU-hMHlO7f47pxeBc5GjDrT_uLb9SlGpWPRBmSzAyDih5u-Ve7CS7UUhep7Qt24TRKTrXbnkdQzqth_meQwMDDNMak-raGDpRMQu6J9GbybCLQnRbdZGqbmB2KE9WGj0ibOS6en9Sl-XlPZsMuIGJpA4vLm0Fz1EIzHBFIHPeUABV-aksim_iSBYjSBE1_4YAuYoNl42zaOSeEibfw",
      checked: true
    },
    {
      name: "Cameron Williamson",
      subtext: "Decision Date: 09/24/23",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBTLdV__A09Pmn42bfN7WbGGQyMJOg9yYnyW_AsjuhQDxOqWD-vD9uE-O-s7Vf8wNWwSx_GRcXNQRoVM2UfEZNF2990xGqw9-Inmndaj-MIb699v0ze2l1goDXwDNx_hwDYdCFaNHwA4IlMVQ01eowoSfk3JZjZhBdrrhhZjbJxg0rAXEs083piq0r56EojIC1IyxWFWd5_sn-LtJR3yOmsxcr46EqZqiX4xqGB6gc1MeuK_esg3EKPixJecyfBbV-NOwyqo6c2y3_J",
      checked: false
    },
    {
      name: "Jane Cooper",
      subtext: "First Visit: 09/17/23",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD3QxUP42xXctHVvwaip5Yy8C--W7mjYUBLM_kwLOTd_ls_YyH9aXD3aGWgVS-B53XrNR-zPgAEy7RlLmpiAvyn2212zMYUENS5Sdw4fj6AYuy53JyyV9E0Vb-DhdX5cRF-RUk3yl01xlQLTe5ABm6XOOtaGwHMZ7QYTIPmpgezzWg--qIpzQXyIIKL3WKqawAV6hnokHKJvk2EWTIaMxr4L4tKILTRW2TQgy8NqMsIeMPRBK_nloNAubV-tWRCrkOjqyNRrMtyou_v",
      checked: true
    }
  ];

  return (
    <div className="relative min-h-screen w-full flex flex-col mx-auto max-w-lg bg-background-light dark:bg-background-dark">
      {/* Top App Bar */}
      <header className="sticky top-0 z-10 flex items-center justify-between p-4 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm">
        <button className="flex items-center justify-center w-10 h-10 text-slate-800 dark:text-white">
          <span className="material-symbols-outlined">menu</span>
        </button>
        <h1 className="text-lg font-bold text-slate-900 dark:text-white">Sunday Attendance</h1>
        <button className="flex items-center justify-center w-10 h-10 text-slate-800 dark:text-white">
          <span className="material-symbols-outlined">event</span>
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col px-4">
        {/* SearchBar */}
        <div className="py-2">
          <label className="flex flex-col w-full h-12 min-w-40">
            <div className="flex items-stretch flex-1 w-full h-full rounded-lg">
              <div className="flex items-center justify-center pl-4 border-none rounded-l-lg bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                <span className="material-symbols-outlined">search</span>
              </div>
              <input
                className="flex-1 w-full min-w-0 px-2 py-0 text-base font-normal leading-normal placeholder-transparent resize-none overflow-hidden rounded-lg border-none bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-0 rounded-l-none placeholder:text-slate-500 dark:placeholder:text-slate-400"
                placeholder="Search by name..."
              />
            </div>
          </label>
        </div>

        {/* Chips */}
        <div className="flex gap-3 pt-2 pb-4 overflow-x-auto scrollbar-hide">
          <button className="flex items-center justify-center h-8 px-4 shrink-0 gap-x-2 rounded-full bg-primary-dark text-white">
            <p className="text-sm font-medium leading-normal">All</p>
          </button>
          <button className="flex items-center justify-center h-8 px-4 shrink-0 gap-x-2 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-300">
            <p className="text-sm font-medium leading-normal">Attended</p>
          </button>
          <button className="flex items-center justify-center h-8 px-4 shrink-0 gap-x-2 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-300">
            <p className="text-sm font-medium leading-normal">Unmarked</p>
          </button>
        </div>

        {/* BodyText */}
        <p className="pt-1 pb-3 text-base font-normal text-slate-600 dark:text-slate-400">25 / 40 Attended</p>

        {/* List */}
        <div className="flex flex-col flex-1 pb-24 space-y-2">
          {attendees.map((person, index) => (
            <div key={index} className="flex items-center gap-4 px-4 py-2 min-h-[72px] justify-between bg-slate-100 dark:bg-slate-900/50 rounded-lg">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-center bg-no-repeat bg-cover rounded-full aspect-square" style={{ backgroundImage: `url("${person.image}")` }}></div>
                <div className="flex flex-col justify-center">
                  <p className="text-base font-medium leading-normal text-slate-900 dark:text-white line-clamp-1">{person.name}</p>
                  <p className="text-sm font-normal leading-normal text-slate-500 dark:text-slate-400 line-clamp-2">{person.subtext}</p>
                </div>
              </div>
              <div className="shrink-0">
                <div className="flex items-center justify-center w-7 h-7">
                  <input
                    defaultChecked={person.checked}
                    className="w-6 h-6 border-2 rounded-md bg-transparent border-slate-400 dark:border-slate-600 text-primary-dark checked:bg-primary-dark checked:border-primary-dark focus:ring-0 focus:ring-offset-0 focus:border-slate-400 dark:focus:border-slate-600"
                    type="checkbox"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Floating Action Button */}
      <div className="fixed bottom-24 right-6">
        <button className="flex items-center justify-center w-16 h-16 text-white transition-transform duration-200 ease-in-out rounded-full shadow-lg bg-primary-dark hover:scale-105 active:scale-95">
          <span className="material-symbols-outlined !text-3xl">save</span>
        </button>
      </div>
      
      <BottomNav activeScreen={Screen.ATTENDANCE} onNavigate={(s) => { if(s !== Screen.ATTENDANCE) onBack(); }} />
    </div>
  );
};

export default Attendance;