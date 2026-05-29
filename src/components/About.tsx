"use client";

import { Award, Users, CheckCircle2, HeartHandshake, Sparkles } from "lucide-react";

export default function About() {
  const stats = [
    {
      icon: <Award className="text-brand-600 w-6 h-6" />,
      value: "5+",
      label: "Tahun Pengalaman",
      description: "Melayani digitalisasi bisnis sejak 2021.",
    },
    {
      icon: <Users className="text-brand-600 w-6 h-6" />,
      value: "150+",
      label: "Proyek Selesai",
      description: "Website, landing page, dan sistem custom.",
    },
    {
      icon: <HeartHandshake className="text-brand-600 w-6 h-6" />,
      value: "99%",
      label: "Kepuasan Klien",
      description: "Klien terus mempercayakan sistemnya pada kami.",
    },
  ];

  const highlights = [
    "Fokus pada Kebutuhan Nyata UMKM & Startup",
    "Solusi Terintegrasi yang Mudah Digunakan",
    "Keamanan Data & Performa Kecepatan Tinggi",
    "Transparansi Alur Kerja dan Biaya Pengerjaan",
  ];

  return (
    <section id="tentang" className="py-20 md:py-28 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Descriptive Text */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 border border-brand-100 text-brand-700 text-xs font-semibold mb-4">
              <Sparkles size={12} className="text-brand-600" />
              <span>Tentang Coding Studio</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight mb-6">
              Mitra Teknologi untuk Mendorong Pertumbuhan Bisnis Anda
            </h2>
            
            <p className="text-slate-600 text-base md:text-lg leading-relaxed mb-6">
              <strong>Coding Studio</strong> lahir sebagai software house yang berkomitmen menjembatani kebutuhan teknologi modern bagi pelaku usaha, institusi pendidikan, instansi, hingga startup kecil. Kami percaya bahwa digitalisasi berkualitas tinggi tidak harus rumit dan mahal.
            </p>
            
            <p className="text-slate-600 text-base leading-relaxed mb-8">
              Kami merancang dan membangun software dengan pendekatan <em>client-centric</em>—berfokus penuh pada penyelesaian masalah operasional Anda. Melalui kode yang bersih, arsitektur kokoh, dan UI/UX yang intuitif, kami membantu Anda menghemat waktu dan meningkatkan pendapatan.
            </p>

            {/* Checklist Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-8">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-brand-50 flex items-center justify-center text-brand-600 flex-shrink-0">
                    <CheckCircle2 size={14} className="stroke-[2.5]" />
                  </div>
                  <span className="text-sm font-semibold text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Beautiful Stats Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6 relative">
            {/* Background design elements */}
            <div className="absolute -top-10 -right-10 -z-10 w-48 h-48 rounded-full bg-brand-50 blur-2xl" />
            <div className="absolute -bottom-10 -left-10 -z-10 w-48 h-48 rounded-full bg-brand-100/50 blur-2xl" />
            
            <div className="text-slate-400 text-xs font-bold uppercase tracking-widest text-center lg:text-left mb-2">
              Pencapaian Kami
            </div>

            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-slate-50 border border-slate-200/60 p-6 rounded-2xl flex items-start gap-4 hover:border-brand-300 hover:bg-white hover:shadow-lg hover:shadow-slate-100 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-100 flex items-center justify-center flex-shrink-0 shadow-sm group-hover:bg-brand-50 group-hover:text-brand-700 transition-colors duration-300">
                  {stat.icon}
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-2xl font-extrabold text-slate-900 leading-tight">
                    {stat.value}
                  </span>
                  <span className="text-sm font-bold text-slate-800 mb-1">
                    {stat.label}
                  </span>
                  <span className="text-xs text-slate-500 leading-relaxed">
                    {stat.description}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
        
      </div>
    </section>
  );
}
