import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import GeoSummary from './components/GeoSummary';
import ProgramStudi from './components/ProgramStudi';
import SubdomainsHub from './components/SubdomainsHub';
import PMBSection from './components/PMBSection';
import KemahasiswaanSection from './components/KemahasiswaanSection';
import CampusLifeNews from './components/CampusLifeNews';
import Footer from './components/Footer';
import AboutModal from './components/AboutModal';
import Chatbot from './components/Chatbot';
import SocialSidebar from './components/SocialSidebar';
import { translations } from './translations';

export default function App() {
  // Default mode: Mode Siang (Light Mode: false)
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('app_theme');
    return savedTheme !== null ? JSON.parse(savedTheme) : false;
  });

  const handleSetDarkMode = (modeVal) => {
    const nextVal = typeof modeVal === 'function' ? modeVal(isDarkMode) : modeVal;
    setIsDarkMode(nextVal);
    localStorage.setItem('app_theme', JSON.stringify(nextVal));
  };

  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('app_lang') || 'ID';
  });

  const handleSetLang = (newLang) => {
    setLang(newLang);
    localStorage.setItem('app_lang', newLang);
  };

  const t = translations[lang] || translations.ID;

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode 
        ? 'bg-[#040c1a] text-slate-100' 
        : 'bg-slate-50 text-slate-900'
    }`}>
      <Navbar 
        isDarkMode={isDarkMode} 
        setIsDarkMode={handleSetDarkMode} 
        onOpenAbout={() => setIsAboutOpen(true)}
        lang={lang}
        setLang={handleSetLang}
        t={t}
      />
      <main>
        <Hero isDarkMode={isDarkMode} lang={lang} t={t} />
        <GeoSummary isDarkMode={isDarkMode} lang={lang} t={t} />
        <ProgramStudi isDarkMode={isDarkMode} lang={lang} t={t} />
        <SubdomainsHub isDarkMode={isDarkMode} lang={lang} t={t} />
        <PMBSection isDarkMode={isDarkMode} lang={lang} t={t} />
        <KemahasiswaanSection isDarkMode={isDarkMode} lang={lang} t={t} />
        <CampusLifeNews isDarkMode={isDarkMode} lang={lang} t={t} />
      </main>
      <Footer isDarkMode={isDarkMode} lang={lang} t={t} />

      {/* Collapsible Slide Social Media Sidebar */}
      <SocialSidebar isDarkMode={isDarkMode} lang={lang} />

      {/* Interactive Information Chatbot & WA Admin Fallback */}
      <Chatbot isDarkMode={isDarkMode} lang={lang} />

      {/* Official About Modal Dialog (Visi Misi, Sambutan Ketua STIKES & Yayasan, Struktur) */}
      <AboutModal 
        isOpen={isAboutOpen} 
        onClose={() => setIsAboutOpen(false)} 
        isDarkMode={isDarkMode} 
        lang={lang}
        t={t}
      />
    </div>
  );
}
