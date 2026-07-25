import React, { useState } from 'react';
import { 
  UserCheck, 
  Sparkles, 
  Calculator, 
  CheckCircle2, 
  Send
} from 'lucide-react';

export default function PMBSection({ isDarkMode, lang, t }) {
  const [selectedProdiCalc, setSelectedProdiCalc] = useState('s1-adminkes');
  const [isKipBeasiswa, setIsKipBeasiswa] = useState(false);
  const [activeTab, setActiveTab] = useState('jalur');

  const p = t.pmb;

  const tuitionData = {
    's1-adminkes': {
      name: 'S1 Administrasi Kesehatan (Akreditasi UNGGUL)',
      sppPerSemester: 4500000,
      praktikumFee: 1500000,
      uangGedung: 3000000,
    },
    'd3-kebidanan': {
      name: 'D3 Kebidanan (Akreditasi Baik Sekali)',
      sppPerSemester: 4800000,
      praktikumFee: 1600000,
      uangGedung: 3000000,
    },
    's1-keperawatan': {
      name: 'S1 Keperawatan & Profesi Ners',
      sppPerSemester: 5500000,
      praktikumFee: 1800000,
      uangGedung: 3500000,
    },
    'd3-rmik': {
      name: 'D3 Rekam Medis & Infokes',
      sppPerSemester: 4200000,
      praktikumFee: 1400000,
      uangGedung: 2800000,
    }
  };

  const currentFees = tuitionData[selectedProdiCalc];
  const totalSemester1 = isKipBeasiswa 
    ? 0 
    : (currentFees.sppPerSemester + currentFees.praktikumFee + currentFees.uangGedung);

  const formatRupiah = (val) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <section id="pmb" className={`py-16 relative transition-colors ${isDarkMode ? 'bg-[#001f42]' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="px-2.5 py-1 rounded bg-[#c69214] text-slate-950 text-xs font-extrabold uppercase tracking-wider mb-2 inline-block">
                {p.badge}
              </span>
              <h2 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                {p.title}
              </h2>
              <div className="utokyo-heading-line" />
            </div>
            <a
              href="https://wa.me/6282350131717?text=Halo%20Admissions%20STIKES%20Panca%20Bhakti,%20saya%20ingin%20mendaftar%20PMB%202026"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-lg bg-[#c69214] hover:bg-amber-600 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-md transition-colors"
            >
              {p.applyBtn}
            </a>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 mt-4">
            <button
              onClick={() => setActiveTab('jalur')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'jalur'
                  ? 'bg-[#003265] text-[#c69214] border border-[#c69214]'
                  : (isDarkMode ? 'bg-[#00264d] text-slate-300 hover:text-white' : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200 shadow-sm')
              }`}
            >
              {p.tabRoutes}
            </button>
            <button
              onClick={() => setActiveTab('kalkulator')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'kalkulator'
                  ? 'bg-[#003265] text-[#c69214] border border-[#c69214]'
                  : (isDarkMode ? 'bg-[#00264d] text-slate-300 hover:text-white' : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200 shadow-sm')
              }`}
            >
              <Calculator className="w-3.5 h-3.5 text-amber-400" />
              <span>{p.tabCalc}</span>
            </button>
            <button
              onClick={() => setActiveTab('alur')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'alur'
                  ? 'bg-[#003265] text-[#c69214] border border-[#c69214]'
                  : (isDarkMode ? 'bg-[#00264d] text-slate-300 hover:text-white' : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200 shadow-sm')
              }`}
            >
              {p.tabGuide}
            </button>
          </div>
        </div>

        {/* Tab 1: Admission Routes */}
        {activeTab === 'jalur' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {p.routes.map((route, idx) => (
              <div 
                key={idx}
                className={`utokyo-card p-5 rounded-xl border flex flex-col justify-between ${
                  idx === 1 ? 'border-[#c69214]' : ''
                } ${
                  idx === 1
                    ? (isDarkMode ? 'bg-[#003265] text-white' : 'bg-white text-slate-900 shadow-md')
                    : (isDarkMode ? 'bg-[#00264d] border-blue-900/60 text-white' : 'bg-white border-slate-200 text-slate-900 shadow-sm')
                }`}
              >
                <div>
                  <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold inline-block mb-3 ${
                    idx === 1 ? 'bg-[#c69214] text-slate-950 font-extrabold' : (isDarkMode ? 'bg-amber-500/20 text-amber-300' : 'bg-amber-100 text-amber-900 font-bold')
                  }`}>
                    {route.badge}
                  </span>
                  <h3 className="text-lg font-bold mb-2">{route.title}</h3>
                  <p className={`text-xs mb-4 leading-relaxed ${
                    isDarkMode ? 'text-slate-300' : 'text-slate-600 font-medium'
                  }`}>
                    {route.desc}
                  </p>
                  <ul className={`space-y-2 text-xs mb-6 ${
                    isDarkMode ? 'text-slate-300' : 'text-slate-700 font-medium'
                  }`}>
                    {route.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#c69214] flex-shrink-0" /> {pt}
                      </li>
                    ))}
                  </ul>
                </div>
                <a 
                  href={`https://wa.me/6282350131717?text=Halo%20Admissions%20STIKES%20Panca%20Bhakti,%20saya%20ingin%20tanya%20${encodeURIComponent(route.title)}`} 
                  target="_blank" 
                  rel="noreferrer" 
                  className={`w-full py-2.5 rounded-lg text-xs font-bold text-center block shadow transition-colors ${
                    idx === 1 
                      ? 'bg-[#c69214] hover:bg-amber-600 text-slate-950' 
                      : (isDarkMode ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-[#003265] hover:bg-blue-900 text-white')
                  }`}
                >
                  {route.btnText}
                </a>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Tuition Calculator */}
        {activeTab === 'kalkulator' && (
          <div className={`p-6 rounded-2xl border max-w-4xl mx-auto ${
            isDarkMode ? 'bg-[#00264d] border-blue-900/60 text-white' : 'bg-white border-slate-200 text-slate-900 shadow-lg'
          }`}>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-lg bg-[#003265] text-[#c69214]">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold">{p.estTitle}</h3>
                <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>Select a degree program to estimate transparent fee structures</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold mb-2">Degree Program:</label>
                  <select
                    value={selectedProdiCalc}
                    onChange={(e) => setSelectedProdiCalc(e.target.value)}
                    className={`w-full p-2.5 rounded-lg border text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#c69214] ${
                      isDarkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  >
                    <option value="s1-adminkes">S1 Administrasi Kesehatan (Akreditasi UNGGUL)</option>
                    <option value="d3-kebidanan">D3 Kebidanan (Akreditasi Baik Sekali)</option>
                    <option value="s1-keperawatan">S1 Keperawatan & Profesi Ners</option>
                    <option value="d3-rmik">D3 Rekam Medis & Infokes</option>
                  </select>
                </div>

                <div className={`p-3 rounded-lg border flex items-center justify-between ${
                  isDarkMode ? 'bg-blue-500/10 border-blue-500/30' : 'bg-blue-50 border-blue-200'
                }`}>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <span className={`text-xs font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{p.kipCheck}</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={isKipBeasiswa}
                    onChange={(e) => setIsKipBeasiswa(e.target.checked)}
                    className="w-4 h-4 accent-[#c69214] cursor-pointer"
                  />
                </div>
              </div>

              <div className="p-5 rounded-xl bg-slate-950 border border-blue-900/40 text-white flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#c69214] mb-3">
                    {currentFees.name}
                  </h4>

                  {isKipBeasiswa ? (
                    <div className="py-6 text-center space-y-1">
                      <div className="text-2xl font-black text-amber-400">{p.freeKip}</div>
                      <p className="text-[11px] text-slate-300">{p.kipDesc}</p>
                    </div>
                  ) : (
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between text-slate-300">
                        <span>{p.sppLabel}</span>
                        <span className="font-semibold">{formatRupiah(currentFees.sppPerSemester)}</span>
                      </div>
                      <div className="flex justify-between text-slate-300">
                        <span>{p.praktikumLabel}</span>
                        <span className="font-semibold">{formatRupiah(currentFees.praktikumFee)}</span>
                      </div>
                      <div className="flex justify-between text-amber-400 font-bold pt-2 border-t border-slate-800">
                        <span>{p.totalSem1}</span>
                        <span>{formatRupiah(totalSemester1)}</span>
                      </div>
                    </div>
                  )}
                </div>

                <a
                  href="https://wa.me/6282350131717?text=Halo%20Admissions%20STIKES%20Panca%20Bhakti,%20saya%20tanya%20rincian%20biaya"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 w-full py-2.5 rounded-lg bg-[#c69214] hover:bg-amber-600 text-slate-950 font-bold text-xs text-center flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{p.contactBtn}</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Application Guidelines */}
        {activeTab === 'alur' && (
          <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-4 gap-4">
            {[
              { step: '01', title: lang === 'ID' ? 'Pendaftaran Online' : 'Online Application', desc: lang === 'ID' ? 'Isi formulir online atau di kampus' : 'Fill out online application form at portal or campus' },
              { step: '02', title: lang === 'ID' ? 'Upload Berkas & Tes' : 'Document & Exam', desc: lang === 'ID' ? 'Unggah berkas & ikuti tes CBT' : 'Upload high school transcripts & take CBT exam' },
              { step: '03', title: lang === 'ID' ? 'Tes Kesehatan' : 'Medical Checkup', desc: lang === 'ID' ? 'Pemeriksaan kesehatan & bebas buta warna' : 'Complete health examination & color-blind test' },
              { step: '04', title: lang === 'ID' ? 'Registrasi Ulang' : 'Final Enrollment', desc: lang === 'ID' ? 'Daftar ulang & seragam kesehatan' : 'Complete registration & receive official uniform' },
            ].map((s, idx) => (
              <div key={idx} className={`p-4 rounded-xl border text-center ${
                isDarkMode ? 'bg-[#00264d] border-blue-900/60 text-white' : 'bg-white border-slate-200 text-slate-900 shadow-sm'
              }`}>
                <div className="w-8 h-8 rounded-lg bg-[#003265] text-[#c69214] font-bold text-xs flex items-center justify-center mx-auto mb-2">
                  {s.step}
                </div>
                <h4 className="font-bold text-xs mb-1">{s.title}</h4>
                <p className={`text-[11px] leading-relaxed ${
                  isDarkMode ? 'text-slate-400' : 'text-slate-600 font-medium'
                }`}>{s.desc}</p>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
