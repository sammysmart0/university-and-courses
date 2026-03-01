import React from 'react';

const Sidebar = ({ faculties = [], selectedFaculty, onSelectFaculty }) => {
  const displayFaculties = Array.isArray(faculties) ? faculties : [];

  const icons = {
    Science: 'science',
    Engineering: 'engineering',
    'Arts & Humanities': 'palette',
    Medicine: 'medical_services',
    'Social Sciences': 'business_center'
  };

  return (
    <aside className="w-[280px] fixed left-0 top-[65px] h-[calc(100vh-65px)] bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-6 block overflow-y-auto custom-scrollbar">
      <div className="space-y-10">
        <div>
          <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.1em] mb-5">Faculties</h3>
          <div className="space-y-1.5">
            {displayFaculties.map((faculty, index) => (
              <button
                key={faculty.id}
                onClick={() => onSelectFaculty && onSelectFaculty(faculty)}
                type="button"
                className={`w-full flex items-center gap-3.5 px-4 py-2.5 rounded-xl transition-all text-sm group ${selectedFaculty?.id === faculty.id || (!selectedFaculty && index === 0)
                  ? 'bg-blue-600/10 text-blue-600 font-semibold shadow-sm shadow-blue-600/5'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-blue-600'
                  }`}
              >
                <span className={`material-icons text-lg ${selectedFaculty?.id === faculty.id || (!selectedFaculty && index === 0) ? 'text-blue-600' : 'text-slate-400 group-hover:text-blue-600'
                  }`}>
                  {icons[faculty.name] || 'layers'}
                </span>
                {faculty.name}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.1em] mb-5">Level</h3>
          <div className="space-y-3.5 ml-1">
            <label className="flex items-center gap-3 cursor-pointer group">
              <input
                type="radio"
                name="level"
                defaultChecked
                className="w-4 h-4 border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-600 focus:ring-offset-0 bg-transparent"
              />
              <span className="text-[13px] text-slate-600 dark:text-slate-300 font-medium group-hover:text-blue-600 transition-colors">Undergraduate</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer group">
              <input
                type="radio"
                name="level"
                className="w-4 h-4 border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-600 focus:ring-offset-0 bg-transparent"
              />
              <span className="text-[13px] text-slate-600 dark:text-slate-300 font-medium group-hover:text-blue-600 transition-colors">Postgraduate</span>
            </label>
          </div>
        </div>

        <div className="pt-4">
          <div className="p-4.5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2.5">Current Data Source</p>
            <div className="relative">
              <select className="w-full appearance-none bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600/20">
                <option>/api/faculties/?format=api</option>
                <option>Local Mock Data</option>
              </select>
              <span className="material-icons absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none">unfold_more</span>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[9px] text-green-500 font-bold uppercase tracking-tight">
                <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse"></span>
                API Online
              </span>
              <span className="text-[10px] text-slate-400 font-medium">v1.2.4</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
