import { motion } from 'framer-motion';
import { Play, BookOpen, Clock, ChevronRight, Search, FlaskConical, Atom, Microscope, Zap } from 'lucide-react';
import { useState } from 'react';

const chapters = [
  { id: 1, title: "Chemical Bonding", category: "Inorganic", length: "2h 45m", icon: <Atom /> },
  { id: 2, title: "Gaseous State", category: "Physical", length: "1h 30m", icon: <Microscope /> },
  { id: 3, title: "GOC (General Organic Chemistry)", category: "Organic", length: "4h 15m", icon: <FlaskConical /> },
  { id: 4, title: "Thermodynamics", category: "Physical", length: "3h 10m", icon: <Zap /> },
  { id: 5, title: "Hydrocarbons", category: "Organic", length: "2h 55m", icon: <FlaskConical /> },
  { id: 6, title: "Solid State", category: "Physical", length: "1h 50m", icon: <Microscope /> },
  { id: 7, title: "P-Block Elements", category: "Inorganic", length: "5h 20m", icon: <Atom /> },
  { id: 8, title: "Alcohols, Phenols & Ethers", category: "Organic", length: "3h 40m", icon: <FlaskConical /> },
  { id: 9, title: "Atomic Structure", category: "Physical", length: "2h 15m", icon: <Atom /> },
  { id: 10, title: "Periodic Table", category: "Inorganic", length: "1h 45m", icon: <BookOpen /> },
  { id: 11, title: "Solutions", category: "Physical", length: "2h 30m", icon: <FlaskConical /> },
  { id: 12, title: "Electrochemistry", category: "Physical", length: "3h 45m", icon: <Zap /> },
  { id: 13, title: "Haloalkanes & Haloarenes", category: "Organic", length: "2h 20m", icon: <FlaskConical /> },
  { id: 14, title: "Co-ordination Compounds", category: "Inorganic", length: "4h 05m", icon: <Atom /> },
  { id: 15, title: "Biomolecules", category: "Organic", length: "2h 10m", icon: <Microscope /> },
  { id: 16, title: "Redox Reactions", category: "Physical", length: "1h 40m", icon: <Zap /> },
  { id: 17, title: "Equilibrium", category: "Physical", length: "4h 50m", icon: <FlaskConical /> },
  { id: 18, title: "D & F Block Elements", category: "Inorganic", length: "2h 15m", icon: <Atom /> },
  { id: 19, title: "Polymers", category: "Organic", length: "1h 20m", icon: <FlaskConical /> },
];

export default function Study() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredChapters = chapters.filter(chapter => {
    const matchesFilter = activeFilter === 'All' || chapter.category === activeFilter;
    const matchesSearch = chapter.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="pt-24 pb-20 min-h-screen bg-slate-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
            Study <span className="text-blue-600">Materials</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10">
            Access every chapter's live session directly from YouTube. Master your concepts at your own pace.
          </p>

          <div className="flex flex-col md:flex-row gap-6 items-center justify-center max-w-4xl mx-auto mb-16">
            <div className="relative w-full md:w-96 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
              <input
                type="text"
                placeholder="Search any chapter..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 font-bold transition-all shadow-sm"
              />
            </div>

            <div className="flex bg-white p-2 rounded-2xl border border-slate-200 shadow-sm overflow-x-auto max-w-full">
              {['All', 'Organic', 'Inorganic', 'Physical'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-6 py-2 rounded-xl font-black text-sm transition-all whitespace-nowrap ${
                    activeFilter === filter 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredChapters.map((chapter, idx) => (
            <motion.a
              key={chapter.id}
              href="https://www.youtube.com/@chemactivation"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white p-8 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all border border-slate-200 flex flex-col group"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                  {chapter.icon}
                </div>
                <div className="flex flex-col items-end">
                  <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded bg-slate-100 text-slate-500 mb-2`}>
                    {chapter.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
                    <Clock size={14} />
                    {chapter.length}
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-black text-slate-900 mb-6 group-hover:text-blue-600 transition-colors">
                {chapter.title}
              </h3>

              <div className="mt-auto flex items-center justify-between pt-6 border-t border-slate-50">
                <div className="flex items-center gap-2 text-red-600 font-black text-sm uppercase tracking-widest">
                  <Play size={16} fill="currentColor" />
                  Watch Live
                </div>
                <ChevronRight className="text-slate-300 group-hover:text-blue-600 transform group-hover:translate-x-1 transition-all" size={20} />
              </div>
            </motion.a>
          ))}
        </div>

        {filteredChapters.length === 0 && (
          <div className="text-center py-24">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <BookOpen className="text-slate-300" size={40} />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2">No chapters found</h3>
            <p className="text-slate-500">We couldn't find any chapters matching your search criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}