import React, { useState } from 'react';
import { 
  HeartPulse, 
  Stethoscope, 
  FileText, 
  ArrowRight, 
  CheckCircle2, 
  X, 
  Briefcase,
  Building
} from 'lucide-react';

export default function ProgramStudi({ isDarkMode, lang, t }) {
  const [filter, setFilter] = useState('all');
  const [selectedProdi, setSelectedProdi] = useState(null);

  const p = t.prodi;
  const icons = [Building, HeartPulse, Stethoscope, FileText];

  const prodiList = p.items.map((item, idx) => ({
    ...item,
    icon: icons[idx],
    category: idx % 2 === 0 ? 'sarjana' : 'diploma',
    isUnggul: idx === 0
  }));

  const filteredProdi = filter === 'all' 
    ? prodiList 
    : prodiList.filter(item => item.category === filter);

  return (
    <section id="prodi" className={`py-16 relative transition-colors ${isDarkMode ? 'bg-[#001f42]' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-8">
          <span className="px-2.5 py-1 rounded bg-[#003265] text-[#c69214] text-xs font-extrabold uppercase tracking-wider mb-2 inline-block">
            {p.badge}
          </span>
          <h2 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            {p.title}
          </h2>
          <div className="utokyo-heading-line" />

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 mt-4">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                filter === 'all'
                  ? 'bg-[#003265] text-[#c69214] border border-[#c69214]'
                  : (isDarkMode ? 'bg-[#00264d] text-slate-300 hover:text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 shadow-sm')
              }`}
            >
              {p.all}
            </button>
            <button
              onClick={() => setFilter('sarjana')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                filter === 'sarjana'
                  ? 'bg-[#003265] text-[#c69214] border border-[#c69214]'
                  : (isDarkMode ? 'bg-[#00264d] text-slate-300 hover:text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 shadow-sm')
              }`}
            >
              {p.sarjana}
            </button>
            <button
              onClick={() => setFilter('diploma')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                filter === 'diploma'
                  ? 'bg-[#003265] text-[#c69214] border border-[#c69214]'
                  : (isDarkMode ? 'bg-[#00264d] text-slate-300 hover:text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 shadow-sm')
              }`}
            >
              {p.diploma}
            </button>
          </div>
        </div>

        {/* Academic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProdi.map((prodi) => {
            const IconComponent = prodi.icon;
            return (
              <div
                key={prodi.id}
                className={`utokyo-card rounded-xl border p-5 flex flex-col justify-between ${
                  prodi.isUnggul ? 'border-amber-500/60 ring-1 ring-amber-500/30' : ''
                } ${
                  isDarkMode 
                    ? 'bg-[#00264d] border-blue-900/60 hover:border-[#c69214] text-white' 
                    : 'bg-white border-slate-200 hover:border-[#003265] text-slate-900 shadow-sm'
                }`}
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#003265] text-[#c69214] flex items-center justify-center font-bold">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    {prodi.isUnggul ? (
                      <span className="px-2.5 py-0.5 rounded bg-[#c69214] text-slate-950 text-[10px] font-extrabold">
                        🏆 UNGGUL
                      </span>
                    ) : (
                      <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${
                        isDarkMode ? 'bg-blue-900/40 text-blue-300' : 'bg-blue-100 text-blue-900'
                      }`}>
                        {prodi.accreditation.split('(')[0]}
                      </span>
                    )}
                  </div>

                  <h3 className={`text-base font-bold mb-1 transition-colors leading-snug ${
                    isDarkMode ? 'hover:text-[#c69214]' : 'hover:text-[#003265]'
                  }`}>
                    {prodi.title}
                  </h3>
                  <p className={`text-xs font-bold mb-3 ${
                    isDarkMode ? 'text-[#c69214]' : 'text-[#003265]'
                  }`}>{prodi.degree}</p>

                  <p className={`text-xs leading-relaxed mb-4 line-clamp-3 ${
                    isDarkMode ? 'text-slate-300' : 'text-slate-600 font-medium'
                  }`}>
                    {prodi.desc}
                  </p>

                  <div className={`space-y-1.5 mb-4 py-2 border-t border-b text-[11px] ${
                    isDarkMode ? 'border-blue-900/40 text-slate-300' : 'border-slate-200 text-slate-600 font-medium'
                  }`}>
                    <div className="flex justify-between">
                      <span>{p.durationLabel}</span>
                      <span className={`font-semibold ${isDarkMode ? 'text-slate-200' : 'text-slate-900'}`}>{prodi.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{p.creditsLabel}</span>
                      <span className={`font-semibold ${isDarkMode ? 'text-slate-200' : 'text-slate-900'}`}>{prodi.credits}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-2">
                  <button
                    onClick={() => setSelectedProdi(prodi)}
                    className="flex-1 py-2 rounded-lg bg-[#003265] hover:bg-blue-900 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1"
                  >
                    <span>{p.viewCurriculum}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href="#pmb"
                    className="px-3 py-2 rounded-lg bg-[#c69214] hover:bg-amber-600 text-slate-950 font-bold text-xs transition-colors"
                  >
                    {p.applyBtn}
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Modal Detail */}
      {selectedProdi && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className={`w-full max-w-2xl rounded-2xl p-6 sm:p-8 shadow-2xl border relative my-8 ${
            isDarkMode ? 'bg-[#001f42] border-blue-900 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <button
              onClick={() => setSelectedProdi(null)}
              className="absolute top-6 right-6 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-[#003265] text-[#c69214] flex items-center justify-center font-bold">
                <selectedProdi.icon className="w-6 h-6" />
              </div>
              <div>
                <span className="px-2.5 py-0.5 rounded text-xs font-bold bg-[#c69214] text-slate-950">
                  {selectedProdi.accreditation}
                </span>
                <h3 className="text-xl font-bold mt-1">{selectedProdi.title}</h3>
                <p className="text-xs text-[#c69214] font-bold">{selectedProdi.degree}</p>
              </div>
            </div>

            <div className="space-y-5 text-xs sm:text-sm">
              <div>
                <h4 className="font-bold text-[#c69214] mb-1 uppercase tracking-wider">{p.descOverview}</h4>
                <p className={`leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>{selectedProdi.desc}</p>
              </div>

              <div>
                <h4 className="font-bold text-amber-400 mb-2 flex items-center gap-2 uppercase tracking-wider">
                  <Briefcase className="w-4 h-4" /> {p.careerTitle}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedProdi.careers.map((career, idx) => (
                    <div key={idx} className={`p-2.5 rounded-lg border text-xs flex items-center gap-2 ${
                      isDarkMode ? 'bg-slate-900/60 border-blue-900/40 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}>
                      <CheckCircle2 className="w-4 h-4 text-[#c69214] flex-shrink-0" />
                      <span>{career}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-blue-900/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  {p.creditsLabel} <strong className={isDarkMode ? 'text-white' : 'text-slate-900'}>{selectedProdi.credits}</strong> • {p.durationLabel} <strong className={isDarkMode ? 'text-white' : 'text-slate-900'}>{selectedProdi.duration}</strong>
                </div>
                <a
                  href="#pmb"
                  onClick={() => setSelectedProdi(null)}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#c69214] hover:bg-amber-600 text-slate-950 font-bold text-xs text-center shadow-lg"
                >
                  {p.applyModalBtn}
                </a>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
