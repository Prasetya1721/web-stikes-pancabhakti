import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  Award
} from 'lucide-react';

export default function Hero({ isDarkMode, lang, t }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const h = t.hero;
  const focusSlides = h.slides.map((s, idx) => ({
    id: idx + 1,
    ...s,
    image: [
      'https://stipaba.ac.id/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-09-at-11.46.23.jpeg',
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=80'
    ][idx],
    linkUrl: ['#profil', '#pmb', '#sisfo'][idx]
  }));

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % focusSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [focusSlides.length]);

  return (
    <section id="hero" className="relative pt-2 pb-10 overflow-hidden bg-[#001f42] text-white">
      
      {/* UTokyo Widescreen Magazine Carousel Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Label */}
        <div className="flex items-center justify-between py-2 border-b border-blue-900/60 mb-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#c69214] animate-ping" />
            <span className="font-extrabold text-amber-400 uppercase tracking-widest">{h.focusTag}</span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-slate-300 font-medium">
            <span>{h.presidentsLog}</span>
            <span>•</span>
            <a href="#berita" className="hover:text-amber-400">{h.viewAllFocus}</a>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-[#00264d] border border-blue-900/60 min-h-[420px] md:min-h-[460px] flex items-center">
          
          {focusSlides.map((slide, idx) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out flex items-center ${
                idx === currentSlide ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              {/* Background Image with Deep Gradient */}
              <img
                src={slide.image}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover object-center transform scale-105 transition-transform duration-1000"
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=80";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#001f42] via-[#001f42]/90 to-transparent md:w-3/4" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001f42] via-transparent to-transparent md:hidden" />

              {/* Banner Text Content */}
              <div className="relative z-20 max-w-2xl px-6 sm:px-10 py-10 text-white">
                
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase bg-[#c69214] text-slate-950">
                    {slide.badge}
                  </span>
                  <span className="text-[11px] text-amber-300 font-semibold">
                    {slide.category}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight mb-4 drop-shadow-md font-sans">
                  {slide.title}
                </h2>
                
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6 font-normal max-w-xl">
                  {slide.desc}
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={slide.linkUrl}
                    className="px-6 py-3 rounded-lg bg-[#c69214] hover:bg-amber-600 text-slate-950 font-bold text-xs sm:text-sm transition-all flex items-center gap-2 shadow-lg"
                  >
                    <span>{slide.linkText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#prodi"
                    className="px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm border border-white/20 backdrop-blur-md transition-all flex items-center gap-1.5"
                  >
                    <Award className="w-4 h-4 text-amber-400" />
                    <span>{h.degreeBtn}</span>
                  </a>
                </div>

              </div>
            </div>
          ))}

          {/* Prev / Next Buttons */}
          <button
            onClick={() => setCurrentSlide((prev) => (prev - 1 + focusSlides.length) % focusSlides.length)}
            className="absolute left-3 z-30 p-2 rounded-full bg-slate-950/50 hover:bg-[#c69214] hover:text-slate-950 text-white backdrop-blur-md transition-colors border border-white/10"
            title="Previous Slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % focusSlides.length)}
            className="absolute right-3 z-30 p-2 rounded-full bg-slate-950/50 hover:bg-[#c69214] hover:text-slate-950 text-white backdrop-blur-md transition-colors border border-white/10"
            title="Next Slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* UTokyo Carousel Indicator Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 bg-slate-950/50 px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-md">
            {focusSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  idx === currentSlide ? 'w-8 bg-[#c69214]' : 'w-2.5 bg-slate-400/60 hover:bg-white'
                }`}
                title={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

        </div>

        {/* UTokyo Quick Banner Link Badges */}
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          {h.quickLinks.map((ql, idx) => (
            <a key={idx} href={['#profil', '#prodi', '#pmb', '#sisfo'][idx]} className="p-3.5 rounded-xl bg-[#00264d] hover:bg-[#003265] border border-blue-900/60 flex items-center justify-between text-slate-200 transition-colors group">
              <span className="font-bold">{ql}</span>
              <ArrowRight className="w-3.5 h-3.5 text-amber-400 group-hover:translate-x-1 transition-transform" />
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
