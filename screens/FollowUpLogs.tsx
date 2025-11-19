import React from 'react';

interface FollowUpLogsProps {
  onBack: () => void;
}

const FollowUpLogs: React.FC<FollowUpLogsProps> = ({ onBack }) => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark max-w-md mx-auto">
      {/* Top App Bar */}
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10 border-b border-slate-200 dark:border-slate-800">
        <button onClick={onBack} className="text-slate-800 dark:text-white flex size-12 shrink-0 items-center justify-start hover:bg-gray-200 dark:hover:bg-gray-800 rounded-full transition-colors pl-1">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
          Follow-Up Logs
        </h1>
        <div className="flex size-12 shrink-0 items-center"></div>
      </div>

      <div className="flex flex-col p-4 gap-4">
        {/* Accordion for New Log Form */}
        <details className="flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 group" open>
          <summary className="flex cursor-pointer items-center justify-between gap-6 p-4 select-none">
            <p className="text-slate-900 dark:text-white text-base font-medium leading-normal">Add New Call Log</p>
            <div className="text-slate-500 dark:text-slate-400 group-open:rotate-180 transition-transform">
              <span className="material-symbols-outlined">expand_more</span>
            </div>
          </summary>
          <div className="px-4 pb-4 flex flex-col gap-4">
            {/* Date & Time Field */}
            <label className="flex flex-col w-full">
              <p className="text-slate-800 dark:text-slate-200 text-sm font-medium leading-normal pb-2">Call Date & Time</p>
              <div className="flex w-full flex-1 items-stretch rounded-lg">
                <input
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:border-primary h-12 placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 rounded-r-none border-r-0 text-base font-normal leading-normal"
                  placeholder="Select date and time"
                  defaultValue="2024-07-28 10:30 AM"
                />
                <div className="text-slate-500 dark:text-slate-400 flex border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 items-center justify-center pr-3 rounded-r-lg border-l-0">
                  <span className="material-symbols-outlined !text-[20px]">calendar_today</span>
                </div>
              </div>
            </label>
            {/* Call Response Chips */}
            <div>
              <h2 className="text-slate-800 dark:text-slate-200 text-sm font-medium leading-normal pb-2">Call Response</h2>
              <div className="flex gap-2 flex-wrap">
                <button className="flex h-9 cursor-pointer shrink-0 items-center justify-center gap-x-2 rounded-full bg-[#4A90E2]/20 ring-2 ring-[#4A90E2] px-4">
                  <p className="text-[#4A90E2] text-sm font-medium leading-normal">Engaged</p>
                </button>
                <button className="flex h-9 cursor-pointer shrink-0 items-center justify-center gap-x-2 rounded-full bg-slate-200 dark:bg-slate-800 px-4">
                  <p className="text-slate-700 dark:text-slate-300 text-sm font-medium leading-normal">Hesitant</p>
                </button>
                <button className="flex h-9 cursor-pointer shrink-0 items-center justify-center gap-x-2 rounded-full bg-slate-200 dark:bg-slate-800 px-4">
                  <p className="text-slate-700 dark:text-slate-300 text-sm font-medium leading-normal">Needs Support</p>
                </button>
              </div>
            </div>
            {/* Notes Text Area */}
            <label className="flex flex-col w-full">
              <p className="text-slate-800 dark:text-slate-200 text-sm font-medium leading-normal pb-2">Notes</p>
              <textarea
                className="form-textarea flex w-full min-w-0 flex-1 resize-y overflow-hidden rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:border-primary placeholder:text-slate-400 dark:placeholder:text-slate-500 p-4 text-base font-normal leading-normal"
                placeholder="Enter conversation details..."
                rows={4}
              ></textarea>
            </label>
            {/* Save Button */}
            <button className="flex items-center justify-center w-full bg-[#4A90E2] text-white font-medium rounded-lg h-12 mt-2 hover:bg-[#357ABD] transition-colors">
              Save Log
            </button>
          </div>
        </details>
      </div>

      {/* Recent Follow-ups Section */}
      <div className="px-4 pb-4">
        <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] pb-3 pt-2">Recent Follow-Ups</h2>
        <div className="flex flex-col gap-3">
          {/* Log Card 1 */}
          <div className="flex flex-col gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div className="flex justify-between items-start">
              <div className="flex flex-col">
                <p className="text-slate-500 dark:text-slate-400 text-xs font-normal">July 25, 2024 - 3:15 PM</p>
                <p className="text-slate-400 dark:text-slate-500 text-xs font-normal pt-1">by Sarah Johnson</p>
              </div>
              <div className="flex h-6 shrink-0 items-center justify-center gap-x-2 rounded-md bg-engaged/20 px-2.5">
                <p className="text-engaged text-xs font-medium leading-normal">Engaged</p>
              </div>
            </div>
            <p className="text-slate-700 dark:text-slate-300 text-sm font-normal leading-normal pt-1">
              Had a great conversation with Jane. She's interested in joining the upcoming community picnic.
            </p>
          </div>
          {/* Log Card 2 */}
          <div className="flex flex-col gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div className="flex justify-between items-start">
              <div className="flex flex-col">
                <p className="text-slate-500 dark:text-slate-400 text-xs font-normal">July 24, 2024 - 11:00 AM</p>
                <p className="text-slate-400 dark:text-slate-500 text-xs font-normal pt-1">by Mark Chen</p>
              </div>
              <div className="flex h-6 shrink-0 items-center justify-center gap-x-2 rounded-md bg-hesitant/20 px-2.5">
                <p className="text-hesitant text-xs font-medium leading-normal">Hesitant</p>
              </div>
            </div>
            <p className="text-slate-700 dark:text-slate-300 text-sm font-normal leading-normal pt-1">
              Spoke with David. He seemed a bit reserved but was open to receiving our newsletter. Will follow up next month.
            </p>
          </div>
          {/* Log Card 3 */}
          <div className="flex flex-col gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div className="flex justify-between items-start">
              <div className="flex flex-col">
                <p className="text-slate-500 dark:text-slate-400 text-xs font-normal">July 22, 2024 - 6:45 PM</p>
                <p className="text-slate-400 dark:text-slate-500 text-xs font-normal pt-1">by Sarah Johnson</p>
              </div>
              <div className="flex h-6 shrink-0 items-center justify-center gap-x-2 rounded-md bg-needs-support/20 px-2.5">
                <p className="text-needs-support text-xs font-medium leading-normal">Needs Support</p>
              </div>
            </div>
            <p className="text-slate-700 dark:text-slate-300 text-sm font-normal leading-normal pt-1">
              Checked in with the Miller family. They are going through a tough time and requested prayer support.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FollowUpLogs;