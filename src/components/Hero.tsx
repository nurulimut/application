"use client";

import { ArrowRight, MessageSquareCode, CheckCircle2, Monitor, ShieldCheck, Sparkles, Terminal } from "lucide-react";

export default function Hero() {
  const whatsappUrl = "https://wa.me/6281234567890?text=Halo%20Coding%20Studio%2C%20saya%20tertarik%20untuk%20konsultasi%20pembuatan%20website%2Fsistem.";

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-radial from-brand-50/50 via-white to-white">
      {/* Decorative blurred background shapes */}
      <div className="absolute top-0 right-0 -z-10 w-[600px] h-[600px] rounded-full bg-brand-100/40 blur-3xl" />
      <div className="absolute -bottom-20 left-10 -z-10 w-[400px] h-[400px] rounded-full bg-brand-50/70 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 border border-brand-100 text-brand-700 text-xs font-semibold mb-6 shadow-sm shadow-brand-100/50">
              <Sparkles size={14} className="animate-pulse" />
              <span>Mitra Transformasi Digital Terbaik Anda</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-5xl xl:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15] mb-6">
              Bikin Website & <br />
              <span className="text-gradient">Sistem Internal Custom</span> <br />
              Tanpa Ribet untuk Bisnis Anda.
            </h1>

            {/* Description */}
            <p className="text-lg text-slate-600 leading-relaxed mb-8 max-w-xl">
              Coding Studio membantu <strong>UMKM, sekolah, instansi, dan startup kecil</strong> menghadirkan landing page modern, dashboard admin interaktif, serta sistem internal terintegrasi yang andal, cepat, dan teroptimasi SEO.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-8">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-bold text-white bg-brand-600 hover:bg-brand-700 shadow-lg shadow-brand-600/20 hover:shadow-xl hover:shadow-brand-600/30 transition-all duration-200 gap-2.5 hover:-translate-y-0.5 active:translate-y-0"
              >
                <MessageSquareCode size={20} />
                <span>Konsultasi Gratis via WhatsApp</span>
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-bold text-slate-700 bg-slate-50 border border-slate-200 hover:bg-slate-100 transition-all duration-200 gap-2"
              >
                <span>Lihat Portfolio</span>
                <ArrowRight size={18} />
              </a>
            </div>

            {/* Bullet points trust badge */}
            <div className="flex flex-wrap gap-x-6 gap-y-3 pt-4 border-t border-slate-100 w-full">
              <div className="flex items-center gap-2 text-slate-600 text-sm font-medium">
                <CheckCircle2 size={16} className="text-brand-600" />
                <span>100% Desain Kustom</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 text-sm font-medium">
                <CheckCircle2 size={16} className="text-brand-600" />
                <span>SEO & Speed Teroptimasi</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 text-sm font-medium">
                <CheckCircle2 size={16} className="text-brand-600" />
                <span>Dukungan Teknis Penuh</span>
              </div>
            </div>
          </div>

          {/* Hero Right Visuals (Pure CSS/Tailwind Mockups) */}
          <div className="lg:col-span-5 relative w-full flex items-center justify-center">
            <div className="relative w-full max-w-[500px] h-[360px] md:h-[420px] bg-slate-100 rounded-3xl p-3 shadow-2xl shadow-slate-900/10 border border-slate-200/50 overflow-hidden group">
              
              {/* Browser Header Bar */}
              <div className="flex items-center justify-between px-3 pb-3 border-b border-slate-200">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-emerald-400" />
                </div>
                <div className="w-1/2 h-5 rounded bg-white text-[9px] text-slate-400 flex items-center justify-center font-mono border border-slate-200/50">
                  admin.codingstudio.id/dashboard
                </div>
                <div className="w-4" />
              </div>

              {/* Inner Mockup Content */}
              <div className="bg-white h-full p-4 overflow-hidden rounded-b-2xl grid grid-cols-12 gap-3">
                {/* Sidebar */}
                <div className="col-span-3 border-r border-slate-100 h-full pr-2 flex flex-col gap-2 pt-1">
                  <div className="h-6 w-full bg-brand-50 rounded-lg flex items-center px-1.5 text-[8px] text-brand-700 font-bold gap-1">
                    <Monitor size={8} /> Dashboard
                  </div>
                  <div className="h-6 w-full rounded-lg hover:bg-slate-50 flex items-center px-1.5 text-[8px] text-slate-500 gap-1">
                    <ShieldCheck size={8} /> Manajemen
                  </div>
                  <div className="h-2 w-3/4 bg-slate-100 rounded ml-2 mt-4" />
                  <div className="h-2 w-1/2 bg-slate-100 rounded ml-2" />
                  <div className="h-2 w-2/3 bg-slate-100 rounded ml-2" />
                </div>

                {/* Main Content Area */}
                <div className="col-span-9 flex flex-col gap-3 pt-1">
                  {/* Top Cards Grid */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-slate-50 border border-slate-100 p-2 rounded-xl flex flex-col gap-1">
                      <span className="text-[6px] text-slate-400 uppercase font-semibold">Total UMKM</span>
                      <span className="text-xs font-bold text-slate-800">142+</span>
                      <div className="h-1 w-2/3 bg-brand-200 rounded" />
                    </div>
                    <div className="bg-slate-50 border border-slate-100 p-2 rounded-xl flex flex-col gap-1">
                      <span className="text-[6px] text-slate-400 uppercase font-semibold">Sistem Aktif</span>
                      <span className="text-xs font-bold text-slate-800">38</span>
                      <div className="h-1 w-1/2 bg-emerald-200 rounded" />
                    </div>
                    <div className="bg-slate-50 border border-slate-100 p-2 rounded-xl flex flex-col gap-1">
                      <span className="text-[6px] text-slate-400 uppercase font-semibold">Kepuasan</span>
                      <span className="text-xs font-bold text-slate-800">99.2%</span>
                      <div className="h-1 w-3/4 bg-indigo-200 rounded" />
                    </div>
                  </div>

                  {/* Chart Area */}
                  <div className="bg-slate-50 border border-slate-100 p-3 rounded-2xl flex-1 flex flex-col gap-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[8px] font-bold text-slate-700">Grafik Penjualan UMKM Binaan</span>
                      <span className="text-[6px] text-brand-600 bg-brand-50 px-1 py-0.5 rounded font-bold">Live</span>
                    </div>
                    <div className="flex-1 flex items-end gap-1.5 h-20 pt-2 px-1">
                      <div className="w-full bg-slate-200 rounded-t h-[40%]" />
                      <div className="w-full bg-slate-200 rounded-t h-[55%]" />
                      <div className="w-full bg-slate-200 rounded-t h-[30%]" />
                      <div className="w-full bg-brand-400 rounded-t h-[70%]" />
                      <div className="w-full bg-brand-600 rounded-t h-[95%] relative">
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-slate-900 text-white font-mono text-[4px] px-0.5 rounded shadow">Rp 12M</div>
                      </div>
                      <div className="w-full bg-brand-500 rounded-t h-[80%]" />
                      <div className="w-full bg-brand-400 rounded-t h-[65%]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Mobile Phone Mockup */}
            <div className="absolute -bottom-8 -right-4 w-[140px] h-[260px] bg-slate-900 rounded-[28px] p-2 shadow-2xl border border-slate-800 hidden md:block animate-bounce-slow">
              {/* Speaker & Camera bar */}
              <div className="w-16 h-3.5 bg-slate-950 rounded-full mx-auto mb-2 flex items-center justify-center gap-1">
                <div className="w-1 h-1 rounded-full bg-slate-800" />
                <div className="w-6 h-1 rounded bg-slate-800" />
              </div>
              {/* Phone screen */}
              <div className="bg-brand-600 h-[225px] rounded-[20px] overflow-hidden p-3 text-white flex flex-col justify-between">
                <div className="flex justify-between items-center">
                  <span className="text-[7px] font-semibold tracking-wider uppercase">Coding Studio</span>
                  <div className="w-3 h-3 rounded-full bg-white/20 flex items-center justify-center"><Terminal size={6} /></div>
                </div>
                <div className="my-auto flex flex-col gap-1.5">
                  <h4 className="text-[10px] font-extrabold leading-tight">Mobile Responsive Design</h4>
                  <p className="text-[6px] text-white/80">Sistem teroptimasi penuh untuk perangkat genggam Anda.</p>
                  <div className="w-12 h-3.5 bg-white text-brand-600 text-[6px] font-bold rounded-full flex items-center justify-center shadow">Buka Demo</div>
                </div>
                <div className="h-6 w-full bg-white/10 rounded-lg flex items-center justify-between px-2 text-[6px]">
                  <span>Pengerjaan Cepat</span>
                  <span className="font-bold text-white">14 Hari</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
