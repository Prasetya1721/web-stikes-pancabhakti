import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, 
  X, 
  Send, 
  Bot, 
  User, 
  ExternalLink, 
  Sparkles,
  HelpCircle,
  PhoneCall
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
        ? 'Halo! 👋 Selamat datang di Asisten Layanan Informasi STIKES Panca Bhakti Pontianak. Ada yang bisa saya bantu terkait Pendaftaran PMB 2026, Program Studi, Beasiswa KIP, atau Biaya Kuliah?' 
        : 'Hello! 👋 Welcome to STIKES Panca Bhakti Pontianak AI Assistant. How can I assist you with PMB Admissions 2026, Degree Programs, or KIP Scholarships?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      showOptions: true
    }
  ];

  const [messages, setMessages] = useState(defaultMessages);

  const quickQuestions = lang === 'ID' ? [
    'Bagaimana alur pendaftaran PMB 2026?',
    'Apa syarat Beasiswa KIP-Kuliah?',
    'Apa prodi Akreditasi UNGGUL?',
    'Berapa rincian biaya SPP kuliah?',
    'Di mana alamat lokasi kampus?',
    'Hubungi Admin WA Langsung'
  ] : [
    'How to apply for PMB 2026?',
    'What are KIP Scholarship requirements?',
    'Which program has UNGGUL Accreditation?',
    'What are the tuition fees?',
    'Where is the campus located?',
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

  // Knowledge Base AI Response Logic
  const getBotResponse = (userText) => {
    const query = userText.toLowerCase();

    // 1. Akreditasi & Prodi UNGGUL
    if (query.includes('unggul') || query.includes('akreditasi') || query.includes('prodi') || query.includes('program studi') || query.includes('jurusan')) {
      return {
        matched: true,
        text: lang === 'ID'
          ? '🏆 STIKES Panca Bhakti memiliki 4 Program Studi Unggulan:\n\n1. S1 Administrasi Kesehatan (Akreditasi UNGGUL dari LLDIKTI XI)\n2. D3 Kebidanan (Akreditasi Baik Sekali LAM-PTKes)\n3. S1 Keperawatan & Profesi Ners\n4. D3 Rekam Medis & Informasi Kesehatan (RMIK)\n\nProgram Studi S1 Administrasi Kesehatan meraih Piagam Akreditasi UNGGUL resmi di Ibu Kota Nusantara (IKN).'
          : '🏆 STIKES Panca Bhakti offers 4 flagship degree programs:\n\n1. S1 Healthcare Administration (UNGGUL Accredited)\n2. D3 Midwifery (Baik Sekali Accredited)\n3. S1 Nursing & Nurse Profession\n4. D3 Health Informatics (RMIK)'
      };
    }

    // 2. PMB & Pendaftaran
    if (query.includes('pmb') || query.includes('daftar') || query.includes('syarat') || query.includes('alur') || query.includes('pendaftaran') || query.includes('cbt') || query.includes('pmdk')) {
      return {
        matched: true,
        text: lang === 'ID'
          ? '🎓 Pendaftaran PMB TA 2026/2027 memiliki 3 Jalur:\n\n1. Jalur PMDK (Prestasi Rapor SMA/SMK Bebas Tes Tulis)\n2. Jalur Reguler (Ujian CBT Online dari Mana Saja)\n3. Jalur Beasiswa KIP-Kuliah (Bebas Biaya 100% dari Pemerintah)\n\nPendaftaran dapat dilakukan secara online melalui WhatsApp Admissions atau datang ke kampus.'
          : '🎓 PMB Admissions 2026/2027 offers 3 routes:\n\n1. PMDK Merit Route (High school report cards - No written test)\n2. Regular Route (Online CBT exam from anywhere)\n3. KIP-Kuliah Full Scholarship (100% free government aid)'
      };
    }

    // 3. Beasiswa KIP-Kuliah
    if (query.includes('kip') || query.includes('beasiswa') || query.includes('gratis') || query.includes('bantuan')) {
      return {
        matched: true,
        text: lang === 'ID'
          ? '🎁 Beasiswa KIP-Kuliah Kemendikbudristek RI:\n\n• Bebas Biaya SPP Kuliah 100% hingga lulus\n• Mendapatkan Uang Saku Bulanan\n• Terbuka untuk lulusan SMA/MA/SMK berprestasi pemegang KIP / KKS / PKH.\n\nKuota terbatas untuk mahasiswa baru STIKES Panca Bhakti!'
          : '🎁 KIP-Kuliah Full Scholarship:\n\n• 100% Free tuition fees\n• Monthly living allowance provided\n• Open for eligible high-achieving high school graduates.'
      };
    }

    // 4. Biaya Kuliah & SPP
    if (query.includes('biaya') || query.includes('spp') || query.includes('bayar') || query.includes('uang') || query.includes('rincian')) {
      return {
        matched: true,
        text: lang === 'ID'
          ? '💳 Estimasi Rincian Biaya Kuliah Semester 1:\n\n• S1 Adminkes: SPP Rp 4.500.000 / Semester\n• D3 Kebidanan: SPP Rp 4.800.000 / Semester\n• S1 Keperawatan: SPP Rp 5.500.000 / Semester\n• D3 Rekam Medis: SPP Rp 4.200.000 / Semester\n\n*Tersedia sistem cicilan fleksibel & skema Beasiswa KIP 100% Gratis.'
          : '💳 Estimated Semester 1 Tuition:\n\n• S1 Healthcare Admin: Rp 4,500,000 / sem\n• D3 Midwifery: Rp 4,800,000 / sem\n• S1 Nursing: Rp 5,500,000 / sem\n• D3 Health Informatics: Rp 4,200,000 / sem'
      };
    }

    // 5. Lokasi & Alamat
    if (query.includes('lokasi') || query.includes('alamat') || query.includes('peta') || query.includes('dimana') || query.includes('tempat')) {
      return {
        matched: true,
        text: lang === 'ID'
          ? '📍 Alamat Kampus STIKES Panca Bhakti Pontianak:\n\nJln. Arteri Supadio / A.Yani II, Kubu Raya - Pontianak, Kalimantan Barat 78391.\n\nLokasi sangat strategis dekat dengan RSUD dr. Soedarso & Pusat Kota Pontianak.'
          : '📍 Campus Address:\n\nJln. Arteri Supadio / A.Yani II, Kubu Raya - Pontianak, West Kalimantan 78391.'
      };
    }

    // 6. Rumah Sakit Mitra & Praktik
    if (query.includes('rs') || query.includes('rumah sakit') || query.includes('praktik') || query.includes('soedarso') || query.includes('alkadrie')) {
      return {
        matched: true,
        text: lang === 'ID'
          ? '🏥 Lahan Praktik Klinik & Kemitraan Utama:\n\n• RSUD dr. Soedarso Pontianak (RS Rujukan Utama Kalbar)\n• RSUD Sultan Syarif Mohamad Alkadrie\n• Pemadam Kebakaran Panca Bhakti (K3 & Safety)\n• Jaringan Puskesmas di Kota Pontianak & Kubu Raya'
          : '🏥 Clinical Partners:\n\n• RSUD dr. Soedarso Pontianak\n• RSUD Sultan Syarif Mohamad Alkadrie\n• Panca Bhakti Fire Dept (K3 Safety)'
      };
    }

    // 7. Directly asking for Admin WA
    if (query.includes('wa') || query.includes('admin') || query.includes('whatsapp') || query.includes('kontak') || query.includes('hubungi')) {
      return {
        matched: true,
        isWaRedirect: true,
        text: lang === 'ID'
          ? '📱 Anda dapat terhubung langsung dengan Panitia PMB / Admin STIKES Panca Bhakti via WhatsApp Hotline:\n\nWhatsApp: 0823 5013 1717 / 0852 4545 4545'
          : '📱 Contact STIKES Admissions Admin directly on WhatsApp Hotline: +62 823 5013 1717'
      };
    }

    // Fallback: Bot cannot answer -> Direct to WhatsApp Admin
    return {
      matched: false,
      isWaRedirect: true,
      text: lang === 'ID'
        ? '🤖 Maaf, saya belum menemukan jawaban pasti untuk pertanyaan tersebut.\n\nMari saya hubungkan Anda langsung dengan Panitia PMB / Admin Resmi STIKES Panca Bhakti via WhatsApp agar pertanyaan Anda dapat dijawab secara lengkap!'
        : '🤖 I apologize, I do not have the exact answer to your query.\n\nLet me connect you directly with the Admissions Admin via WhatsApp so you receive complete assistance!'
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
    }, 600);
  };

  const openWhatsApp = (customQuery) => {
    const queryText = customQuery || 'Halo Admin STIKES Panca Bhakti, saya ingin bertanya info pendaftaran PMB';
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
        <div className={`fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[380px] h-[520px] rounded-2xl shadow-2xl border flex flex-col overflow-hidden animate-fadeIn ${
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
                  <span>STIKES AI & Admin Bot</span>
                  <span className="px-1.5 py-0.2 rounded bg-[#c69214] text-slate-950 text-[9px] font-extrabold uppercase">ONLINE</span>
                </h3>
                <p className="text-[11px] text-slate-300">Respon Otomatis & Direct WA Admin</p>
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
                <div className="flex items-end gap-2 max-w-[85%]">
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

                {/* Direct WA Redirect Button if bot couldn't answer or asked for admin */}
                {msg.isWaRedirect && (
                  <div className="mt-2 pl-9 w-full">
                    <button
                      onClick={() => openWhatsApp(msg.userQuery ? `Halo Admin STIKES, tentang "${msg.userQuery}": saya ingin tanya rinciannya` : 'Halo Admin STIKES Panca Bhakti, saya ingin konsultasi PMB 2026')}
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
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-colors flex-shrink-0 ${
                  q.includes('Admin WA')
                    ? 'bg-emerald-600 text-white border-emerald-500 hover:bg-emerald-500'
                    : (isDarkMode ? 'bg-[#00264d] text-amber-300 border-blue-800 hover:bg-[#003265]' : 'bg-white text-[#003265] border-slate-300 hover:bg-slate-200')
                }`}
              >
                {q}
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
              placeholder={lang === 'ID' ? 'Ketik pertanyaan Anda di sini...' : 'Type your question here...'}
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
