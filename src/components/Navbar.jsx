import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  Menu, 
  X, 
  Search, 
  Sun, 
  Moon, 
  UserCheck, 
  ExternalLink, 
  Heart 
} from 'lucide-react';

export default function Navbar({ isDarkMode, setIsDarkMode, onOpenAbout, lang, setLang, t }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const n = t.nav;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navMenuItems = [
    { name: n.about, href: '#profil', onClick: (e) => { e.preventDefault(); onOpenAbout(); } },
    { name: n.academics, href: '#prodi' },
    { name: n.whyStikes, href: '#why-stikes' },
    { name: n.research, href: '#sisfo' },
    { name: n.prospective, href: '#pmb' },
    { name: n.focus, href: '#berita' },
  ];

  return (
    <>
      {/* 1. Top Utility Header - UTokyo Style (#001f42 Dark Navy) */}
      <nav className="bg-[#001f42] text-white text-xs py-1.5 px-4 z-50 relative border-b border-blue-900/40">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          
          {/* Language Selector (🇮🇩 ID | 🇬🇧 EN) */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 font-medium">
              <button 
                onClick={() => setLang('ID')} 
                className={`px-2.5 py-0.5 rounded text-[11px] font-bold transition-colors ${lang === 'ID' ? 'bg-[#c69214] text-slate-950 shadow-sm' : 'text-slate-300 hover:text-white'}`}
                title="Bahasa Indonesia"
              >
                🇮🇩 ID
              </button>
              <span className="text-slate-600">|</span>
              <button 
                onClick={() => setLang('EN')} 
                className={`px-2.5 py-0.5 rounded text-[11px] font-bold transition-colors ${lang === 'EN' ? 'bg-[#c69214] text-slate-950 shadow-sm' : 'text-slate-300 hover:text-white'}`}
                title="English"
              >
                🇬🇧 EN
              </button>
            </div>

            <span className="hidden md:inline text-slate-600">•</span>
            
            {/* Utility Links */}
            <div className="hidden md:flex items-center gap-4 text-slate-300 font-medium text-[11px]">
              <a href="https://stipaba.ac.id" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors flex items-center gap-1">
                <Heart className="w-3 h-3 text-rose-400 fill-rose-400" />
                <span>{n.giving}</span>
              </a>
              <a href="#kontak" className="hover:text-white transition-colors">{n.access}</a>
              <a href="#kontak" className="hover:text-white transition-colors">{n.contact}</a>
            </div>
          </div>

          {/* Quick Audience Navigation & Search */}
          <div className="flex items-center gap-3">
            <a 
              href="#pmb" 
              className="bg-[#c69214] hover:bg-amber-600 text-slate-950 font-bold text-[11px] px-3 py-1 rounded transition-colors flex items-center gap-1 shadow-sm"
            >
              <UserCheck className="w-3 h-3" />
              <span>{n.admissionsBtn}</span>
            </a>

            <span className="text-slate-600 hidden sm:inline">•</span>

            {/* Search Trigger */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-1 px-2 text-slate-200 hover:text-white hover:bg-blue-900/50 rounded flex items-center gap-1 text-[11px] transition-colors"
              title={n.search}
            >
              <Search className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">{n.search}</span>
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-1 text-amber-400 hover:text-amber-300 rounded transition-colors"
              title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDarkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5 text-slate-300" />}
            </button>
          </div>
        </div>
      </nav>

      {/* 2. Main Branding Header Bar (UTokyo Imperial Blue #003265) */}
      <header className={`sticky top-0 z-40 transition-all duration-300 border-b ${
        isScrolled 
          ? (isDarkMode 
              ? 'bg-[#001c38]/95 backdrop-blur-md shadow-xl border-blue-900/50 py-2.5' 
              : 'bg-[#003265] text-white shadow-md border-blue-900/40 py-2.5')
          : (isDarkMode 
              ? 'bg-[#00264d]/90 backdrop-blur-sm border-blue-900/30 py-3 text-white' 
              : 'bg-[#003265] text-white py-3 border-blue-900/30')
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* UTokyo Style Institution Emblem & Title */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-xl bg-white p-1 shadow-md flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
              <img 
                src="https://stipaba.ac.id/wp-content/uploads/2023/08/logo_STIKES-removebg-preview-1-150x150.png" 
                alt="Logo STIKES Panca Bhakti"
                className="w-full h-full object-contain"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.style.display = 'none';
                }}
              />
            </div>
            <div>
              <h1 className="font-extrabold text-sm sm:text-base md:text-lg tracking-tight leading-tight uppercase font-sans text-white">
                THE UNIVERSITY OF HEALTH SCIENCES
              </h1>
              <div className="text-[11px] font-bold text-amber-400 tracking-wider uppercase">
                STIKES PANCA BHAKTI PONTIANAK
              </div>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-5 text-xs font-bold uppercase tracking-wider">
            {navMenuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={item.onClick}
                className="text-slate-100 hover:text-amber-400 py-1 transition-colors border-b-2 border-transparent hover:border-amber-400"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* UTokyo Style Menu Drawer Trigger */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMegaMenuOpen(!isMegaMenuOpen)}
              className={`p-2.5 rounded-lg font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 transition-all ${
                isMegaMenuOpen 
                  ? 'bg-[#c69214] text-slate-950' 
                  : 'bg-[#001f42] hover:bg-[#c69214] hover:text-slate-950 text-white'
              }`}
              title="Toggle Navigation Menu"
            >
              {isMegaMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5 text-amber-400" />}
              <span className="hidden sm:inline">{n.menu}</span>
            </button>
          </div>

        </div>
      </header>

      {/* 3. UTokyo Style Full-width Mega Overlay Menu */}
      {isMegaMenuOpen && (
        <div className="fixed inset-0 z-50 top-[108px] bg-[#001f42]/95 backdrop-blur-lg text-white overflow-y-auto border-t border-amber-500/30 animate-fadeIn">
          <div className="max-w-7xl mx-auto px-6 py-10">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-6 mb-8 border-b border-blue-900/60 gap-4">
              <div>
                <h2 className="text-2xl font-extrabold text-amber-400 flex items-center gap-2 font-sans">
                  <Building2 className="w-6 h-6 text-blue-400" />
                  {n.portalTitle}
                </h2>
                <p className="text-xs text-slate-300 mt-1">{n.portalSubtitle}</p>
              </div>

              <div className="flex items-center gap-3">
                {/* Language Selector inside Mega Menu */}
                <div className="flex items-center gap-1.5 p-1 rounded-lg bg-slate-900 border border-blue-800">
                  <button 
                    onClick={() => setLang('ID')} 
                    className={`px-3 py-1 rounded text-xs font-bold transition-colors ${lang === 'ID' ? 'bg-[#c69214] text-slate-950 shadow-sm' : 'text-slate-300 hover:text-white'}`}
                  >
                    🇮🇩 ID (Indonesia)
                  </button>
                  <button 
                    onClick={() => setLang('EN')} 
                    className={`px-3 py-1 rounded text-xs font-bold transition-colors ${lang === 'EN' ? 'bg-[#c69214] text-slate-950 shadow-sm' : 'text-slate-300 hover:text-white'}`}
                  >
                    🇬🇧 EN (English)
                  </button>
                </div>

                <button 
                  onClick={() => setIsMegaMenuOpen(false)}
                  className="p-2 rounded-full bg-slate-800 hover:bg-[#c69214] hover:text-slate-950 text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-xs">
              
              {/* Column 1: About UTokyo / STIKES */}
              <div className="bg-slate-900/60 p-5 rounded-xl border border-blue-800/40">
                <h3 className="text-sm font-bold text-amber-400 mb-3 uppercase tracking-wider pb-2 border-b border-amber-400/30">
                  {n.colAbout}
                </h3>
                <ul className="space-y-2 text-slate-300">
                  <li><a href="#profil" onClick={(e) => { e.preventDefault(); setIsMegaMenuOpen(false); onOpenAbout(); }} className="hover:text-amber-400">Office of the President</a></li>
                  <li><a href="#profil" onClick={(e) => { e.preventDefault(); setIsMegaMenuOpen(false); onOpenAbout(); }} className="hover:text-amber-400">Mission and Vision</a></li>
                  <li><a href="#profil" onClick={(e) => { e.preventDefault(); setIsMegaMenuOpen(false); onOpenAbout(); }} className="hover:text-amber-400">History & Accreditation UNGGUL</a></li>
                  <li><a href="#profil" onClick={(e) => { e.preventDefault(); setIsMegaMenuOpen(false); onOpenAbout(); }} className="hover:text-amber-400">Facts and Figures</a></li>
                  <li><a href="#kontak" onClick={() => setIsMegaMenuOpen(false)} className="hover:text-amber-400">Access and Campus Maps</a></li>
                </ul>
              </div>

              {/* Column 2: Academics & Faculties */}
              <div className="bg-slate-900/60 p-5 rounded-xl border border-blue-800/40">
                <h3 className="text-sm font-bold text-amber-400 mb-3 uppercase tracking-wider pb-2 border-b border-amber-400/30">
                  {n.colAcademics}
                </h3>
                <ul className="space-y-2 text-slate-300">
                  <li><a href="#prodi" onClick={() => setIsMegaMenuOpen(false)} className="hover:text-amber-400">S1 Administrasi Kesehatan (UNGGUL)</a></li>
                  <li><a href="#prodi" onClick={() => setIsMegaMenuOpen(false)} className="hover:text-amber-400">D3 Kebidanan (Baik Sekali)</a></li>
                  <li><a href="#prodi" onClick={() => setIsMegaMenuOpen(false)} className="hover:text-amber-400">S1 Keperawatan & Profesi Ners</a></li>
                  <li><a href="#prodi" onClick={() => setIsMegaMenuOpen(false)} className="hover:text-amber-400">D3 Rekam Medis & Infokes (RMIK)</a></li>
                </ul>
              </div>

              {/* Column 3: Admissions & Prospective Students */}
              <div className="bg-slate-900/60 p-5 rounded-xl border border-blue-800/40">
                <h3 className="text-sm font-bold text-amber-400 mb-3 uppercase tracking-wider pb-2 border-b border-amber-400/30">
                  {n.colProspective}
                </h3>
                <ul className="space-y-2 text-slate-300">
                  <li><a href="#pmb" onClick={() => setIsMegaMenuOpen(false)} className="hover:text-amber-400">Why STIKES Panca Bhakti?</a></li>
                  <li><a href="#pmb" onClick={() => setIsMegaMenuOpen(false)} className="hover:text-amber-400">Undergraduate & Diploma Admission</a></li>
                  <li><a href="#pmb" onClick={() => setIsMegaMenuOpen(false)} className="hover:text-amber-400">Tuition & KIP-Kuliah Scholarships</a></li>
                  <li><a href="#pmb" onClick={() => setIsMegaMenuOpen(false)} className="hover:text-amber-400 font-semibold text-emerald-400">Apply PMB Online 2026</a></li>
                </ul>
              </div>

              {/* Column 4: Research & Digital Services */}
              <div className="bg-slate-900/60 p-5 rounded-xl border border-blue-800/40">
                <h3 className="text-sm font-bold text-amber-400 mb-3 uppercase tracking-wider pb-2 border-b border-amber-400/30">
                  {n.colResearch}
                </h3>
                <ul className="space-y-2 text-slate-300">
                  <li><a href="http://siakad.stipaba.ac.id" target="_blank" rel="noreferrer" className="hover:text-amber-400 flex items-center justify-between"><span>🎓 Siakad Terpadu</span> <ExternalLink className="w-3 h-3 opacity-60" /></a></li>
                  <li><a href="http://jurnal.stipaba.ac.id" target="_blank" rel="noreferrer" className="hover:text-amber-400 flex items-center justify-between"><span>📚 Jurnal JASIKES (OJS)</span> <ExternalLink className="w-3 h-3 opacity-60" /></a></li>
                  <li><a href="http://library.stipaba.ac.id" target="_blank" rel="noreferrer" className="hover:text-amber-400 flex items-center justify-between"><span>💻 E-Library OPAC</span> <ExternalLink className="w-3 h-3 opacity-60" /></a></li>
                  <li><a href="http://lppm.stipaba.ac.id" target="_blank" rel="noreferrer" className="hover:text-amber-400 flex items-center justify-between"><span>🛡️ LPPM & Research</span> <ExternalLink className="w-3 h-3 opacity-60" /></a></li>
                  <li><a href="http://alumni.stipaba.ac.id" target="_blank" rel="noreferrer" className="hover:text-amber-400 flex items-center justify-between"><span>🎓 Tracer Study Alumni</span> <ExternalLink className="w-3 h-3 opacity-60" /></a></li>
                </ul>
              </div>

            </div>

            {/* Bottom Footer Bar inside Mega Menu */}
            <div className="mt-8 pt-6 border-t border-blue-900/60 flex flex-wrap justify-between items-center text-xs text-slate-400 gap-4">
              <div>📍 Jln. Arteri Supadio / A.Yani II, Kubu Raya - Pontianak, Kalimantan Barat</div>
              <div className="flex gap-4">
                <span>📞 WA PMB: 0823 5013 1717</span>
                <span>📧 stikespancabhaktipontianak@gmail.com</span>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 4. Search Modal Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-center pt-24 px-4">
          <div className={`w-full max-w-2xl rounded-2xl p-6 shadow-2xl border ${
            isDarkMode ? 'bg-[#001f42] border-blue-900 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-blue-500/20">
              <h3 className="text-lg font-bold flex items-center gap-2 font-sans">
                <Search className="w-5 h-5 text-[#c69214]" />
                {n.search} STIKES Information
              </h3>
              <button onClick={() => setIsSearchOpen(false)} className="p-1 text-slate-400 hover:text-amber-400">
                <X className="w-5 h-5" />
              </button>
            </div>
            <input
              type="text"
              placeholder={n.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full px-4 py-3.5 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#c69214] ${
                isDarkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
              }`}
              autoFocus
            />
            <div className="mt-4 flex flex-wrap gap-2 text-xs items-center">
              <span className="text-slate-400 font-semibold">{n.popularSearch}</span>
              <a href="#prodi" onClick={() => setIsSearchOpen(false)} className="px-3 py-1 rounded-md bg-blue-900/30 text-blue-300 hover:bg-[#c69214] hover:text-slate-950 transition-colors">S1 Administrasi Kesehatan</a>
              <a href="#prodi" onClick={() => setIsSearchOpen(false)} className="px-3 py-1 rounded-md bg-blue-900/30 text-blue-300 hover:bg-[#c69214] hover:text-slate-950 transition-colors">D3 Kebidanan</a>
              <a href="#pmb" onClick={() => setIsSearchOpen(false)} className="px-3 py-1 rounded-md bg-amber-500/20 text-amber-300 hover:bg-[#c69214] hover:text-slate-950 transition-colors">KIP-Kuliah Scholarship</a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
