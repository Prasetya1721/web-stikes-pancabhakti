import React, { useState } from 'react';
import { 
  Building2, 
  Target, 
  Award, 
  X, 
  UserCheck, 
  HeartHandshake
} from 'lucide-react';

export default function AboutModal({ isOpen, onClose, isDarkMode, lang, t }) {
  const [activeTab, setActiveTab] = useState('visimisi');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className={`w-full max-w-4xl rounded-2xl p-6 sm:p-8 shadow-2xl border relative my-8 ${
        isDarkMode ? 'bg-[#001f42] border-blue-900 text-white' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-[#003265] text-[#c69214] flex items-center justify-center font-bold text-xl shadow-lg">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-2xl font-bold">
              {lang === 'ID' ? 'Tentang STIKES Panca Bhakti Pontianak' : 'About STIKES Panca Bhakti Pontianak'}
            </h3>
            <p className="text-xs text-[#c69214] font-bold">
              {lang === 'ID' ? 'Profil Resmi Institusi (stipaba.ac.id)' : 'Official Institutional Profile (stipaba.ac.id)'}
            </p>
          </div>
        </div>

        {/* Modal Sub-Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-blue-900/50 pb-4 mb-6">
          <button
            onClick={() => setActiveTab('visimisi')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'visimisi'
                ? 'bg-[#003265] text-[#c69214] shadow-md border border-[#c69214]'
                : 'bg-slate-800/60 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {lang === 'ID' ? 'Visi & Misi Institusi' : 'Mission & Vision'}
          </button>
          <button
            onClick={() => setActiveTab('ketua')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'ketua'
                ? 'bg-[#003265] text-[#c69214] shadow-md border border-[#c69214]'
                : 'bg-slate-800/60 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {lang === 'ID' ? 'Sambutan Ketua STIKES' : 'Office of the President'}
          </button>
          <button
            onClick={() => setActiveTab('yayasan')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'yayasan'
                ? 'bg-[#003265] text-[#c69214] shadow-md border border-[#c69214]'
                : 'bg-slate-800/60 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {lang === 'ID' ? 'Sambutan Ketua Yayasan' : 'Foundation Board Message'}
          </button>
          <button
            onClick={() => setActiveTab('struktur')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'struktur'
                ? 'bg-[#003265] text-[#c69214] shadow-md border border-[#c69214]'
                : 'bg-slate-800/60 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {lang === 'ID' ? 'Struktur Organisasi' : 'Offices & Administration'}
          </button>
        </div>

        {/* Tab 1: Visi Misi */}
        {activeTab === 'visimisi' && (
          <div className="space-y-6 text-xs sm:text-sm">
            <div className="p-5 rounded-xl bg-[#00264d] border border-blue-900/50">
              <h4 className="text-base font-bold text-amber-400 mb-2 flex items-center gap-2">
                <Target className="w-5 h-5 text-[#c69214]" /> {lang === 'ID' ? 'VISI INSTITUSI' : 'INSTITUTIONAL VISION'}
              </h4>
              <p className="text-slate-200 leading-relaxed font-medium">
                {lang === 'ID' 
                  ? '"Membangun Program Studi Kesehatan Yang Unggul Dalam Menghasilkan Lulusan Dengan Kemampuan Profesional untuk Bertindak Sebagai Tenaga Kesehatan yang Berkualitas, Profesional, serta Mampu bersaing di ERA Globalisasi."'
                  : '"Developing superior healthcare study programs producing professional graduates competent to act as high-quality, professional, and globally competitive health personnel."'}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800">
              <h4 className="text-base font-bold text-amber-400 mb-3 flex items-center gap-2">
                <Award className="w-5 h-5 text-[#c69214]" /> {lang === 'ID' ? 'MISI INSTITUSI' : 'INSTITUTIONAL MISSION'}
              </h4>
              <ol className="space-y-2.5 text-slate-300">
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded bg-[#003265] text-[#c69214] font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">1</span>
                  <span>{lang === 'ID' ? 'Menyelenggarakan dan mengembangkan tridharma perguruan tinggi di bidang kesehatan yang terintegrasi serta mampu bersaing secara global.' : 'Executing integrated higher education duties in health sciences competitive at the global level.'}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded bg-[#003265] text-[#c69214] font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">2</span>
                  <span>{lang === 'ID' ? 'Menghasilkan lulusan tenaga kesehatan yang mampu mengelola pelayanan kesehatan secara bermutu, handal, dan profesional.' : 'Graduating healthcare professionals capable of managing high-quality, reliable, and professional medical services.'}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded bg-[#003265] text-[#c69214] font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">3</span>
                  <span>{lang === 'ID' ? 'Menghasilkan karya ilmiah, inovasi teknologi kesehatan, serta publikasi riset bereputasi di tingkat nasional dan internasional.' : 'Producing scientific work, digital health technology innovations, and reputable research publications.'}</span>
                </li>
              </ol>
            </div>
          </div>
        )}

        {/* Tab 2: Sambutan Ketua STIKES */}
        {activeTab === 'ketua' && (
          <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
            <div className="flex items-center gap-4 mb-4 p-4 rounded-xl bg-[#00264d] border border-blue-900/50">
              <div className="w-12 h-12 rounded-xl bg-[#003265] text-[#c69214] font-black text-xl flex items-center justify-center">
                <UserCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-base text-white">
                  {lang === 'ID' ? 'Sambutan Ketua STIKES Panca Bhakti Pontianak' : 'Message from the President of STIKES Panca Bhakti'}
                </h4>
                <span className="text-xs text-amber-400">Office of the President</span>
              </div>
            </div>
            <p>
              {lang === 'ID'
                ? 'Puji dan syukur kita panjatkan ke hadirat Tuhan Yang Maha Esa atas rahmat dan karunia-Nya sehingga seluruh civitas akademika STIKES Panca Bhakti Pontianak dapat secara konsisten mengemban amanah mulia di bidang pendidikan tinggi kesehatan di Kalimantan Barat.'
                : 'Welcome to STIKES Panca Bhakti Pontianak. As a premier health sciences institution, we are dedicated to advancing medical education, clinical research, and community public health in West Kalimantan.'}
            </p>
            <p>
              {lang === 'ID'
                ? 'Sebagai kampus pencetak tenaga medis tepercaya, STIKES Panca Bhakti terus berinovasi meningkatkan mutu kurikulum, sarana praktikum berbasis standar rumah sakit tipe B, serta jejaring kerjasama klinik nasional dan internasional. Capaian Akreditasi UNGGUL pada Program Studi S1 Administrasi Kesehatan menjadi bukti komitmen institusi.'
                : 'Our UNGGUL Accreditation award presented in Ibu Kota Nusantara (IKN) reflects our commitment to providing world-class health administration, midwifery, nursing, and health informatics education.'}
            </p>
          </div>
        )}

        {/* Tab 3: Sambutan Yayasan */}
        {activeTab === 'yayasan' && (
          <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
            <div className="flex items-center gap-4 mb-4 p-4 rounded-xl bg-[#00264d] border border-blue-900/50">
              <div className="w-12 h-12 rounded-xl bg-[#003265] text-[#c69214] font-black text-xl flex items-center justify-center">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-base text-white">
                  {lang === 'ID' ? 'Kata Sambutan Ketua Yayasan Panca Bhakti' : 'Message from the Board of Trustees'}
                </h4>
                <span className="text-xs text-amber-400">Board of Trustees</span>
              </div>
            </div>
            <p>
              {lang === 'ID'
                ? 'Yayasan Panca Bhakti Pontianak senantiasa berkomitmen penuh dalam mendukung seluruh sarana prasarana, gedung kuliah, laboratorium, serta fasilitas asrama mahasiswa bagi STIKES Panca Bhakti Pontianak.'
                : 'The Panca Bhakti Foundation remains steadfastly committed to supporting campus infrastructure, clinical laboratories, student dormitories, and educational scholarships.'}
            </p>
          </div>
        )}

        {/* Tab 4: Struktur Organisasi */}
        {activeTab === 'struktur' && (
          <div className="space-y-4">
            <h4 className="font-bold text-base text-white mb-3">
              {lang === 'ID' ? 'Struktur Organisasi STIKES Panca Bhakti' : 'Offices & Administration Structure'}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-900 border border-blue-900/40">
                <span className="text-[#c69214] font-bold block">{lang === 'ID' ? 'Ketua STIKES' : 'Office of the President'}</span>
                <span className="text-slate-200">{lang === 'ID' ? 'Pimpinan Tertinggi Akademik & Manajerial' : 'Chief Academic & Executive Leadership'}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900 border border-blue-900/40">
                <span className="text-[#c69214] font-bold block">{lang === 'ID' ? 'Wakil Ketua I (Akademik)' : 'Vice President (Academic Affairs)'}</span>
                <span className="text-slate-200">{lang === 'ID' ? 'Kurikulum, SPMI, & Pembelajaran' : 'Curriculum, Quality Assurance, & Learning'}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900 border border-blue-900/40">
                <span className="text-[#c69214] font-[#c69214] font-bold block">{lang === 'ID' ? 'Wakil Ketua II (Keuangan & SDM)' : 'Vice President (Finance & HR)'}</span>
                <span className="text-slate-200">{lang === 'ID' ? 'Pengelolaan Anggaran & Kepegawaian (SIMPEG)' : 'Financial Management & Personnel System'}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900 border border-blue-900/40">
                <span className="text-[#c69214] font-bold block">{lang === 'ID' ? 'Wakil Ketua III (Kemahasiswaan & Alumni)' : 'Vice President (Student Affairs)'}</span>
                <span className="text-slate-200">{lang === 'ID' ? 'Organisasi Mahasiswa, Beasiswa & Tracer Study' : 'Student Organizations, Scholarships, & Alumni'}</span>
              </div>
            </div>
          </div>
        )}

        <div className="pt-6 border-t border-blue-900/50 mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-lg bg-[#003265] text-[#c69214] hover:bg-blue-900 font-bold text-xs shadow-md border border-[#c69214]"
          >
            {lang === 'ID' ? 'Tutup Informasi' : 'Close Window'}
          </button>
        </div>

      </div>
    </div>
  );
}
