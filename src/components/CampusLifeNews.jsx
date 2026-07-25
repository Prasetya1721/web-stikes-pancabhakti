import React, { useState } from 'react';
import { 
  Calendar, 
  ArrowRight, 
  Share2, 
  X, 
  CheckCircle2, 
  User, 
  ExternalLink
} from 'lucide-react';

export default function CampusLifeNews({ isDarkMode, lang, t }) {
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [copiedShare, setCopiedShare] = useState(false);

  const n = t.news;

  const focusArticles = [
    {
      id: 1,
      title: lang === 'ID' ? 'STIKES Panca Bhakti Terima Piagam Penghargaan Akreditasi UNGGUL S1 Administrasi Kesehatan di IKN' : 'STIKES Panca Bhakti Awarded UNGGUL Accreditation in Healthcare Administration at IKN',
      date: 'July 24, 2026',
      category: 'awards',
      categoryTag: 'Medicine and Health • Awards',
      image: 'https://stipaba.ac.id/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-09-at-11.46.23.jpeg',
      snippet: lang === 'ID' ? 'Piagam Penghargaan diserahkan langsung oleh Kepala LLDIKTI XI Kalimantan pada Rapat Pimpinan PTS di Ibu Kota Nusantara (IKN).' : 'Charter presented by LLDIKTI XI Region Head at the Private University Leaders Meeting in Ibu Kota Nusantara (IKN).',
      content: lang === 'ID' ? `Pada tanggal 9 Mei 2026, dalam Rapat Koordinasi Pimpinan Perguruan Tinggi Swasta Wilayah XI Kalimantan bertempat di Ibu Kota Nusantara (IKN), Kepala LLDIKTI XI secara resmi menyerahkan Piagam Penghargaan atas raihan Akreditasi "UNGGUL" bagi Program Studi S1 Administrasi Kesehatan STIKES Panca Bhakti Pontianak.
      
Capaian ini menjadi bukti komitmen institusi dalam menyediakan pendidikan tinggi kesehatan bermutu tinggi, bertaraf nasional, serta siap mencetak manajer pelayanan kesehatan handal di Indonesia.` 
      : `On May 9, 2026, at the Coordination Meeting of Private University Leaders in Region XI Kalimantan held in Ibu Kota Nusantara (IKN), the Head of LLDIKTI XI officially presented the UNGGUL Accreditation Charter for the S1 Healthcare Administration Program of STIKES Panca Bhakti Pontianak.
      
This achievement reflects the institution's commitment to delivering high-quality healthcare education and preparing skilled healthcare managers across Indonesia.`,
      author: 'Office of Communications',
      officialUrl: 'https://stipaba.ac.id/stikes-panca-bhakti-akreditasi-unggul-administrasi-kesehatan/'
    },
    {
      id: 2,
      title: lang === 'ID' ? 'Pengabdian kepada Masyarakat S1 Administrasi Kesehatan di Panti Asuhan Bunda Pengharapan' : 'Community Health Outreach at Bunda Pengharapan Orphanage',
      date: 'July 18, 2026',
      category: 'press',
      categoryTag: 'Public Health • Press Release',
      image: 'https://stipaba.ac.id/wp-content/uploads/2026/07/WhatsApp-Image-2026-07-08-at-14.13.22-1.webp',
      snippet: lang === 'ID' ? 'Pelaksanaan Tri Dharma Perguruan Tinggi melalui edukasi PHBS, sosialisasi gizi seimbang, dan penyerahan fasilitas sanitasi.' : 'Fulfilling Tri Dharma higher education duties through health education, sanitation kits, and child nutrition socializations.',
      content: lang === 'ID' ? `Sebagai bentuk pelaksanaan Tri Dharma Perguruan Tinggi, Program Studi S1 Administrasi Kesehatan STIKES Panca Bhakti Pontianak menyelenggarakan kegiatan Pengabdian kepada Masyarakat (PKM) di Panti Asuhan Bunda Pengharapan.
      
Kegiatan meliputi edukasi PHBS, sosialisasi gizi seimbang anak sekolah, serta penyerahan bantuan fasilitas sanitasi dan paket kesehatan bagi penghuni panti.`
      : `Fulfilling higher education community outreach goals, the S1 Healthcare Administration program conducted outreach activities at Bunda Pengharapan Orphanage, providing healthy lifestyle education, child nutrition awareness, and sanitation facility donations.`,
      author: 'Department of Public Health',
      officialUrl: 'https://stipaba.ac.id/pengabdian-kepada-masyarakat-s1-administrasi-kesehatan-stikes-panca-bhakti-pontianak-di-panti-asuhan-bunda-pengharapan/'
    },
    {
      id: 3,
      title: lang === 'ID' ? 'Aksi Nyata Ekoteologi: 230 Peserta Tanam 1.000 Bibit Pohon di Rumah Pelangi Teluk Bakung' : 'Environmental Conservation: Planting 1,000 Trees at Rumah Pelangi',
      date: 'July 14, 2026',
      category: 'features',
      categoryTag: 'Environment & Sustainability',
      image: 'https://stipaba.ac.id/wp-content/uploads/2026/07/MVIMG_20260627_093607-scaled.webp',
      snippet: lang === 'ID' ? 'Mahasiswa & dosen berkolaborasi menanam 1.000 bibit pohon buah dan tanaman keras untuk pelestarian ekosistem Kalimantan Barat.' : 'Students & faculty collaborate to plant 1,000 fruit and timber tree seedlings for ecosystem conservation in West Kalimantan.',
      content: lang === 'ID' ? `Sebanyak 230 peserta dari STIKES Panca Bhakti Pontianak melaksanakan Aksi Nyata Ekoteologi melalui penanaman 1.000 bibit pohon di kawasan Rumah Pelangi Desa Teluk Bakung.
      
Aksi ini bertujuan menjaga kebersihan udara, mencegah potensi bencana banjir, dan mendukung pelestarian lingkungan hidup Kalbar.`
      : `Over 230 participants from STIKES Panca Bhakti planted 1,000 tree seedlings at Rumah Pelangi Teluk Bakung to promote environmental protection and flood prevention in West Kalimantan.`,
      author: 'Environment Task Force',
      officialUrl: 'https://stipaba.ac.id/aksi-nyata-ekoteologi-tanam-1000-bibit-pohon-rumah-pelangi/'
    },
    {
      id: 4,
      title: lang === 'ID' ? 'Serah Terima Praktik Mahasiswa S1 Administrasi Kesehatan & Keperawatan di RSUD dr. Soedarso' : 'Clinical Placement Handover at RSUD dr. Soedarso Referral Hospital',
      date: 'July 10, 2026',
      category: 'press',
      categoryTag: 'Clinical Practice • Medicine',
      image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
      snippet: lang === 'ID' ? 'Pengaplikasian tata kelola administrasi kesehatan & asuhan keperawatan di RS rujukan utama provinsi Kalbar.' : 'Applying health administration and nursing care protocols at the main provincial referral hospital.',
      content: lang === 'ID' ? `Mahasiswa S1 Administrasi Kesehatan dan Keperawatan STIKES Panca Bhakti resmi diserahterimakan untuk menjalani praktik klinik dan manajemen rumah sakit di RSUD dr. Soedarso Pontianak.`
      : `Students from Healthcare Administration and Nursing programs officially commenced clinical and hospital administration practicum rotations at RSUD dr. Soedarso Pontianak.`,
      author: 'Clinical Practice Board',
      officialUrl: 'https://stipaba.ac.id/serah-terima-praktik-mahasiswa-administrasi-kesehatan-rsud-soedarso/'
    },
    {
      id: 5,
      title: lang === 'ID' ? 'Pelatihan K3 Bersama Pemadam Kebakaran Panca Bhakti Pontianak' : 'Health & Safety (K3) Training with Panca Bhakti Fire Department',
      date: 'June 28, 2026',
      category: 'features',
      categoryTag: 'Health & Safety',
      image: 'https://stipaba.ac.id/wp-content/uploads/2026/04/WhatsApp-Image-2026-04-17-at-15.18.36-1.jpeg',
      snippet: lang === 'ID' ? 'Pelatihan Keselamatan dan Kesehatan Kerja (K3) serta simulasi penanggulangan keadaan darurat kebakaran di lingkungan kampus.' : 'Occupational health & safety training alongside emergency evacuation simulations for campus laboratory staff.',
      content: lang === 'ID' ? `STIKES Panca Bhakti menggelar Pelatihan K3 dan simulasi tanggap darurat kebakaran bersama Tim Pemadam Kebakaran Panca Bhakti Pontianak.`
      : `STIKES Panca Bhakti held occupational health, safety, and fire emergency evacuation training in collaboration with the Panca Bhakti Fire Department.`,
      author: 'K3 Center',
      officialUrl: 'https://stipaba.ac.id/pelatihan-k3-kampus-stikes/'
    },
    {
      id: 6,
      title: lang === 'ID' ? 'Wisuda Ke-XIX STIKES Panca Bhakti Pontianak Cetak Lulusan Siap Kerja' : '19th Commencement Ceremony Graduates Workforce-Ready Professionals',
      date: 'June 15, 2026',
      category: 'awards',
      categoryTag: 'Commencement & Awards',
      image: 'https://stipaba.ac.id/wp-content/uploads/2025/11/WhatsApp-Image-2025-11-25-at-14.55.52.jpeg',
      snippet: lang === 'ID' ? 'Prosesi Wisuda Ke-XIX meluluskan wisudawan prodi S1 Adminkes, D3 Kebidanan, S1 Keperawatan, dan D3 Rekam Medis.' : 'The 19th Commencement Ceremony graduated hundreds of Healthcare Admin, Midwifery, Nursing, and Informatics alumni.',
      content: lang === 'ID' ? `Prosesi Wisuda Ke-XIX STIKES Panca Bhakti Pontianak secara resmi mengukuhkan lulusan Sarjana & Diploma bidang kesehatan yang siap berkontribusi bagi masyarakat.`
      : `The 19th Commencement Ceremony of STIKES Panca Bhakti officially graduated healthcare professionals across Healthcare Administration, Midwifery, Nursing, and Health Informatics.`,
      author: 'Academic Senate',
      officialUrl: 'https://stipaba.ac.id/wisuda-ke-xix-stikes-panca-bhakti-pontianak/'
    }
  ];

  const categories = [
    { key: 'all', label: n.all },
    { key: 'press', label: n.press },
    { key: 'features', label: n.features },
    { key: 'awards', label: n.awards },
  ];

  const filteredArticles = activeCategory === 'all'
    ? focusArticles
    : focusArticles.filter(a => a.category === activeCategory);

  const handleShare = (article) => {
    const shareText = `${article.title} - STIKES FOCUS: ${article.officialUrl || window.location.href}`;
    navigator.clipboard.writeText(shareText);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 3000);
  };

  return (
    <section id="berita" className={`py-16 relative transition-colors ${isDarkMode ? 'bg-[#001936]' : 'bg-[#f7f9fc]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="px-2.5 py-1 rounded bg-[#003265] text-[#c69214] text-xs font-extrabold uppercase tracking-wider mb-2 inline-block">
              {n.badge}
            </span>
            <h2 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              {n.title}
            </h2>
            <div className="utokyo-heading-line" />
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeCategory === cat.key
                    ? 'bg-[#003265] text-[#c69214] border border-[#c69214]'
                    : (isDarkMode ? 'bg-[#00264d] text-slate-300 hover:text-white' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 shadow-sm')
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Focus Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((item) => (
            <article
              key={item.id}
              onClick={() => setSelectedArticle(item)}
              className={`utokyo-card rounded-xl border overflow-hidden cursor-pointer flex flex-col justify-between ${
                isDarkMode 
                  ? 'bg-[#002247] border-blue-900/60 text-white hover:border-[#c69214]' 
                  : 'bg-white border-slate-200 text-slate-900 hover:border-[#003265] shadow-sm'
              }`}
            >
              <div>
                <div className="relative h-48 overflow-hidden bg-slate-900">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80";
                    }}
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#001f42]/90 backdrop-blur-md text-amber-400 text-[10px] font-extrabold border border-white/10">
                    {item.categoryTag}
                  </div>
                </div>

                <div className="p-5">
                  <div className={`text-[11px] mb-1 flex items-center gap-1 font-medium ${
                    isDarkMode ? 'text-slate-400' : 'text-slate-500'
                  }`}>
                    <Calendar className="w-3.5 h-3.5 text-[#c69214]" /> {item.date}
                  </div>

                  <h3 className={`text-base font-bold line-clamp-2 mb-2 transition-colors leading-snug ${
                    isDarkMode ? 'hover:text-[#c69214]' : 'hover:text-[#003265]'
                  }`}>
                    {item.title}
                  </h3>

                  <p className={`text-xs line-clamp-2 leading-relaxed mb-4 ${
                    isDarkMode ? 'text-slate-300' : 'text-slate-600 font-medium'
                  }`}>
                    {item.snippet}
                  </p>
                </div>
              </div>

              <div className={`px-5 pb-4 pt-2 border-t flex items-center justify-between text-xs font-bold ${
                isDarkMode ? 'border-blue-900/30 text-amber-400' : 'border-slate-200 text-[#003265]'
              }`}>
                <span>{n.readStory}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </article>
          ))}
        </div>

        {/* View All Focus Stories Button */}
        <div className="mt-10 text-center">
          <a
            href="https://stipaba.ac.id"
            target="_blank"
            rel="noreferrer"
            className="btn-itb-more inline-flex items-center gap-2 px-8 py-3 rounded-lg font-bold text-xs uppercase tracking-wider transition-all"
          >
            <span>{n.browseAll}</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

      </div>

      {/* Detail Reading Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className={`w-full max-w-3xl rounded-2xl p-6 sm:p-8 shadow-2xl border relative my-8 ${
            isDarkMode ? 'bg-[#001f42] border-blue-900 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-6 right-6 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-4">
              <span className="px-3 py-1 rounded text-xs font-bold bg-[#c69214] text-slate-950">
                {selectedArticle.categoryTag}
              </span>
              <h3 className="text-2xl font-bold mt-3 leading-snug">{selectedArticle.title}</h3>
              <div className="flex items-center gap-3 text-xs text-slate-400 mt-2">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#c69214]" /> {selectedArticle.date}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-[#c69214]" /> {selectedArticle.author}
                </span>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden mb-6 h-64 sm:h-80 bg-slate-950">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80";
                }}
              />
            </div>

            <div className={`space-y-4 text-xs sm:text-sm leading-relaxed font-normal whitespace-pre-line mb-8 ${
              isDarkMode ? 'text-slate-300' : 'text-slate-700'
            }`}>
              {selectedArticle.content}
            </div>

            {copiedShare && (
              <div className="mb-4 p-3 rounded-xl bg-emerald-500/20 text-emerald-300 text-xs font-semibold flex items-center gap-2 border border-emerald-500/40">
                <CheckCircle2 className="w-4 h-4" />
                <span>Story URL copied to clipboard!</span>
              </div>
            )}

            <div className="pt-4 border-t border-blue-900/50 flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                onClick={() => handleShare(selectedArticle)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs flex items-center justify-center gap-2"
              >
                <Share2 className="w-4 h-4 text-amber-400" />
                <span>{n.shareBtn}</span>
              </button>

              <a
                href={selectedArticle.officialUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#003265] hover:bg-blue-900 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md"
              >
                <span>{n.openOriginal}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
