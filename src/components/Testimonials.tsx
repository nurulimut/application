"use client";

import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Bapak Budi Santoso",
      role: "Kepala Sekolah SMA Nusantara",
      company: "Lembaga Pendidikan",
      avatarBg: "bg-blue-100 text-blue-700",
      avatarInitials: "BS",
      quote: "Sistem akademik (SIAKAD) yang dibangun oleh Coding Studio sangat membantu transparansi nilai siswa dan absensi harian. Guru, siswa, hingga wali murid sangat terbantu karena antarmukanya mudah diakses di smartphone.",
      rating: 5,
    },
    {
      name: "Ibu Siti Rahmawati",
      role: "Founder TaniMakmur",
      company: "UMKM Pertanian Lokal",
      avatarBg: "bg-emerald-100 text-emerald-700",
      avatarInitials: "SR",
      quote: "Landing page dari Coding Studio benar-benar mengubah cara kami jualan online. Konversinya luar biasa tinggi berkat integrasi checkout WhatsApp yang cepat. Sekarang orderan masuk terus tanpa putus!",
      rating: 5,
    },
    {
      name: "Ahmad Zulkarnain",
      role: "Co-Founder & CTO EduSmart",
      company: "Startup EdTech",
      avatarBg: "bg-indigo-100 text-indigo-700",
      avatarInitials: "AZ",
      quote: "Dashboard analitik kami rampung tepat waktu dengan kode terstruktur yang sangat rapi. Tim kami tidak mengalami kesulitan sama sekali untuk memelihara kodenya karena dokumentasi serah terimanya sangat lengkap.",
      rating: 5,
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-white text-slate-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="text-brand-600 text-sm font-bold uppercase tracking-wider bg-brand-50 px-3 py-1 rounded-full">
            Testimoni Klien
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold mt-4 mb-6 tracking-tight">
            Apa Kata Mereka Tentang Kerja Sama Kami?
          </h2>
          <p className="text-slate-600 text-base md:text-lg">
            Keberhasilan digitalisasi klien adalah tolok ukur kesuksesan kami. Berikut adalah umpan balik jujur dari para mitra yang telah bertumbuh bersama.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <div
              key={index}
              className="bg-slate-50 border border-slate-200/50 p-8 rounded-3xl flex flex-col justify-between hover:border-brand-200 hover:bg-white hover:shadow-xl hover:shadow-slate-100 transition-all duration-300 relative group"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-8 text-slate-200 group-hover:text-brand-100 transition-colors duration-300">
                <Quote size={40} className="stroke-[1.5]" />
              </div>

              <div>
                {/* Rating Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(test.rating)].map((_, rIdx) => (
                    <Star key={rIdx} size={16} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-slate-700 text-sm leading-relaxed italic mb-8 relative z-10 text-left">
                  "{test.quote}"
                </p>
              </div>

              {/* Client Info */}
              <div className="flex items-center gap-4 border-t border-slate-100 pt-6 mt-auto text-left">
                {/* Avatar */}
                <div className={`w-12 h-12 rounded-2xl ${test.avatarBg} flex items-center justify-center font-extrabold text-sm shadow-sm flex-shrink-0`}>
                  {test.avatarInitials}
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-extrabold text-slate-900 leading-tight">
                    {test.name}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    {test.role}
                  </span>
                  <span className="text-[10px] font-bold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-md mt-1 self-start">
                    {test.company}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
