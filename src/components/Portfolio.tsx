"use client";

import { useState } from "react";
import { ArrowUpRight, GraduationCap, Sprout, Building2, Stethoscope, Terminal } from "lucide-react";

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("Semua");

  const categories = ["Semua", "Website", "Landing Page", "Dashboard", "Sistem Internal"];

  const projects = [
    {
      title: "SIAKAD SMA Nusantara",
      category: "Sistem Internal",
      subCategory: "Sekolah",
      description: "Sistem Informasi Akademik terpadu untuk pendataan nilai siswa, absensi kehadiran, raport digital, dan database guru/staf secara tersentralisasi.",
      tags: ["Next.js", "PostgreSQL", "Tailwind CSS"],
      icon: <GraduationCap size={24} className="text-white" />,
      color: "from-blue-600 to-indigo-700",
      mockupType: "school",
    },
    {
      title: "Landing Page TaniMakmur",
      category: "Landing Page",
      subCategory: "UMKM / Pertanian",
      description: "Halaman kampanye pemasaran produk organik pertanian lokal dengan integrasi WhatsApp checkout, menghasilkan peningkatan lead penjualan hingga 140%.",
      tags: ["React", "Tailwind CSS", "SEO Optimized"],
      icon: <Sprout size={24} className="text-white" />,
      color: "from-emerald-500 to-teal-600",
      mockupType: "farm",
    },
    {
      title: "Admin Dashboard EduSmart",
      category: "Dashboard",
      subCategory: "Startup",
      description: "Dashboard pemantauan analitik performa materi kursus online, tingkat penyelesaian siswa, rekapitulasi data langganan bulanan, dan pelaporan keuangan.",
      tags: ["Next.js", "ChartJS", "Tailwind CSS"],
      icon: <Terminal size={24} className="text-white" />,
      color: "from-brand-600 to-blue-800",
      mockupType: "dashboard",
    },
    {
      title: "KlinikSehat ERP Portal",
      category: "Sistem Internal",
      subCategory: "Instansi Kesehatan",
      description: "Sistem internal manajemen antrean pasien terintegrasi rekam medis (EHR), penjadwalan dokter, kasir pembayaran obat, dan inventori apotik.",
      tags: ["TypeScript", "Node.js", "PostgreSQL"],
      icon: <Stethoscope size={24} className="text-white" />,
      color: "from-rose-500 to-pink-600",
      mockupType: "health",
    },
    {
      title: "Portal Informasi Desa Pintar",
      category: "Website",
      subCategory: "Instansi Pemerintah",
      description: "Website portal informasi layanan administrasi kependudukan desa, berita publikasi, transparansi penggunaan anggaran dana desa, dan pengaduan warga.",
      tags: ["Next.js", "Sanity CMS", "Tailwind CSS"],
      icon: <Building2 size={24} className="text-white" />,
      color: "from-cyan-500 to-brand-700",
      mockupType: "village",
    },
  ];

  const filteredProjects = activeCategory === "Semua"
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-20 md:py-28 bg-slate-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-brand-600 text-sm font-bold uppercase tracking-wider bg-brand-50 px-3 py-1 rounded-full">
            Portfolio Pilihan
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-4 mb-6 tracking-tight">
            Karya Terbaik yang Mendorong Digitalisasi Sukses
          </h2>
          <p className="text-slate-600 text-base md:text-lg">
            Intip portofolio proyek perangkat lunak pilihan kami yang telah dideploy dengan andal untuk memecahkan hambatan operasional dan meningkatkan pertumbuhan klien.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-16 max-w-2xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-brand-600 text-white shadow-md shadow-brand-600/10 scale-105"
                  : "bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className="bg-white border border-slate-200/60 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:border-brand-200 transition-all duration-300 flex flex-col group"
            >
              
              {/* Premium Tailwind Graphic Container (Mockup Preview) instead of static image */}
              <div className={`h-48 bg-gradient-to-br ${project.color} p-4 flex flex-col justify-between relative overflow-hidden group-hover:brightness-105 transition-all duration-300`}>
                {/* Decorative background grid pattern */}
                <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:14px_14px]" />
                
                {/* Top Badge details */}
                <div className="flex justify-between items-center z-10">
                  <span className="text-[9px] font-bold text-white/90 bg-white/20 backdrop-blur px-2.5 py-1 rounded-full uppercase tracking-widest">
                    {project.subCategory}
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-white/10 backdrop-blur flex items-center justify-center text-white">
                    {project.icon}
                  </div>
                </div>

                {/* Simulated UI Content depending on project type */}
                <div className="w-full bg-white/90 backdrop-blur-md rounded-xl p-3 shadow-lg border border-white/40 z-10 flex flex-col gap-1.5 transition-transform duration-300 group-hover:translate-y-[-4px]">
                  
                  {project.mockupType === "school" && (
                    <>
                      <div className="flex justify-between items-center text-[7px] text-slate-500 font-bold border-b border-slate-100 pb-1">
                        <span>🏫 SMA NUSANTARA</span>
                        <span className="text-emerald-600 font-extrabold flex items-center gap-0.5"><span className="w-1 h-1 rounded-full bg-emerald-500" /> ONLINE</span>
                      </div>
                      <div className="flex items-center gap-2 py-0.5">
                        <div className="w-7 h-7 rounded bg-indigo-100 flex items-center justify-center text-[10px] font-extrabold text-indigo-700">1.2K</div>
                        <div className="flex flex-col text-left gap-0.5">
                          <span className="text-[6px] text-slate-400 font-bold uppercase leading-none">Total Siswa Aktif</span>
                          <span className="text-[8px] text-slate-800 font-extrabold leading-none">Database Terkoneksi</span>
                        </div>
                      </div>
                    </>
                  )}

                  {project.mockupType === "farm" && (
                    <>
                      <div className="flex justify-between items-center text-[7px] text-slate-500 font-bold border-b border-slate-100 pb-1">
                        <span>🌱 TANIMAKMUR SHOP</span>
                        <span className="text-brand-600">★ 4.9 (88 Review)</span>
                      </div>
                      <div className="flex items-center justify-between text-[7px] py-1">
                        <div className="flex flex-col">
                          <span className="text-[6px] text-slate-400 font-bold">Beras Pandan Wangi</span>
                          <span className="font-extrabold text-slate-800 text-[8px]">Rp 65.000 / 5kg</span>
                        </div>
                        <div className="px-2 py-1 bg-emerald-600 text-white rounded font-bold text-[6px]">Beli via WA</div>
                      </div>
                    </>
                  )}

                  {project.mockupType === "dashboard" && (
                    <>
                      <div className="flex justify-between items-center text-[7px] text-slate-500 font-bold border-b border-slate-100 pb-1">
                        <span>📊 EDUSMART ANALYTICS</span>
                        <span className="text-[6px] font-bold bg-indigo-100 text-indigo-800 px-1 py-0.5 rounded">V2.4</span>
                      </div>
                      <div className="h-6 flex items-end gap-1 pt-1 justify-between">
                        <div className="w-4 bg-indigo-100 h-[20%] rounded" />
                        <div className="w-4 bg-indigo-200 h-[45%] rounded" />
                        <div className="w-4 bg-indigo-300 h-[65%] rounded" />
                        <div className="w-4 bg-brand-600 h-[90%] rounded" />
                      </div>
                    </>
                  )}

                  {project.mockupType === "health" && (
                    <>
                      <div className="flex justify-between items-center text-[7px] text-slate-500 font-bold border-b border-slate-100 pb-1">
                        <span>🏥 ERP KLINIKSEHAT</span>
                        <span className="text-rose-600 font-bold">2 ANTRIAN</span>
                      </div>
                      <div className="flex justify-between items-center text-[7px] py-0.5">
                        <span className="text-slate-600">Dokter Jaga: <strong>Dr. Andi</strong></span>
                        <span className="bg-rose-50 text-rose-700 px-1 py-0.5 rounded font-extrabold text-[6px]">Spesialis Anak</span>
                      </div>
                    </>
                  )}

                  {project.mockupType === "village" && (
                    <>
                      <div className="flex justify-between items-center text-[7px] text-slate-500 font-bold border-b border-slate-100 pb-1">
                        <span>🏡 PORTAL DESA PINTAR</span>
                        <span className="text-cyan-700 font-bold">LAYANAN MANDIRI</span>
                      </div>
                      <div className="flex items-center gap-1.5 py-0.5">
                        <div className="h-3 w-10 bg-slate-100 rounded text-[5px] text-slate-500 flex items-center justify-center font-bold">Buat KTP</div>
                        <div className="h-3 w-10 bg-slate-100 rounded text-[5px] text-slate-500 flex items-center justify-center font-bold">Pengantar</div>
                        <div className="h-3 w-10 bg-slate-100 rounded text-[5px] text-slate-500 flex items-center justify-center font-bold">KK Baru</div>
                      </div>
                    </>
                  )}

                </div>
              </div>

              {/* Text Card Content */}
              <div className="p-6 flex flex-col justify-between flex-1 text-left">
                <div>
                  {/* Category marker */}
                  <span className="text-[10px] font-extrabold text-brand-600 uppercase tracking-widest block mb-2">
                    {project.category}
                  </span>
                  
                  {/* Project Title */}
                  <h3 className="text-lg font-bold text-slate-900 mb-2.5 flex items-center justify-between group-hover:text-brand-600 transition-colors duration-200">
                    <span>{project.title}</span>
                    <ArrowUpRight size={18} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 text-brand-600" />
                  </h3>
                  
                  {/* Project description */}
                  <p className="text-slate-600 text-xs leading-relaxed mb-5">
                    {project.description}
                  </p>
                </div>

                {/* Tech tags */}
                <div className="border-t border-slate-100 pt-4 mt-auto">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-slate-50 text-slate-600 text-[10px] font-bold px-2.5 py-1 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
