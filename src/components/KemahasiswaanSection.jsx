import React from 'react';
import { 
  Clock, 
  MapPin, 
  ArrowRight,
  Handshake,
  ExternalLink
} from 'lucide-react';

export default function KemahasiswaanSection({ isDarkMode, lang, t }) {
  const ev = t.events;

  const universityEvents = [
    {
      id: 1,
      day: '15',
      month: 'AUG',
      year: '2026',
      title: lang === 'ID' ? 'Sidang Senat Terbuka & Orientasi Kehidupan Kampus (PKKMB 2026)' : 'Academic Orientation & PKKMB 2026 Opening Ceremony',
      time: '08:00 - 15:00 WIB',
      location: lang === 'ID' ? 'Aula Utama STIKES Panca Bhakti' : 'Main Auditorium STIKES Panca Bhakti',
      desc: lang === 'ID' ? 'Pengenalan sistem akademik SIAKAD & tata tertib perkuliahan bagi mahasiswa baru.' : 'Institutional orientation, SIAKAD portal introduction, and ethical guidelines for all freshmen.'
    },
    {
      id: 2,
      day: '22',
      month: 'AUG',
      year: '2026',
      title: lang === 'ID' ? 'Pelatihan OSCE & Simulasi UKOM Nasional S1 Keperawatan & Kebidanan' : 'National OSCE Workshop & Nurse Simulation Testing',
      time: '09:00 - 16:00 WIB',
      location: lang === 'ID' ? 'Laboratorium Kebidanan & Keperawatan STIPABA' : 'Midwifery & Nursing Clinical OSCE Center',
      desc: lang === 'ID' ? 'Simulasi ujian kompetensi berbasis komputer (CBT) dan evaluasi keterampilan klinis.' : 'Simulated computer-based competency testing (CBT) and clinical skills evaluations.'
    },
    {
      id: 3,
      day: '05',
      month: 'SEP',
      year: '2026',
      title: lang === 'ID' ? 'Kuliah Umum Rekam Medis Elektronik (RME) Rumah Sakit' : 'Electronic Medical Record (EMR) Hospital Implementation Seminar',
      time: '08:30 - 12:30 WIB',
      location: lang === 'ID' ? 'Auditorium STIPABA & Zoom Stream' : 'STIKES Auditorium & Live Zoom Stream',
      desc: lang === 'ID' ? 'Narasumber ahli dari RSUD dr. Soedarso membahas implementasi standar Permenkes RME.' : 'Expert keynote speakers from RSUD dr. Soedarso discussing Ministry of Health EMR regulations.'
    }
  ];

  const hospitalPartners = [
    { name: 'RSUD dr. Soedarso Pontianak', desc: lang === 'ID' ? 'Rumah Sakit Rujukan Utama Provinsi Kalimantan Barat' : 'Main Provincial Tertiary Referral Hospital' },
    { name: 'RSUD Sultan Syarif Mohamad Alkadrie', desc: lang === 'ID' ? 'Rumah Sakit Daerah Kota Pontianak' : 'Pontianak City Regional Hospital' },
    { name: 'Pemadam Kebakaran Panca Bhakti', desc: lang === 'ID' ? 'Mitra Pelatihan K3 & Penanggulangan Bencana' : 'K3 Safety Training & Disaster Management Partner' },
    { name: 'Puskesmas Network in Pontianak & Kubu Raya', desc: lang === 'ID' ? 'Lahan Praktik Kebidanan & Adminkes Komunitas' : 'Community Midwifery & Healthcare Fieldwork' },
  ];

  return (
    <section id="agenda" className={`py-16 relative transition-colors ${isDarkMode ? 'bg-[#001936]' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Events & Calendar */}
          <div className="lg:col-span-7">
            <div className="mb-4">
              <span className="px-2.5 py-1 rounded bg-[#003265] text-[#c69214] text-xs font-extrabold uppercase tracking-wider mb-2 inline-block">
                {ev.badge}
              </span>
              <h2 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                {ev.title}
              </h2>
              <div className="utokyo-heading-line" />
            </div>

            <div className="space-y-4">
              {universityEvents.map((item) => (
                <div
                  key={item.id}
                  className={`utokyo-card p-4 rounded-xl border flex flex-col sm:flex-row items-start sm:items-center gap-4 ${
                    isDarkMode ? 'bg-[#00264d] border-blue-900/60 text-white' : 'bg-slate-50 border-slate-200 text-slate-900 shadow-sm'
                  }`}
                >
                  {/* UTokyo Date Box Badge */}
                  <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-[#003265] border border-[#c69214] text-[#c69214] flex flex-col items-center justify-center font-bold shadow-md text-center">
                    <span className="text-xl leading-none">{item.day}</span>
                    <span className="text-[10px] uppercase tracking-wider">{item.month}</span>
                    <span className="text-[9px] text-slate-300">{item.year}</span>
                  </div>

                  {/* Details */}
                  <div className="flex-1">
                    <h3 className={`text-base font-bold mb-1 transition-colors leading-snug ${
                      isDarkMode ? 'hover:text-[#c69214]' : 'hover:text-[#003265]'
                    }`}>
                      {item.title}
                    </h3>
                    <div className={`flex flex-wrap items-center gap-3 text-xs mb-1.5 ${
                      isDarkMode ? 'text-slate-400' : 'text-slate-600 font-medium'
                    }`}>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#c69214]" /> {item.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-amber-500" /> {item.location}
                      </span>
                    </div>
                    <p className={`text-xs line-clamp-2 ${
                      isDarkMode ? 'text-slate-400' : 'text-slate-600 font-medium'
                    }`}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <a
                href="#agenda"
                className="btn-itb-more inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-xs font-bold transition-all"
              >
                <span>{ev.viewFullCalendar}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Hospital Partnerships & MoUs */}
          <div className="lg:col-span-5">
            <div className="mb-4">
              <span className="px-2.5 py-1 rounded bg-[#003265] text-[#c69214] text-xs font-extrabold uppercase tracking-wider mb-2 inline-block">
                {ev.alliancesBadge}
              </span>
              <h2 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                {ev.alliancesTitle}
              </h2>
              <div className="utokyo-heading-line" />
            </div>

            <div className="space-y-3">
              {hospitalPartners.map((partner, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-xl border flex items-start gap-3 ${
                    isDarkMode ? 'bg-[#00264d] border-blue-900/60 text-white' : 'bg-slate-50 border-slate-200 text-slate-900 shadow-sm'
                  }`}
                >
                  <div className="p-2 rounded-lg bg-[#003265] text-[#c69214] flex-shrink-0 mt-0.5">
                    <Handshake className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold">{partner.name}</h4>
                    <p className={`text-[11px] mt-0.5 ${
                      isDarkMode ? 'text-slate-400' : 'text-slate-600 font-medium'
                    }`}>{partner.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-xl bg-[#00264d] text-white border border-blue-800/60">
              <h4 className="text-xs font-bold text-amber-400 mb-1">{ev.mouTitle}</h4>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                {ev.mouDesc}
              </p>
              <a href="#kontak" className="mt-3 text-xs font-bold text-[#c69214] hover:underline flex items-center gap-1">
                <span>{ev.contactPr}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
