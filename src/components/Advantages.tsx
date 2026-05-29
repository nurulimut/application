"use client";

import { Palette, Zap, Lock, Eye, Check } from "lucide-react";

export default function Advantages() {
  const advantages = [
    {
      icon: <Palette className="text-white w-6 h-6" />,
      color: "from-blue-500 to-indigo-600 shadow-blue-500/20",
      title: "Desain Kustom & Modern",
      description: "Kami tidak menggunakan template murahan atau pasaran. Setiap baris desain dirancang khusus sesuai identitas brand Anda untuk citra profesional maksimal.",
    },
    {
      icon: <Zap className="text-white w-6 h-6" />,
      color: "from-amber-500 to-orange-600 shadow-orange-500/20",
      title: "Performa Cepat & SEO-Ready",
      description: "Menggunakan Next.js dan Tailwind CSS yang menghasilkan performa loading halaman instan. Halaman Anda siap bersaing di peringkat teratas pencarian Google.",
    },
    {
      icon: <Lock className="text-white w-6 h-6" />,
      color: "from-emerald-500 to-teal-600 shadow-emerald-500/20",
      title: "Keamanan Basis Data Kuat",
      description: "Kami menerapkan standar enkripsi terbaru dan validasi berlapis pada dashboard admin serta sistem internal untuk menjamin kerahasiaan data operasional.",
    },
    {
      icon: <Eye className="text-white w-6 h-6" />,
      color: "from-purple-500 to-pink-600 shadow-purple-500/20",
      title: "Proses Kerja Transparan",
      description: "Anda mendapatkan akses langsung ke repositori kode dan progres pengerjaan harian. Bebas khawatir, tanpa biaya siluman di akhir pengerjaan.",
    },
  ];

  return (
    <section id="keunggulan" className="py-20 md:py-28 bg-white scroll-mt-20 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -z-10 w-96 h-96 rounded-full bg-brand-50/40 blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="text-brand-600 text-sm font-bold uppercase tracking-wider bg-brand-50 px-3 py-1 rounded-full">
            Keunggulan Kami
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-4 mb-6 tracking-tight">
            Mengapa Harus Memilih Coding Studio?
          </h2>
          <p className="text-slate-600 text-base md:text-lg">
            Kami mengutamakan kualitas produk akhir dan kepuasan berkolaborasi di atas segalanya, demi mendukung sukses jangka panjang bisnis Anda.
          </p>
        </div>

        {/* Advantages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {advantages.map((adv, index) => (
            <div
              key={index}
              className="group p-8 rounded-3xl border border-slate-200/60 bg-white hover:border-brand-200 hover:shadow-xl hover:shadow-slate-100 transition-all duration-300 flex flex-col md:flex-row items-start gap-6 text-left"
            >
              {/* Icon Container with Gradient */}
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${adv.color} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300`}
              >
                {adv.icon}
              </div>

              {/* Text details */}
              <div className="flex flex-col">
                <h3 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-brand-600 transition-colors duration-200">
                  {adv.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  {adv.description}
                </p>

                {/* Subcheck list */}
                <div className="flex items-center gap-2 text-brand-600 text-xs font-bold mt-2">
                  <Check size={14} className="stroke-[3]" />
                  <span>Jaminan Kualitas Standar Industri</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Brand Promise Section */}
        <div className="mt-16 md:mt-24 border border-slate-200/60 bg-slate-50/50 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-around gap-6">
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1">
            <span className="text-2xl font-bold text-slate-900">Garansi Bug-Free</span>
            <span className="text-xs text-slate-500 font-medium">Pemeliharaan gratis selama 3 bulan pertama setelah serah terima sistem.</span>
          </div>
          <div className="w-px h-10 bg-slate-200 hidden md:block" />
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1">
            <span className="text-2xl font-bold text-slate-900">100% Hak Milik</span>
            <span className="text-xs text-slate-500 font-medium">Semua source code dan aset menjadi milik Anda sepenuhnya tanpa biaya royalti.</span>
          </div>
          <div className="w-px h-10 bg-slate-200 hidden md:block" />
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1">
            <span className="text-2xl font-bold text-slate-900">Bantuan Deploy</span>
            <span className="text-xs text-slate-500 font-medium">Kami bantu penuh proses hosting, konfigurasi server VPS, hingga domain.</span>
          </div>
        </div>

      </div>
    </section>
  );
}
