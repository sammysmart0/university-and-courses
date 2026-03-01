import React from 'react';

const Navbar = ({ toggleDarkMode, isDarkMode, searchTerm, setSearchTerm }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-6 py-3">
      <div className="max-w-[1600px] mx-auto flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer">
          <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-600/30 ring-2 ring-blue-500/10">
            <span className="material-icons text-white text-2xl">school</span>
          </div>
          <span className="text-xl font-extrabold tracking-tight text-slate-800 dark:text-white">
            EduStream <span className="text-blue-600">Catalog</span>
          </span>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-2xl mx-12 hidden md:block">
          <div className="relative group">
            <span className="material-icons absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors text-xl">
              search
            </span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-2.5 bg-slate-100 dark:bg-slate-800/50 border-none focus:ring-2 focus:ring-blue-600/30 rounded-xl text-sm transition-all placeholder:text-slate-500 dark:text-slate-200"
              placeholder="Search for courses, faculties, or codes..."
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-6">
          <button
            onClick={toggleDarkMode}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-500 transition-all border border-slate-200 dark:border-slate-700"
          >
            <span className="material-icons text-xl">
              {isDarkMode ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          <div className="h-10 w-10 rounded-xl bg-slate-200 dark:bg-slate-800 flex items-center justify-center overflow-hidden border-2 border-slate-100 dark:border-slate-800 hover:border-blue-600 transition-all cursor-pointer shadow-sm">
            <img
              alt="User avatar"
              src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100"
              className="object-cover h-full w-full"
            />
          </div>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
