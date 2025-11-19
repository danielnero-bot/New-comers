import React from 'react';
import { Screen } from '../types';
import { BottomNav } from '../components/BottomNav';

interface ProfileProps {
  onNavigate: (screen: Screen) => void;
  onBack: () => void;
}

const Profile: React.FC<ProfileProps> = ({ onNavigate, onBack }) => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden max-w-md mx-auto bg-background-light dark:bg-background-dark">
      {/* Top App Bar */}
      <div className="flex items-center p-4 pb-2 justify-between sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm z-10">
        <button onClick={onBack} className="flex size-12 shrink-0 items-center text-black dark:text-white hover:bg-gray-200 dark:hover:bg-gray-800 rounded-full transition-colors">
          <span className="material-symbols-outlined text-2xl">arrow_back</span>
        </button>
        <h2 className="text-black dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
          Profile
        </h2>
        <div className="flex w-12 items-center justify-end">
          <button className="flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 bg-transparent text-black dark:text-white gap-2 text-base font-bold leading-normal tracking-[0.015em] min-w-0 p-0">
            <span className="material-symbols-outlined text-2xl">more_vert</span>
          </button>
        </div>
      </div>

      <main className="flex-1 pb-24">
        {/* Profile Header */}
        <div className="flex p-4 @container">
          <div className="flex w-full flex-col gap-4 @[520px]:flex-row @[520px]:justify-between @[520px]:items-center">
            <div className="flex gap-4">
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full min-h-24 w-24 border-2 border-white dark:border-gray-700 shadow-sm"
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC6rSsHafrynoLV2uA-afK1DnjTwQT_EbPhTKKgpsAE9Ow1bArnCCq4aiJ2SmZhpKePv89qcoM0xU-lIpftxLkK7ZFS_riM5RE6g4r51GAsOp_RfYl-ck_jfHUQjA2g7UVOo2M0Sj1SMuHVO6lb-oBGwGCwaOVDr-aPB37Wdc6L4a_deEiQ3r-77rW7CGYvatKapU2W_Lyr7v3j9SbpkACvdqoq-bAFF9ZpIVdmdZ2dr1P56xAO8DnZg-BiY0G3PYMX01vdWzBVrHoX")' }}
              ></div>
              <div className="flex flex-col justify-center">
                <p className="text-black dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em]">Jordan Smith</p>
                <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal">Member since Oct 2023</p>
              </div>
            </div>
            <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary-dark text-white text-sm font-bold leading-normal tracking-[0.015em] w-full hover:bg-primary-dark/90 transition-colors">
              <span className="truncate">Contact</span>
            </button>
          </div>
        </div>

        {/* Status Chips */}
        <div className="flex gap-3 p-4 pt-0 flex-wrap">
          <div className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-accent-yellow/20 px-3">
            <p className="text-accent-yellow text-sm font-medium leading-normal">Needs Follow-up</p>
          </div>
          <div className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-accent-green/20 px-3">
            <p className="text-accent-green text-sm font-medium leading-normal">New Convert</p>
          </div>
          <div className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-accent-yellow/20 px-3">
            <p className="text-accent-yellow text-sm font-medium leading-normal">Prayer Request</p>
          </div>
        </div>

        <div className="px-4 py-2">
          <p className="text-slate-500 dark:text-slate-400 text-sm">Last Contact: Oct 28, 2023</p>
        </div>

        {/* Accordions Section */}
        <div className="flex flex-col p-4 gap-3">
          {/* Discipleship Progress */}
          <details className="flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 px-[15px] py-[7px] group" open>
            <summary className="flex cursor-pointer items-center justify-between gap-6 py-2 list-none select-none">
              <p className="text-black dark:text-white text-base font-medium leading-normal">Discipleship Progress</p>
              <span className="material-symbols-outlined text-slate-500 dark:text-slate-400 group-open:rotate-180 transition-transform duration-300">expand_more</span>
            </summary>
            <div className="flex flex-col gap-6 pt-2 pb-4">
              {/* Progress Bar 1 */}
              <div className="flex flex-col gap-2">
                <div className="flex gap-6 justify-between items-baseline">
                  <p className="text-black dark:text-white text-sm font-medium leading-normal">Foundational Classes</p>
                  <p className="text-slate-500 dark:text-slate-400 text-xs font-normal leading-normal">3 of 4 completed</p>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                  <div className="bg-primary-dark h-2 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>
              {/* Progress Bar 2 */}
              <div className="flex flex-col gap-2">
                <div className="flex gap-6 justify-between items-baseline">
                  <p className="text-black dark:text-white text-sm font-medium leading-normal">Baptism</p>
                  <p className="text-accent-green text-xs font-medium leading-normal">Completed</p>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                  <div className="bg-accent-green h-2 rounded-full" style={{ width: '100%' }}></div>
                </div>
              </div>
            </div>
          </details>

          {/* Support & Prayer Needs */}
          <details className="flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 px-[15px] py-[7px] group">
            <summary className="flex cursor-pointer items-center justify-between gap-6 py-2 list-none select-none">
              <p className="text-black dark:text-white text-base font-medium leading-normal">Support & Prayer Needs</p>
              <span className="material-symbols-outlined text-slate-500 dark:text-slate-400 group-open:rotate-180 transition-transform duration-300">expand_more</span>
            </summary>
            <div className="pt-2 pb-2">
                <ul className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal list-disc pl-5 space-y-2">
                    <li>Needs a ride to Sunday service.</li>
                    <li>Prayer for a job interview next week.</li>
                    <li>Interested in joining a small group.</li>
                </ul>
                <button className="flex mt-4 mb-2 items-center justify-center gap-2 rounded-lg h-9 text-sm font-bold bg-primary-dark/20 text-primary-dark w-full">
                    <span className="material-symbols-outlined text-lg">add_circle</span>
                    Add Need
                </button>
            </div>
          </details>

          {/* Attendance History */}
          <details className="flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 px-[15px] py-[7px] group">
            <summary className="flex cursor-pointer items-center justify-between gap-6 py-2 list-none select-none">
              <p className="text-black dark:text-white text-base font-medium leading-normal">Attendance History</p>
              <span className="material-symbols-outlined text-slate-500 dark:text-slate-400 group-open:rotate-180 transition-transform duration-300">expand_more</span>
            </summary>
            <div className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal pb-2 pt-2">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center size-10 rounded-lg bg-slate-100 dark:bg-slate-800">
                    <span className="material-symbols-outlined text-slate-500 dark:text-slate-400">calendar_month</span>
                  </div>
                  <div>
                    <p className="font-medium text-black dark:text-white">Sunday Service</p>
                    <p className="text-xs">October 29, 2023</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center size-10 rounded-lg bg-slate-100 dark:bg-slate-800">
                    <span className="material-symbols-outlined text-slate-500 dark:text-slate-400">calendar_month</span>
                  </div>
                  <div>
                    <p className="font-medium text-black dark:text-white">Mid-week Prayer</p>
                    <p className="text-xs">October 25, 2023</p>
                  </div>
                </div>
              </div>
            </div>
          </details>

          {/* Follow-up Log */}
          <details className="flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 px-[15px] py-[7px] group" open>
            <summary className="flex cursor-pointer items-center justify-between gap-6 py-2 list-none select-none">
              <p className="text-black dark:text-white text-base font-medium leading-normal">Follow-up Log</p>
              <span className="material-symbols-outlined text-slate-500 dark:text-slate-400 group-open:rotate-180 transition-transform duration-300">expand_more</span>
            </summary>
            <div className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal pb-2 pt-2 space-y-4">
              <div className="flex flex-col gap-1">
                <p className="text-xs text-slate-400">Oct 28, 2023 - Pastor John</p>
                <p className="text-sm text-black dark:text-white">Called to check in. Jordan is looking for a small group and needs a ride to church. Added to support needs.</p>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-xs text-slate-400">Oct 22, 2023 - Sarah L.</p>
                <p className="text-sm text-black dark:text-white">Met Jordan after service. Seemed very engaged and excited about the message.</p>
              </div>
              <button 
                onClick={() => onNavigate(Screen.LOGS)}
                className="flex mt-4 mb-2 items-center justify-center gap-2 rounded-lg h-9 text-sm font-bold bg-primary-dark/20 text-primary-dark w-full"
              >
                <span className="material-symbols-outlined text-lg">edit</span>
                Log Interaction
              </button>
            </div>
          </details>
        </div>
      </main>
      <BottomNav activeScreen={Screen.PROFILE} onNavigate={onNavigate} />
    </div>
  );
};

export default Profile;