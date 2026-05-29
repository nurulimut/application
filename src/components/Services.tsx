"use client";

import { Globe, FileSpreadsheet, LayoutDashboard, Cpu, ArrowRight, MessageSquareCode } from "lucide-react";

export default function Services() {
  const whatsappUrl = "https://wa.me/6281234567890?text=Halo%20Coding%20Studio%2C%20saya%20tertarik%20untuk%20tanya%20layanan%20pembuatan%20website%2Fsistem.";

  const services = [
    {
      icon: <Globe className="text-brand-600 w-8 h-8" />,
      title: "Jasa Pembuatan Website",
      description: "Company profile, portal berita, sistem akademik, atau website e-commerce yang cepat, aman, responsif, dan ramah SEO.",
      badge: "UMKM & Sekolah",
      price: "Mulai Rp 1.5 Jt",
      time: "Estimasi 5-10 Hari",
      features: ["Desain SEO Friendly", "CMS Manajemen Konten", "Integrasi Media Sosial", "Domain & SSL Gratis 1 Thn"],
    },
    {
      icon: <FileSpreadsheet className="text-brand-600 w-8 h-8" />,
      title: "Landing Page Modern",
      description: "Halaman penawaran khusus dengan tingkat konversi tinggi untuk peluncuran produk baru, iklan digital (Ads), maupun promo musiman.",
      badge: "Startup & Bisnis",
      price: "Mulai Rp 999 Ribu",
      time: "Estimasi 3-5 Hari",
      features: ["High Conversion UX", "Fast Loading Speed", "Integrasi Pixel & Analytics", "Tombol Direct WhatsApp"],
    },
    {
      icon: <LayoutDashboard className="text-brand-600 w-8 h-8" />,
      title: "Dashboard Admin",
      description: "Panel kontrol interaktif untuk rekapitulasi data penjualan, inventori barang, visualisasi grafik interaktif, dan manajemen pengguna.",
      badge: "Instansi & UKM",
      price: "Mulai Rp 4.5 Jt",
      time: "Estimasi 14-25 Hari",
      features: ["Grafik & Chart Interaktif", "Ekspor PDF/Excel Otomatis", "Sistem Hak Akses (RBAC)", "API Integration Ready"],
    },
    {
      icon: <Cpu className="text-brand-600 w-8 h-8" />,
      title: "Sistem Internal Kustom",
      description: "Sistem absensi, inventarisasi, payroll, aplikasi CRM, ERP, atau aplikasi internal khusus yang dirancang mengikuti SOP bisnis Anda.",
      badge: "UMKM & Startup",
      price: "Hubungi Kami",
      time: "Estimasi 20+ Hari",
      features: ["Sesuai SOP Internal Anda", "Keamanan Basis Data Lanjut", "Arsitektur Skalabel", "Pelatihan Pengoperasian"],
    },
  ];

  return (
    <section id="layanan" className="py-20 md:py-28 bg-slate-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="text-brand-600 text-sm font-bold uppercase tracking-wider bg-brand-50 px-3 py-1 rounded-full">
            Layanan Utama Kami
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-4 mb-6 tracking-tight">
            Solusi Digital Lengkap untuk Meningkatkan Produktivitas
          </h2>
          <p className="text-slate-600 text-base md:text-lg">
            Kami menghadirkan berbagai jenis pengembangan perangkat lunak berkualitas tinggi yang disesuaikan dengan kebutuhan unik institusi atau bisnis Anda.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white border border-slate-200/60 p-8 rounded-3xl shadow-sm hover:shadow-xl hover:border-brand-200 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Card Accent Top Line */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-500 to-brand-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div>
                {/* Header row */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-brand-50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <span className="text-[10px] font-bold text-brand-700 bg-brand-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {service.badge}
                  </span>
                </div>

                {/* Title & Desc */}
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-brand-600 transition-colors duration-200">
                  {service.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features list */}
                <div className="border-t border-slate-100 pt-5 mb-8">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">FITUR UTAMA:</div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium text-slate-700">
                    {service.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-500 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Pricing & CTA */}
              <div className="border-t border-slate-100 pt-5 flex flex-wrap items-center justify-between gap-4 mt-auto">
                <div className="flex flex-col text-left">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{service.time}</span>
                  <span className="text-base font-extrabold text-brand-700">{service.price}</span>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4.5 py-2.5 rounded-full text-xs font-bold text-slate-700 bg-slate-50 hover:bg-brand-600 hover:text-white border border-slate-200 hover:border-transparent transition-all duration-300 group/btn"
                >
                  <span>Pesan Sekarang</span>
                  <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </a>
              </div>

            </div>
          ))}
        </div>

        {/* Custom banner beneath services */}
        <div className="mt-16 bg-gradient-to-r from-brand-600 to-brand-800 rounded-3xl p-8 md:p-12 text-white shadow-xl shadow-brand-600/10 flex flex-col md:flex-row items-center justify-between gap-8 text-left">
          <div className="max-w-xl">
            <h4 className="text-xl md:text-2xl font-bold mb-3">Butuh solusi kustom yang tidak ada di daftar atas?</h4>
            <p className="text-white/80 text-sm md:text-base leading-relaxed">
              Tim analis dan developer kami siap berdiskusi untuk merumuskan sistem atau website yang 100% pas dengan skema bisnis spesifik Anda.
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-brand-700 hover:bg-slate-50 px-6 py-4 rounded-full text-sm font-bold shadow-lg transition-transform hover:-translate-y-0.5"
          >
            <MessageSquareCode size={18} />
            <span>Konsultasi Kustom Gratis</span>
          </a>
        </div>

      </div>
    </section>
  );
}
