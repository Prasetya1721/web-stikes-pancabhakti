import React from 'react';
import { 
  Globe, 
  ExternalLink, 
  BookOpen, 
  GraduationCap, 
  ShieldCheck, 
  Users, 
  FileCheck, 
  Cpu,
  UserCheck,
  FolderDown
} from 'lucide-react';

export default function SubdomainsHub({ isDarkMode, lang, t }) {
  const s = t.services;

  const subdomains = [
    {
      name: 'Siakad Portal',
      url: 'http://siakad.stipaba.ac.id',
      badge: lang === 'ID' ? 'Mahasiswa' : 'Current Students',
      icon: GraduationCap,
      description: lang === 'ID' ? 'Sistem Informasi Akademik untuk KRS Online, Transkrip Nilai, & Jadwal Perkuliahan.' : 'Integrated Academic Information System for online course registration (KRS) & transcripts.',
      tag: lang === 'ID' ? 'Civitas Akademika' : 'Students & Faculty'
    },
    {
      name: 'JASIKES Journal (OJS)',
      url: 'http://jurnal.stipaba.ac.id',
      badge: lang === 'ID' ? 'Jurnal Riset' : 'Open Access Research',
      icon: BookOpen,
      description: lang === 'ID' ? 'Portal Jurnal Administrasi & Sistem Informasi Kesehatan (JASIKES) serta Jurnal Kebidanan.' : 'Journal of Health Systems & Administration (JASIKES) and Midwifery Open Journal.',
      tag: lang === 'ID' ? 'Publikasi Riset' : 'Publications & Research'
    },
    {
      name: 'E-Library OPAC',
      url: 'http://library.stipaba.ac.id',
      badge: lang === 'ID' ? 'Perpustakaan' : 'Digital Library',
      icon: Cpu,
      description: lang === 'ID' ? 'Katalog Perpustakaan Digital, E-Book Kesehatan, & Repositori Tugas Akhir Online.' : 'Digital Catalog, E-Books, Health Literature Repositories, & Student Archives.',
      tag: lang === 'ID' ? 'Katalog Digital' : 'Digital Catalog'
    },
    {
      name: 'LPPM Research Center',
      url: 'http://lppm.stipaba.ac.id',
      badge: lang === 'ID' ? 'Penelitian & Hibah' : 'Research & Grants',
      icon: ShieldCheck,
      description: lang === 'ID' ? 'Lembaga Penelitian dan Pengabdian kepada Masyarakat, hibah riset dosen, & PKM.' : 'Institute for Research and Community Service, managing faculty research grants.',
      tag: lang === 'ID' ? 'Pengabdian Masyarakat' : 'Community Service'
    },
    {
      name: 'SPMI Quality Assurance',
      url: 'http://lpm.stipaba.ac.id',
      badge: lang === 'ID' ? 'Penjaminan Mutu' : 'Quality Assurance',
      icon: FileCheck,
      description: lang === 'ID' ? 'Lembaga Penjaminan Mutu Internal kampus, audit SPMI & Akreditasi UNGGUL.' : 'Internal Quality Assurance Body overseeing institutional accreditation audits.',
      tag: lang === 'ID' ? 'Akreditasi UNGGUL' : 'UNGGUL Accreditation'
    },
    {
      name: 'SIMPEG Staff Portal',
      url: 'http://simpeg.stipaba.ac.id',
      badge: lang === 'ID' ? 'Kepegawaian' : 'HR & Personnel',
      icon: UserCheck,
      description: lang === 'ID' ? 'Sistem Informasi Kepegawaian & Manajerial Dosen serta Tenaga Kependidikan.' : 'Human Resources & Personnel Information System for faculty members & staff.',
      tag: lang === 'ID' ? 'SDM Kampus' : 'Campus HR'
    },
    {
      name: 'Alumni Association',
      url: 'http://alumni.stipaba.ac.id',
      badge: lang === 'ID' ? 'Jaringan Alumni' : 'Alumni Network',
      icon: Users,
      description: lang === 'ID' ? 'Portal pendataan lulusan, survei tracer study, & info lowongan kerja RS.' : 'Graduate network portal, tracer study surveys, & hospital recruitment opportunities.',
      tag: lang === 'ID' ? 'Karir Lulusan' : 'Graduate Careers'
    },
    {
      name: 'Accreditation Certificates',
      url: 'https://stipaba.ac.id/download-sertifikat-akreditasi/',
      badge: lang === 'ID' ? 'Dokumen Resmi' : 'Official Documents',
      icon: FolderDown,
      description: lang === 'ID' ? 'Unduh sertifikat Akreditasi UNGGUL (S1 Adminkes) & Baik Sekali (LAM-PTKes).' : 'Download official UNGGUL Accreditation Certificates (S1 Healthcare Admin).',
      tag: lang === 'ID' ? 'Legalitas Kampus' : 'Legal Charters'
    }
  ];

  return (
    <section id="sisfo" className={`py-16 relative border-y transition-colors ${
      isDarkMode ? 'bg-[#001936] border-blue-900/40' : 'bg-slate-100 border-slate-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-8">
          <span className="px-2.5 py-1 rounded bg-[#003265] text-[#c69214] text-xs font-extrabold uppercase tracking-wider mb-2 inline-block">
            {s.badge}
          </span>
          <h2 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            {s.title}
          </h2>
          <div className="utokyo-heading-line" />
          <p className={`text-xs sm:text-sm mt-2 ${isDarkMode ? 'text-slate-400' : 'text-slate-600 font-medium'}`}>
            {s.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {subdomains.map((sub, idx) => {
            const IconComp = sub.icon;
            return (
              <a
                key={idx}
                href={sub.url}
                target="_blank"
                rel="noreferrer"
                className={`utokyo-card p-5 rounded-xl border flex flex-col justify-between group ${
                  isDarkMode 
                    ? 'bg-[#00264d] border-blue-900/60 hover:border-[#c69214] text-white' 
                    : 'bg-white border-slate-200 hover:border-[#003265] text-slate-900 shadow-sm'
                }`}
              >
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <div className="w-9 h-9 rounded-lg bg-[#003265] text-[#c69214] flex items-center justify-center font-bold">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      isDarkMode ? 'bg-[#c69214]/20 text-amber-300' : 'bg-amber-100 text-amber-900'
                    }`}>
                      {sub.badge}
                    </span>
                  </div>

                  <h3 className={`text-base font-bold mb-1.5 transition-colors flex items-center justify-between ${
                    isDarkMode ? 'group-hover:text-[#c69214]' : 'group-hover:text-[#003265]'
                  }`}>
                    <span>{sub.name}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100" />
                  </h3>

                  <p className={`text-xs leading-relaxed mb-4 line-clamp-2 ${
                    isDarkMode ? 'text-slate-300' : 'text-slate-600 font-medium'
                  }`}>
                    {sub.description}
                  </p>
                </div>

                <div className={`pt-2 border-t flex items-center justify-between text-[11px] font-semibold ${
                  isDarkMode ? 'border-blue-900/30 text-amber-400' : 'border-slate-200 text-[#003265]'
                }`}>
                  <span>{sub.tag}</span>
                  <span className="group-hover:translate-x-1 transition-transform">{s.accessBtn}</span>
                </div>
              </a>
            );
          })}
        </div>

      </div>
    </section>
  );
}
