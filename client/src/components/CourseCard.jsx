import React from 'react';

const CourseCard = ({ selectedFaculty, searchTerm, setSearchTerm }) => {
    if (!selectedFaculty) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="text-center">
                    <div className="material-icons text-7xl text-slate-200 dark:text-slate-800 mb-6 animate-bounce">school</div>
                    <p className="text-slate-500 dark:text-slate-400 font-bold text-xl">Select a faculty to explore courses</p>
                </div>
            </div>
        );
    }

    const filteredCourses = (selectedFaculty.courses || []).filter(course =>
        course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.id.toString().includes(searchTerm)
    );

    const cardColors = [
        'bg-blue-500 shadow-blue-500/20',
        'bg-emerald-500 shadow-emerald-500/20',
        'bg-orange-500 shadow-orange-500/20',
        'bg-indigo-500 shadow-indigo-500/20',
        'bg-rose-500 shadow-rose-500/20',
        'bg-cyan-500 shadow-cyan-500/20'
    ];

    const facultyTagColors = [
        'text-blue-600 bg-blue-50 border-blue-100 dark:bg-blue-900/20 dark:border-blue-800',
        'text-emerald-600 bg-emerald-50 border-emerald-100 dark:bg-emerald-900/20 dark:border-emerald-800',
        'text-orange-600 bg-orange-50 border-orange-100 dark:bg-orange-900/20 dark:border-orange-800',
        'text-indigo-600 bg-indigo-50 border-indigo-100 dark:bg-indigo-900/20 dark:border-indigo-800',
        'text-rose-600 bg-rose-50 border-rose-100 dark:bg-rose-900/20 dark:border-rose-800',
        'text-cyan-600 bg-cyan-50 border-cyan-100 dark:bg-cyan-900/20 dark:border-cyan-800'
    ];

    const studentAvatars = [
        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=64',
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=64',
        'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&q=80&w=64',
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=64',
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=64'
    ];

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Breadcrumbs */}
            <nav className="flex items-center gap-2 text-[14px] font-bold text-slate-400">
                <span className="hover:text-blue-600 cursor-pointer transition-colors">Catalog</span>
                <span className="material-icons text-sm opacity-50">chevron_right</span>
                <span className="text-slate-600 dark:text-slate-300">Faculty of {selectedFaculty.name}</span>
            </nav>

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div className="space-y-4 max-w-2xl">
                    <h1 className="text-5xl font-black tracking-tight text-slate-900 dark:text-white lg:text-6xl">
                        {selectedFaculty.name} Faculty List
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-semibold text-lg">
                        Explore diverse courses from {selectedFaculty.name.toLowerCase()} sciences to advanced computational technologies in our industry-leading faculty.
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-6 py-3.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm font-black text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-sm active:scale-95">
                        <span className="material-icons text-xl">filter_list</span>
                        Filters
                    </button>
                    <button className="flex items-center gap-2 px-6 py-3.5 bg-blue-600 text-white rounded-2xl text-sm font-black hover:bg-blue-700 transition-all shadow-2xl shadow-blue-600/30 active:scale-95 leading-none">
                        <span className="material-icons text-xl">download</span>
                        Export PDF
                    </button>
                </div>
            </div>

            {/* Course Grid */}
            {filteredCourses.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredCourses.map((course, index) => (
                        <div
                            key={course.id}
                            className="group relative bg-white dark:bg-slate-900 rounded-[32px] border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-2xl hover:shadow-blue-500/10 dark:hover:shadow-blue-500/5 transition-all duration-500 hover:-translate-y-2 flex flex-col"
                        >
                            {/* Color Strip */}
                            <div className={`h-3 shadow-sm ${cardColors[index % cardColors.length]}`} />

                            <div className="p-8 space-y-6 flex-1 flex flex-col">
                                <div className="flex justify-between items-center">
                                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border shadow-sm ${facultyTagColors[index % facultyTagColors.length]}`}>
                                        {selectedFaculty.name}
                                    </span>
                                    <span className="text-slate-200 dark:text-slate-700 text-[11px] font-black tracking-widest">
                                        ID #{course.id}
                                    </span>
                                </div>

                                <div className="space-y-3 flex-1">
                                    <h3 className="text-2xl font-black text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors leading-tight">
                                        {course.name}
                                    </h3>
                                    <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed line-clamp-3 font-semibold">
                                        Dive deep into the core principles of {course.name.toLowerCase()}, exploring advanced methodologies, real-world case studies, and industry-standard practices.
                                    </p>
                                </div>

                                <div className="pt-6 flex items-center justify-between border-t border-slate-100 dark:border-slate-800/50 mt-auto">
                                    <div className="flex -space-x-3 overflow-hidden">
                                        {[0, 1, 2, 3].map((i) => (
                                            <img
                                                key={i}
                                                className="inline-block h-10 w-10 rounded-full ring-4 ring-white dark:ring-slate-900 object-cover shadow-sm transition-transform hover:scale-110 hover:z-10 cursor-pointer"
                                                src={studentAvatars[i % studentAvatars.length]}
                                                alt={`Student ${i}`}
                                            />
                                        ))}
                                        <div className="flex items-center justify-center h-10 w-10 rounded-full bg-slate-50 dark:bg-slate-800 ring-4 ring-white dark:ring-slate-900 text-[10px] font-black text-slate-400 shadow-sm border border-slate-100 dark:border-slate-700">
                                            +42
                                        </div>
                                    </div>
                                    <button className="px-6 py-3 bg-slate-900 dark:bg-slate-800 text-white rounded-2xl text-sm font-black hover:bg-blue-600 dark:hover:bg-blue-600 transition-all active:scale-95 shadow-lg shadow-black/5">
                                        Select
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-24 px-4 text-center bg-slate-100/30 dark:bg-slate-900/30 rounded-[48px] border-4 border-dashed border-slate-200 dark:border-slate-800">
                    <span className="material-icons text-8xl text-slate-200 dark:text-slate-800 mb-6 underline decoration-blue-500/20 underline-offset-8">search_off</span>
                    <h3 className="text-3xl font-black text-slate-800 dark:text-white mb-3 tracking-tight">No courses found</h3>
                    <p className="text-slate-500 dark:text-slate-400 max-w-sm font-semibold text-lg">We couldn't find any courses matching "{searchTerm}" in this faculty.</p>
                    <button
                        onClick={() => searchTerm && setSearchTerm('')}
                        className="mt-8 px-8 py-3 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 active:scale-95"
                    >
                        Clear Search
                    </button>
                </div>
            )}

            {/* Pagination */}
            {filteredCourses.length > 0 && (
                <div className="pt-12 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-8 mt-4">
                    <p className="text-[15px] font-bold text-slate-500">
                        Showing <span className="text-slate-900 dark:text-slate-200 px-1">{filteredCourses.length}</span> of 18 courses in Faculty of {selectedFaculty.name}
                    </p>
                    <div className="flex items-center gap-4">
                        <button className="px-6 py-3 rounded-2xl text-sm font-black text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all disabled:opacity-50">
                            Previous
                        </button>
                        <div className="flex items-center gap-2.5">
                            <button className="h-11 w-11 flex items-center justify-center rounded-2xl text-sm font-black bg-blue-600 text-white shadow-2xl shadow-blue-600/40">1</button>
                            <button className="h-11 w-11 flex items-center justify-center rounded-2xl text-sm font-black text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border-2 border-slate-100 dark:border-slate-800 transition-all">2</button>
                            <button className="h-11 w-11 flex items-center justify-center rounded-2xl text-sm font-black text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border-2 border-slate-100 dark:border-slate-800 transition-all">3</button>
                        </div>
                        <button className="px-6 py-3 rounded-2xl text-sm font-black text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all border-2 border-slate-200 dark:border-slate-800 shadow-sm">
                            Next
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CourseCard;



