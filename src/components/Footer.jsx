import React from 'react';
import { 
  MapPin, 
  PhoneCall, 
  Mail, 
  ShieldCheck, 
  ExternalLink
} from 'lucide-react';

export default function Footer({ isDarkMode, lang, t }) {
  const f = t.footer;

  return (
    <footer className="bg-[#001f42] text-white border-t border-blue-900/60 pt-14 pb-8 text-xs font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-10">
          
          {/* Institution Branding Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white p-1 shadow-md flex items-center justify-center flex-shrink-0">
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
                <span className="font-extrabold text-sm sm:text-base text-white block leading-snug uppercase tracking-tight">
                  THE UNIVERSITY OF HEALTH SCIENCES
                </span>
                <span className="text-[11px] text-amber-400 font-bold uppercase tracking-wider">STIKES PANCA BHAKTI PONTIANAK</span>
              </div>
            </div>

            <p className="text-slate-300 text-xs leading-relaxed max-w-sm">
              {f.desc}
            </p>

            <div className="space-y-2 text-xs text-slate-300 pt-1">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>{f.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <PhoneCall className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                <span>Admissions WA: 0823 5013 1717 / 0852 4545 4545</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                <span>stikespancabhaktipontianak@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Academics Column */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-amber-400 uppercase tracking-wider border-b border-amber-400/30 pb-1 inline-block">
              {f.colAcademics}
            </h4>
            <ul className="space-y-2 text-slate-300">
              <li><a href="#prodi" className="hover:text-amber-400 transition-colors">S1 Administrasi Kesehatan (UNGGUL)</a></li>
              <li><a href="#prodi" className="hover:text-amber-400 transition-colors">D3 Kebidanan (Baik Sekali)</a></li>
              <li><a href="#prodi" className="hover:text-amber-400 transition-colors">S1 Keperawatan & Profesi Ners</a></li>
              <li><a href="#prodi" className="hover:text-amber-400 transition-colors">D3 Rekam Medis (RMIK)</a></li>
            </ul>
          </div>

          {/* Digital Services Column */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-amber-400 uppercase tracking-wider border-b border-amber-400/30 pb-1 inline-block">
              {f.colServices}
            </h4>
            <ul className="space-y-2 text-slate-300">
              <li><a href="http://siakad.stipaba.ac.id" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors flex items-center gap-1">Siakad Portal <ExternalLink className="w-3 h-3 opacity-60"/></a></li>
              <li><a href="http://jurnal.stipaba.ac.id" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors flex items-center gap-1">JASIKES Journal OJS <ExternalLink className="w-3 h-3 opacity-60"/></a></li>
              <li><a href="http://library.stipaba.ac.id" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors flex items-center gap-1">E-Library OPAC <ExternalLink className="w-3 h-3 opacity-60"/></a></li>
              <li><a href="http://lppm.stipaba.ac.id" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors flex items-center gap-1">LPPM Research Center <ExternalLink className="w-3 h-3 opacity-60"/></a></li>
              <li><a href="http://alumni.stipaba.ac.id" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors flex items-center gap-1">Alumni Association <ExternalLink className="w-3 h-3 opacity-60"/></a></li>
            </ul>
          </div>

          {/* Accreditation & Legal Column */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-amber-400 uppercase tracking-wider border-b border-amber-400/30 pb-1 inline-block">
              {f.colAccreditation}
            </h4>
            <div className="p-3 rounded-lg bg-[#00264d] border border-blue-800/60 space-y-1.5">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span className="font-bold text-white text-xs">LAM-PTKes & LLDIKTI XI</span>
              </div>
              <p className="text-[11px] text-slate-300">UNGGUL Accreditation Charter presented in Ibu Kota Nusantara (IKN).</p>
            </div>
            <div className="text-[11px] text-slate-300">
              Domain: <strong className="text-white">stipaba.ac.id</strong> <br />
              LLDIKTI Region XI Kalimantan
            </div>
          </div>

        </div>

        {/* UTokyo Bottom Footer Bar */}
        <div className="pt-6 border-t border-blue-900/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-300">
          <div>
            © 2026 The University of Health Sciences - STIKES Panca Bhakti • Built with ❤️ Pras
          </div>
          <div className="flex items-center gap-4">
            <a href="#profil" className="hover:text-amber-400 transition-colors">{f.privacy}</a>
            <span>•</span>
            <a href="#kontak" className="hover:text-amber-400 transition-colors">{f.maps}</a>
            <span>•</span>
            <a href="#hero" className="hover:text-amber-400 transition-colors font-bold flex items-center gap-1">
              <span>{f.backToTop}</span>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
