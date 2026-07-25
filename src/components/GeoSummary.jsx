import React from 'react';
import { 
  Building2, 
  Award, 
  ArrowRight, 
  Users, 
  ShieldCheck 
} from 'lucide-react';

export default function GeoSummary({ isDarkMode, lang, t }) {
  const w = t.why;
  const icons = [Building2, Award, Users, ShieldCheck];

  return (
    <section id="why-stikes" className={`py-16 relative border-y border-blue-900/30 transition-colors ${
      isDarkMode ? 'bg-[#030f26]' : 'bg-[#f7f9fc]'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8">
          <span className="px-2.5 py-1 rounded bg-[#003265] text-[#c69214] text-xs font-extrabold uppercase tracking-wider mb-2 inline-block">
            {w.badge}
          </span>
          <h2 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            {w.title}
          </h2>
          <div className="utokyo-heading-line" />
        </div>

        {/* 4-Column Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {w.items.map((item, idx) => {
            const IconComponent = icons[idx];
            return (
              <a
                key={idx}
                href={['#fasilitas', '#prodi', '#profil', '#sisfo'][idx]}
                className={`utokyo-card p-6 rounded-xl border flex flex-col justify-between group ${
                  isDarkMode 
                    ? 'bg-[#001f42] border-blue-900/60 text-white hover:border-[#c69214]' 
                    : 'bg-white border-slate-200 text-slate-900 hover:border-[#003265] shadow-sm'
                }`}
              >
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#003265] text-[#c69214] flex items-center justify-center font-bold">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className={`text-[10px] font-extrabold uppercase tracking-wider ${
                      isDarkMode ? 'text-amber-400' : 'text-[#b0810f]'
                    }`}>
                      {item.tag}
                    </span>
                  </div>

                  <h3 className={`text-base font-bold mb-2 transition-colors leading-snug ${
                    isDarkMode ? 'group-hover:text-[#c69214]' : 'group-hover:text-[#003265]'
                  }`}>
                    {item.title}
                  </h3>

                  <p className={`text-xs leading-relaxed mb-6 ${
                    isDarkMode ? 'text-slate-300' : 'text-slate-600 font-medium'
                  }`}>
                    {item.desc}
                  </p>
                </div>

                <div className={`pt-3 border-t flex items-center justify-between text-xs font-bold ${
                  isDarkMode ? 'border-blue-900/40 text-amber-400' : 'border-slate-200 text-[#003265]'
                }`}>
                  <span>{w.learnMore}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </a>
            );
          })}
        </div>

      </div>
    </section>
  );
}
