import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, 
  X, 
  Send, 
  Bot, 
  User, 
  ExternalLink, 
  Sparkles, 
  PhoneCall,
  ChevronRight
} from 'lucide-react';

export default function Chatbot({ isDarkMode, lang }) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMsg, setInputMsg] = useState('');
  const messagesEndRef = useRef(null);

  const adminWaNumber = '6282350131717';

  const defaultMessages = [
    {
      id: 1,
      sender: 'bot',
      text: lang === 'ID' 
        ? 'Halo! 👋 Selamat datang di Asisten AI Cerdas STIKES Panca Bhakti Pontianak.\n\nSaya dapat membantu Anda mencari informasi seputar:\n• Program Studi & Akreditasi UNGGUL\n• Pendaftaran PMB 2026/2027 & Syarat\n• Beasiswa KIP-Kuliah (Bebas Biaya 100%)\n• Rincian SPP & Biaya Kuliah\n• Fasilitas Lab & Rumah Sakit Praktik\n• Portal SIAKAD, Jurnal OJS & E-Library\n\nSilakan ketik pertanyaan Anda atau pilih opsi di bawah ini!' 
        : 'Hello! 👋 Welcome to STIKES Panca Bhakti Pontianak AI Assistant.\n\nI can help you with:\n• Degree Programs & UNGGUL Accreditation\n• PMB Admissions 2026/2027 Requirements\n• KIP-Kuliah Full Scholarships\n• Tuition Fee Details & Installments\n• OSCE Labs & Clinical Hospital Partners\n• SIAKAD & Research Portals',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ];

  const [messages, setMessages] = useState(defaultMessages);

  const quickQuestions = lang === 'ID' ? [
    'Syarat pendaftaran PMB 2026',
    'Beasiswa KIP-Kuliah 100% Bebas SPP',
    'Program Studi Akreditasi UNGGUL',
    'Rincian Biaya SPP per Semester',
    'Mitra Rumah Sakit & Lahan Praktik',
    'Visi & Misi Kampus',
    'Fasilitas Lab & OSCE Center',
    'Alamat & Peta Lokasi Kampus',
    'Hubungi Admin WA (0823 5013 1717)'
  ] : [
    'PMB 2026 Admission Requirements',
    'KIP-Kuliah Full Scholarship Details',
    'UNGGUL Accredited Programs',
    'Tuition Fees Breakdown',
    'Clinical Hospital Partners',
    'Vision & Mission',
    'OSCE Labs & Facilities',
    'Campus Location & Maps',
    'Chat WA Admin Directly'
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  // Enhanced Smart Knowledge Engine
  const getBotResponse = (userText) => {
    const q = userText.toLowerCase();

    // 1. Akreditasi UNGGUL & Daftar Prodi
    if (q.includes('unggul') || q.includes('akreditasi') || q.includes('prodi') || q.includes('jurusan') || q.includes('program studi')) {
      return {
        matched: true,
        text: lang === 'ID'
          ? '🏆 PROGRAM STUDI & AKREDITASI STIKES PANCA BHAKTI:\n\n1. S1 Administrasi Kesehatan (Akreditasi UNGGUL)\n   • Sertifikat resmi diserahkan oleh LLDIKTI XI di Ibu Kota Nusantara (IKN).\n   • Gelar: Sarjana Kesehatan (S.Kes.)\n\n2. D3 Kebidanan (Akreditasi Baik Sekali LAM-PTKes)\n   • Gelar: Ahli Madya Kebidanan (A.Md.Keb.)\n\n3. S1 Keperawatan & Profesi Ners (Terakreditasi LAM-PTKes)\n   • Gelar: S.Kep., Ns. (Lulusan Perawat Kompeten)\n\n4. D3 Rekam Medis & Informasi Kesehatan / RMIK (Terakreditasi LAM-PTKes)\n   • Gelar: Ahli Madya Rekam Medis (A.Md.RMIK.)'
          : '🏆 DEGREE PROGRAMS & ACCREDITATION:\n\n1. S1 Healthcare Administration (UNGGUL Accredited)\n2. D3 Midwifery (Baik Sekali Accredited)\n3. S1 Nursing & Nurse Profession\n4. D3 Health Informatics & Medical Records (RMIK)'
      };
    }

    // 2. PMB & Syarat Pendaftaran
    if (q.includes('syarat') || q.includes('berkas') || q.includes('pmb') || q.includes('daftar') || q.includes('pendaftaran') || q.includes('alur') || q.includes('cara daftar')) {
      return {
        matched: true,
        text: lang === 'ID'
          ? '📋 SYARAT & ALUR PENDAFTARAN PMB TA 2026/2027:\n\nDokumen Persyaratan:\n• Fotokopi Ijazah/SKL SMA/MA/SMK atau Rapor Semester 1-5\n• Pas Foto berwarna ukuran 3x4 & 4x6 (masing-masing 3 lembar)\n• Fotokopi Kartu Keluarga (KK) & KTP\n• Surat Keterangan Sehat & Bebas Buta Warna (untuk prodi Kebidanan & Keperawatan)\n\nJalur Pendaftaran:\n1. PMDK (Prestasi Rapor - Bebas Ujian Tulis)\n2. Reguler (Ujian Computer Based Test / CBT Online)\n3. Beasiswa KIP-Kuliah (Bebas Biaya 100%)\n\nPendaftaran dibuka online 24 Jam via WhatsApp PMB / Portal Kampus.'
          : '📋 PMB 2026 ADMISSION REQUIREMENTS:\n\nDocuments Needed:\n• High School Diploma / Transcripts (Semesters 1-5)\n• Color Photos (3x4 & 4x6)\n• Copy of Family Card (KK) & ID Card\n• Medical & Color-Blind Check Certificate\n\nRoutes:\n1. PMDK Merit Route (No written exam)\n2. Regular Route (Online CBT exam)\n3. KIP-Kuliah Full Scholarship'
      };
    }

    // 3. Beasiswa KIP-Kuliah
    if (q.includes('kip') || q.includes('beasiswa') || q.includes('gratis') || q.includes('bantuan') || q.includes('bebas biaya')) {
      return {
        matched: true,
        text: lang === 'ID'
          ? '🎓 BEASISWA KIP-KULIAH KEMENDIKBUDRISTEK RI:\n\nFasilitas Beasiswa:\n• Bebas Biaya SPP & Kuliah 100% hingga lulus\n• Mendapatkan Uang Saku Bulanan dari Pemerintah\n\nSyarat Penerima:\n• Lulusan SMA/MA/SMK tahun berjalan atau maksimal 2 tahun sebelumnya.\n• Pemegang Kartu Indonesia Pintar (KIP) / KKS / PKH atau terdata DTKS.\n• Memiliki prestasi akademik/non-akademik yang baik.\n\n*Kuota resmi terbatas! Segera daftarkan diri Anda di Panitia PMB.'
          : '🎓 KIP-KULIAH FULL SCHOLARSHIP:\n\nBenefits:\n• 100% Free Tuition Fees through graduation\n• Monthly Living Allowance from Government\n\nEligibility:\n• High school graduates holding Indonesia Smart Card (KIP) or low-income verification.'
      };
    }

    // 4. Biaya Kuliah, SPP & Cicilan
    if (q.includes('biaya') || q.includes('spp') || q.includes('bayar') || q.includes('uang') || q.includes('rincian') || q.includes('harga') || q.includes('cicilan')) {
      return {
        matched: true,
        text: lang === 'ID'
          ? '💳 ESTIMASI RINCIAN BIAYA SPP SEMESTER 1:\n\n1. S1 Administrasi Kesehatan (UNGGUL):\n   • SPP Pokok: Rp 4.500.000 / Semester\n   • Praktikum & Modul: Rp 1.500.000\n\n2. D3 Kebidanan (Baik Sekali):\n   • SPP Pokok: Rp 4.800.000 / Semester\n   • Praktikum & Phantom: Rp 1.600.000\n\n3. S1 Keperawatan & Profesi Ners:\n   • SPP Pokok: Rp 5.500.000 / Semester\n   • Praktikum & Lab: Rp 1.800.000\n\n4. D3 Rekam Medis & Infokes (RMIK):\n   • SPP Pokok: Rp 4.200.000 / Semester\n   • Lab Komputer SIMRS: Rp 1.400.000\n\n💡 Catatan: Pembayaran SPP dapat dicicil 2-3 kali per semester. Bagi penerima Beasiswa KIP-Kuliah, biaya adalah Rp 0,- (100% Gratis).'
          : '💳 TUITION FEES BREAKDOWN (Semester 1):\n\n1. S1 Healthcare Admin: Rp 4,500,000 / Sem\n2. D3 Midwifery: Rp 4,800,000 / Sem\n3. S1 Nursing: Rp 5,500,000 / Sem\n4. D3 Health Informatics: Rp 4,200,000 / Sem\n\n*Flexible installment scheme available.'
      };
    }

    // 5. Fasilitas & Laboratorium
    if (q.includes('fasilitas') || q.includes('lab') || q.includes('osce') || q.includes('gedung') || q.includes('perpustakaan') || q.includes('elibrary') || q.includes('komputer')) {
      return {
        matched: true,
        text: lang === 'ID'
          ? '🏛️ FASILITAS UNGGULAN KAMPUS STIKES:\n\n• Laboratorium OSCE Clinical Simulation Center\n• Laboratorium Kebidanan & Phantom Persalinan Holistik\n• Laboratorium Rekam Medis Elektronik (RME) & SIMRS\n• Mini Hospital & Ruang Keperawatan Medikal Bedah\n• E-Library OPAC & Ruang Baca Digital\n• Aula Gedung Pertemuan & Wifi Kampus 24 Jam'
          : '🏛️ CAMPUS FACILITIES:\n\n• OSCE Clinical Simulation Center\n• Midwifery Delivery Phantom Labs\n• Hospital Information System (SIMRS) Computer Lab\n• Mini Hospital Ward\n• E-Library OPAC Digital Resources'
      };
    }

    // 6. Mitra Rumah Sakit & Lahan Praktik
    if (q.includes('rs') || q.includes('rumah sakit') || q.includes('praktik') || q.includes('soedarso') || q.includes('alkadrie') || q.includes('mitra') || q.includes('kerjasama')) {
      return {
        matched: true,
        text: lang === 'ID'
          ? '🏥 LAHAN PRAKTIK KLINIK & KERJASAMA RUMAH SAKIT:\n\n1. RSUD dr. Soedarso Pontianak (Rumah Sakit Rujukan Utama Provinsi Kalbar)\n2. RSUD Sultan Syarif Mohamad Alkadrie Kota Pontianak\n3. Pemadam Kebakaran Panca Bhakti (Mitra Pelatihan K3 & Penanggulangan Bencana)\n4. Jaringan Puskesmas & Klinik Kesehatan se-Kalimantan Barat'
          : '🏥 CLINICAL HOSPITAL PARTNERS:\n\n1. RSUD dr. Soedarso Pontianak (Main Provincial Tertiary Referral Hospital)\n2. RSUD Sultan Syarif Mohamad Alkadrie\n3. Panca Bhakti Fire Dept (K3 Safety Partner)\n4. Puskesmas Health Centers Network'
      };
    }

    // 7. Visi & Misi Kampus
    if (q.includes('visi') || q.includes('misi') || q.includes('profil') || q.includes('sejarah') || q.includes('ketua')) {
      return {
        matched: true,
        text: lang === 'ID'
          ? '🎯 VISI & MISI STIKES PANCA BHAKTI:\n\nVisi:\n"Membangun Program Studi Kesehatan Yang Unggul Dalam Menghasilkan Lulusan Dengan Kemampuan Profesional untuk Bertindak Sebagai Tenaga Kesehatan yang Berkualitas, Profesional, serta Mampu bersaing di ERA Globalisasi."\n\nDipimpin oleh Ketua STIKES Panca Bhakti Pontianak di bawah naungan Yayasan Panca Bhakti Pontianak.'
          : '🎯 VISION & MISSION:\n\n"Developing superior healthcare study programs producing professional graduates competent to act as high-quality, professional, and globally competitive health personnel."'
      };
    }

    // 8. Lokasi, Alamat & Jam Operasional
    if (q.includes('lokasi') || q.includes('alamat') || q.includes('dimana') || q.includes('peta') || q.includes('buka') || q.includes('jam') || q.includes('kontak')) {
      return {
        matched: true,
        text: lang === 'ID'
          ? '📍 LOKASI KAMPUS & JAM LAYANAN:\n\nAlamat Lengkap:\nJln. Arteri Supadio / A.Yani II, Kubu Raya - Pontianak, Kalimantan Barat 78391.\n(Dekat Bandara Supadio & RSUD dr. Soedarso)\n\nJam Layanan Kantor Admissions:\n• Senin - Sabtu: 08:00 - 16:00 WIB\n• Pendaftaran Online: 24 Jam via WhatsApp 0823 5013 1717'
          : '📍 CAMPUS LOCATION & OFFICE HOURS:\n\nAddress:\nJln. Arteri Supadio / A.Yani II, Kubu Raya - Pontianak, West Kalimantan 78391.\n\nOffice Hours:\nMonday - Saturday: 08:00 - 16:00 WIB'
      };
    }

    // 9. Portal Subdomain & SIAKAD / Jurnal
    if (q.includes('siakad') || q.includes('jurnal') || q.includes('jasikes') || q.includes('lppm') || q.includes('library') || q.includes('simpeg') || q.includes('alumni')) {
      return {
        matched: true,
        text: lang === 'ID'
          ? '🌐 PORTAL SUBDOMAIN DIGITAL KAMPUS:\n\n• SIAKAD Terpadu: siakad.stipaba.ac.id\n• Jurnal JASIKES (OJS): jurnal.stipaba.ac.id\n• E-Library OPAC: library.stipaba.ac.id\n• LPPM Research: lppm.stipaba.ac.id\n• SIMPEG Staff: simpeg.stipaba.ac.id\n• Alumni Network: alumni.stipaba.ac.id'
          : '🌐 DIGITAL CAMPUS PORTALS:\n\n• SIAKAD Academic: siakad.stipaba.ac.id\n• JASIKES Research Journal: jurnal.stipaba.ac.id\n• E-Library OPAC: library.stipaba.ac.id\n• LPPM Center: lppm.stipaba.ac.id'
      };
    }

    // 10. Prospek Karir & Pekerjaan Lulusan
    if (q.includes('karir') || q.includes('kerja') || q.includes('lulusan') || q.includes('prospek') || q.includes('jadi apa')) {
      return {
        matched: true,
        text: lang === 'ID'
          ? '💼 PROSPEK KARIR LULUSAN STIKES:\n\n• S1 Adminkes: Manajer Rumah Sakit, Analis Dinas Kesehatan, Verifikator Klaim BPJS Kesehatan.\n• D3 Kebidanan: Bidan Praktik Mandiri (BPM), Bidan VK/NICU RSUD, Klinik KIA.\n• S1 Keperawatan: Perawat ICU/Emergency, Nurse Manager, Perawat Internasional (Jepang).\n• D3 Rekam Medis: Head of Medical Records, Coder ICD-10 BPJS, Analis Data Kesehatan.'
          : '💼 CAREER PROSPECTS:\n\nHospital Administrators, BPJS Claims Verifiers, ICU Registered Nurses, Independent Midwives, Health Data Analysts.'
      };
    }

    // 11. WhatsApp Admin Request
    if (q.includes('admin') || q.includes('wa') || q.includes('whatsapp') || q.includes('nomor') || q.includes('telp') || q.includes('telepon')) {
      return {
        matched: true,
        isWaRedirect: true,
        text: lang === 'ID'
          ? '📱 Hubungi Panitia PMB & Admin Resmi STIKES Panca Bhakti Pontianak via WhatsApp Hotline:\n\n• WA Hotline PMB 1: 0823 5013 1717\n• WA Hotline PMB 2: 0852 4545 4545\n• Email: stikespancabhaktipontianak@gmail.com'
          : '📱 Contact Admissions Admin on WhatsApp Hotline: +62 823 5013 1717'
      };
    }

    // Fallback Redirect to WhatsApp Admin with prefilled user question
    return {
      matched: false,
      isWaRedirect: true,
      text: lang === 'ID'
        ? `🤖 Pertanyaan menarik!\n\nUntuk pertanyaan spesifik mengenai "${userText}", mari saya hubungkan Anda langsung dengan Panitia PMB / Admin Resmi STIKES Panca Bhakti via WhatsApp agar mendapatkan jawaban lengkap dan resmi!`
        : `🤖 Interesting question!\n\nFor specific information regarding "${userText}", let me connect you directly with the Admissions Admin on WhatsApp!`
    };
  };

  const handleSendMessage = (textToSend) => {
    const messageText = textToSend || inputMsg;
    if (!messageText.trim()) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: messageText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!textToSend) setInputMsg('');

    // Simulate AI thinking delay
    setTimeout(() => {
      const response = getBotResponse(messageText);
      const botMessage = {
        id: Date.now() + 1,
        sender: 'bot',
        text: response.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isWaRedirect: response.isWaRedirect || !response.matched,
        userQuery: messageText
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 500);
  };

  const openWhatsApp = (customQuery) => {
    const queryText = customQuery || 'Halo Admin STIKES Panca Bhakti, saya ingin bertanya info PMB 2026';
    const encoded = encodeURIComponent(queryText);
    window.open(`https://wa.me/${adminWaNumber}?text=${encoded}`, '_blank');
  };

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
        
        {/* Tooltip hint when closed */}
        {!isOpen && (
          <div 
            onClick={() => setIsOpen(true)}
            className="mb-2 px-3 py-1.5 rounded-xl bg-[#001f42] text-white text-xs font-bold shadow-xl border border-amber-500/40 flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform animate-bounce"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{lang === 'ID' ? 'Tanya AI / Admin STIKES' : 'Ask AI / STIKES Admin'}</span>
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`w-14 h-14 rounded-2xl shadow-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-110 relative ${
            isOpen 
              ? 'bg-rose-600 text-white rotate-90' 
              : 'bg-[#003265] text-[#c69214] border-2 border-[#c69214]'
          }`}
          title="Tanya AI / Admin STIKES"
        >
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <>
              <MessageSquare className="w-7 h-7" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-400 rounded-full border-2 border-[#001f42] animate-ping" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-400 rounded-full border-2 border-[#001f42]" />
            </>
          )}
        </button>

      </div>

      {/* Chat Window Modal */}
      {isOpen && (
        <div className={`fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[400px] h-[540px] rounded-2xl shadow-2xl border flex flex-col overflow-hidden animate-fadeIn ${
          isDarkMode 
            ? 'bg-[#001f42] border-blue-900 text-white' 
            : 'bg-white border-slate-200 text-slate-900'
        }`}>
          
          {/* Chat Header - UTokyo Navy Style */}
          <div className="bg-[#003265] text-white p-4 flex items-center justify-between border-b border-blue-900/60 shadow-md">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-xl bg-[#001f42] border border-[#c69214] flex items-center justify-center text-[#c69214] shadow">
                <Bot className="w-6 h-6" />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border-2 border-[#003265]" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm flex items-center gap-1.5">
                  <span>STIKES Smart AI Assistant</span>
                  <span className="px-1.5 py-0.2 rounded bg-[#c69214] text-slate-950 text-[9px] font-extrabold uppercase">ONLINE</span>
                </h3>
                <p className="text-[11px] text-slate-300">Layanan Informasi Kampus & WA Admin</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Messages Body */}
          <div className={`flex-1 p-4 overflow-y-auto space-y-3.5 text-xs ${
            isDarkMode ? 'bg-[#001733]' : 'bg-slate-50'
          }`}>
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div className="flex items-end gap-2 max-w-[88%]">
                  {msg.sender === 'bot' && (
                    <div className="w-7 h-7 rounded-lg bg-[#003265] text-[#c69214] flex items-center justify-center flex-shrink-0 font-bold mb-1 shadow-sm">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div className={`p-3 rounded-2xl leading-relaxed whitespace-pre-line shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-[#003265] text-white rounded-br-none border border-blue-800'
                      : (isDarkMode ? 'bg-[#00264d] text-slate-100 rounded-bl-none border border-blue-900/60' : 'bg-white text-slate-800 rounded-bl-none border border-slate-200')
                  }`}>
                    {msg.text}
                  </div>

                  {msg.sender === 'user' && (
                    <div className="w-7 h-7 rounded-lg bg-[#c69214] text-slate-950 flex items-center justify-center flex-shrink-0 font-bold mb-1 shadow-sm">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>

                <span className="text-[10px] text-slate-400 mt-1 px-1">
                  {msg.timestamp}
                </span>

                {/* Direct WA Redirect Button */}
                {msg.isWaRedirect && (
                  <div className="mt-2 pl-9 w-full">
                    <button
                      onClick={() => openWhatsApp(msg.userQuery ? `Halo Admin STIKES Panca Bhakti, tentang "${msg.userQuery}": mohon informasi selengkapnya` : 'Halo Admin STIKES Panca Bhakti, saya ingin tanya informasi PMB 2026')}
                      className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-transform hover:scale-[1.02]"
                    >
                      <PhoneCall className="w-4 h-4" />
                      <span>{lang === 'ID' ? 'Hubungi Admin WA (0823 5013 1717)' : 'Contact Admin WA Directly'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            ))}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestion Chips */}
          <div className={`p-2 border-t overflow-x-auto whitespace-nowrap flex gap-1.5 scrollbar-none ${
            isDarkMode ? 'bg-[#001f42] border-blue-900/60' : 'bg-slate-100 border-slate-200'
          }`}>
            {quickQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => {
                  if (q.includes('Admin WA')) {
                    openWhatsApp();
                  } else {
                    handleSendMessage(q);
                  }
                }}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-colors flex-shrink-0 flex items-center gap-1 ${
                  q.includes('Admin WA')
                    ? 'bg-emerald-600 text-white border-emerald-500 hover:bg-emerald-500'
                    : (isDarkMode ? 'bg-[#00264d] text-amber-300 border-blue-800 hover:bg-[#003265]' : 'bg-white text-[#003265] border-slate-300 hover:bg-slate-200')
                }`}
              >
                <span>{q}</span>
                <ChevronRight className="w-3 h-3 opacity-60" />
              </button>
            ))}
          </div>

          {/* Chat Input Field */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className={`p-3 border-t flex items-center gap-2 ${
              isDarkMode ? 'bg-[#001c38] border-blue-900/60' : 'bg-white border-slate-200'
            }`}
          >
            <input
              type="text"
              placeholder={lang === 'ID' ? 'Tanyakan seputar prodi, PMB, SPP, KIP...' : 'Ask about programs, admission, fees...'}
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              className={`flex-1 px-3 py-2 rounded-xl text-xs border focus:outline-none focus:ring-2 focus:ring-[#c69214] ${
                isDarkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
              }`}
            />
            <button
              type="submit"
              className="p-2 rounded-xl bg-[#c69214] hover:bg-amber-600 text-slate-950 font-bold transition-colors shadow"
              title="Kirim Pesan"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}
    </>
  );
}
