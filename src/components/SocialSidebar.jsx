import React, { useState } from 'react';
import { 
  Facebook, 
  Instagram, 
  Youtube, 
  Mail, 
  Globe, 
  ChevronRight, 
  ChevronLeft,
  MessageCircle
} from 'lucide-react';

export default function SocialSidebar({ isDarkMode, lang }) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const socialLinks = [
    {
      name: 'Facebook STIKES',
      url: 'https://www.facebook.com/stikespancabhaktipontianak',
      icon: Facebook,
      bgColor: 'bg-[#1877F2]',
      hoverColor: 'hover:bg-[#166fe5]',
      textColor: 'text-white'
    },
    {
      name: 'Instagram @stikespancabhakti',
      url: 'https://www.instagram.com/stikespancabhakti',
      icon: Instagram,
      bgColor: 'bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc2a8d]',
      hoverColor: 'hover:opacity-90',
      textColor: 'text-white'
    },
    {
      name: 'YouTube Official Channel',
      url: 'https://www.youtube.com/@stikespancabhaktipontianak',
      icon: Youtube,
      bgColor: 'bg-[#FF0000]',
      hoverColor: 'hover:bg-[#cc0000]',
      textColor: 'text-white'
    },
    {
      name: 'WhatsApp PMB Admissions',
      url: 'https://wa.me/6282350131717?text=Halo%20Admin%20STIKES%20Panca%20Bhakti,%20saya%20ingin%20tanya%20informasi%20PMB',
      icon: MessageCircle,
      bgColor: 'bg-[#25D366]',
      hoverColor: 'hover:bg-[#20ba5a]',
      textColor: 'text-white'
    },
    {
      name: 'Email Official Hotline',
      url: 'mailto:stikespancabhaktipontianak@gmail.com',
      icon: Mail,
      bgColor: 'bg-[#c69214]',
      hoverColor: 'hover:bg-[#b0810f]',
      textColor: 'text-slate-950'
    },
    {
      name: 'Official Campus Portal',
      url: 'https://stipaba.ac.id',
      icon: Globe,
      bgColor: 'bg-[#003265]',
      hoverColor: 'hover:bg-[#001f42]',
      textColor: 'text-white'
    }
  ];

  return (
    <aside 
      className={`fixed left-0 top-1/2 -translate-y-1/2 z-40 flex items-center transition-transform duration-300 ease-in-out ${
        isCollapsed ? '-translate-x-[calc(100%-14px)]' : 'translate-x-0'
      }`}
      aria-label="Social Media Sidebar"
    >
      {/* Social Links Vertical Bar */}
      <div className={`py-3 px-2 rounded-r-2xl shadow-2xl border-y border-r flex flex-col items-center gap-2.5 backdrop-blur-md ${
        isDarkMode 
          ? 'bg-[#001f42]/95 border-blue-900/60 text-white shadow-blue-950/50' 
          : 'bg-white/95 border-slate-200 text-slate-900 shadow-slate-400/30'
      }`}>
        
        {socialLinks.map((item, idx) => {
          const IconComp = item.icon;
          return (
            <div key={idx} className="relative group">
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className={`w-10 h-10 rounded-full ${item.bgColor} ${item.hoverColor} ${item.textColor} flex items-center justify-center shadow-md transform group-hover:scale-110 transition-all duration-200`}
                title={item.name}
              >
                <IconComp className="w-5 h-5" />
              </a>

              {/* Tooltip on Hover */}
              <div className="absolute left-14 top-1/2 -translate-y-1/2 hidden group-hover:flex items-center z-50 pointer-events-none">
                <div className="px-2.5 py-1 rounded-md bg-slate-950 text-white text-[11px] font-bold whitespace-nowrap shadow-xl border border-slate-800 flex items-center gap-1">
                  <span>{item.name}</span>
                </div>
              </div>
            </div>
          );
        })}

        {/* Separator Dots */}
        <div className="flex flex-col gap-1 my-0.5 opacity-40">
          <span className="w-1 h-1 rounded-full bg-current" />
          <span className="w-1 h-1 rounded-full bg-current" />
          <span className="w-1 h-1 rounded-full bg-current" />
        </div>

        {/* Hide / Show Toggle Button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-200 shadow ${
            isDarkMode 
              ? 'bg-[#003265] border-blue-800 text-[#c69214] hover:bg-amber-500 hover:text-slate-950' 
              : 'bg-slate-100 border-slate-300 text-[#003265] hover:bg-[#003265] hover:text-white'
          }`}
          title={isCollapsed ? "Tampilkan Social Bar (Show)" : "Sembunyikan Social Bar (Hide)"}
        >
          {isCollapsed ? (
            <ChevronRight className="w-5 h-5 animate-pulse" />
          ) : (
            <ChevronLeft className="w-5 h-5" />
          )}
        </button>

      </div>

      {/* Peek handle indicator when collapsed */}
      {isCollapsed && (
        <button
          onClick={() => setIsCollapsed(false)}
          className="w-3.5 h-16 rounded-r-md bg-[#c69214] text-slate-950 flex items-center justify-center shadow-lg hover:w-5 transition-all cursor-pointer"
          title="Klik untuk membuka Social Bar"
        >
          <ChevronRight className="w-3 h-3 font-black" />
        </button>
      )}

    </aside>
  );
}
