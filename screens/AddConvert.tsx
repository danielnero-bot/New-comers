import React from 'react';

interface AddConvertProps {
  onBack: () => void;
}

const AddConvert: React.FC<AddConvertProps> = ({ onBack }) => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col">
      {/* Top App Bar */}
      <header className="sticky top-0 z-10 flex h-16 items-center border-b border-border-light/50 dark:border-border-dark/50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm px-4">
        <button onClick={onBack} className="flex size-10 items-center justify-center text-text-light dark:text-text-dark hover:bg-gray-200 dark:hover:bg-gray-800 rounded-full transition-colors">
          <span className="material-symbols-outlined text-2xl">arrow_back</span>
        </button>
        <h1 className="flex-1 text-center text-lg font-semibold text-text-light dark:text-text-dark pr-10">Add New Convert</h1>
      </header>

      {/* Form Content */}
      <main className="flex-1 px-4 py-6 max-w-lg mx-auto w-full">
        <div className="flex flex-col gap-6">
          {/* Full Name */}
          <label className="flex flex-col gap-2">
            <p className="text-sm font-medium text-text-light dark:text-text-dark">Full Name</p>
            <input
              className="form-input flex w-full rounded-lg border border-border-light dark:border-border-dark bg-input-light dark:bg-input-dark p-3 text-base text-text-light dark:text-text-dark placeholder:text-placeholder-light dark:placeholder:text-placeholder-dark focus:border-primary focus:ring-primary focus:outline-none focus:ring-1"
              placeholder="Enter full name"
              type="text"
            />
          </label>
          {/* Phone Number */}
          <label className="flex flex-col gap-2">
            <p className="text-sm font-medium text-text-light dark:text-text-dark">Phone Number</p>
            <input
              className="form-input flex w-full rounded-lg border border-border-light dark:border-border-dark bg-input-light dark:bg-input-dark p-3 text-base text-text-light dark:text-text-dark placeholder:text-placeholder-light dark:placeholder:text-placeholder-dark focus:border-primary focus:ring-primary focus:outline-none focus:ring-1"
              placeholder="Enter phone number"
              type="tel"
            />
          </label>
          {/* Email Address */}
          <label className="flex flex-col gap-2">
            <p className="text-sm font-medium text-text-light dark:text-text-dark">
              Email Address <span className="text-placeholder-light dark:text-placeholder-dark">(Optional)</span>
            </p>
            <input
              className="form-input flex w-full rounded-lg border border-border-light dark:border-border-dark bg-input-light dark:bg-input-dark p-3 text-base text-text-light dark:text-text-dark placeholder:text-placeholder-light dark:placeholder:text-placeholder-dark focus:border-primary focus:ring-primary focus:outline-none focus:ring-1"
              placeholder="Enter email address"
              type="email"
            />
          </label>
          {/* Location / Address */}
          <label className="flex flex-col gap-2">
            <p className="text-sm font-medium text-text-light dark:text-text-dark">Location / Address</p>
            <input
              className="form-input flex w-full rounded-lg border border-border-light dark:border-border-dark bg-input-light dark:bg-input-dark p-3 text-base text-text-light dark:text-text-dark placeholder:text-placeholder-light dark:placeholder:text-placeholder-dark focus:border-primary focus:ring-primary focus:outline-none focus:ring-1"
              placeholder="Enter location or address"
              type="text"
            />
          </label>
          {/* First Contact Date */}
          <label className="flex flex-col gap-2">
            <p className="text-sm font-medium text-text-light dark:text-text-dark">First Contact Date</p>
            <div className="relative">
              <input
                className="form-input flex w-full rounded-lg border border-border-light dark:border-border-dark bg-input-light dark:bg-input-dark p-3 text-base text-text-light dark:text-text-dark placeholder:text-placeholder-light dark:placeholder:text-placeholder-dark focus:border-primary focus:ring-primary focus:outline-none focus:ring-1 pr-10"
                placeholder="Select date"
                type="date"
              />
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                <span className="material-symbols-outlined text-accent">calendar_today</span>
              </div>
            </div>
          </label>
          {/* Notes */}
          <label className="flex flex-col gap-2">
            <p className="text-sm font-medium text-text-light dark:text-text-dark">Notes</p>
            <textarea
              className="form-textarea flex w-full resize-none rounded-lg border border-border-light dark:border-border-dark bg-input-light dark:bg-input-dark p-3 text-base text-text-light dark:text-text-dark placeholder:text-placeholder-light dark:placeholder:text-placeholder-dark focus:border-primary focus:ring-primary focus:outline-none focus:ring-1"
              placeholder="e.g., Prayer requests, key conversation points..."
              rows={4}
            ></textarea>
          </label>
        </div>
      </main>
      {/* Bottom Action Bar */}
      <footer className="sticky bottom-0 bg-background-light dark:bg-background-dark p-4 border-t border-border-light/50 dark:border-border-dark/50 max-w-lg mx-auto w-full">
        <button className="flex h-12 w-full items-center justify-center rounded-lg bg-[#3A7CA5] px-6 text-base font-semibold text-white transition-colors hover:bg-[#3A7CA5]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A7CA5] focus-visible:ring-offset-2">
          Save Details
        </button>
      </footer>
    </div>
  );
};

export default AddConvert;