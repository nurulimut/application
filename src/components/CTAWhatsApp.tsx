"use client";

import { MessageSquareCode, Clock, HelpCircle, ArrowRight, ShieldCheck } from "lucide-react";

export default function CTAWhatsApp() {
  const whatsappUrl = "https://wa.me/6281234567890?text=Halo%20Coding%20Studio%2C%20saya%20ingin%20konsultasi%20gratis%20pembuatan%20website%2Fsistem%20saya.";

  return (
    <section className="py-20 md:py-24 bg-white relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 w-[500px] h-[500px] rounded-full bg-brand-50 blur-3xl opacity-60" />

      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="relative bg-gradient-to-br from-brand-600 to-indigo-900 rounded-[32px] p-8 md:p-16 text-center text-white shadow-2xl shadow-brand-900/10 overflow-hidden">
          {/* Decorative background grid pattern */}
          <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:20px_20px]" />
          
          {/* Accent light source */}
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-brand-500/20 blur-3xl" />

          {/* Icon Badge */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-md mb-8 shadow-inner border border-white/10 animate-pulse">
            <MessageSquareCode size={32} className="text-white" />
          </div>

          {/* Heading */}
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6 max-w-3xl mx-auto leading-[1.2]">
            Siap Mewujudkan <br className="hidden sm:inline" />
            <span className="text-brand-200">Sistem Digital</span> Impian Anda?
          </h2>

          {/* Subtitle */}
          <p className="text-white/80 text-base md:text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
            Jangan biarkan kendala teknologi menghambat laju perkembangan usaha Anda. Konsultasikan kebutuhan website, dashboard admin, atau sistem internal Anda dengan tim developer Coding Studio secara <strong>100% Gratis</strong>!
          </p>

          {/* Trust points grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mb-10 text-left border-y border-white/10 py-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                <Clock size={16} className="text-brand-200" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-200">Respon Cepat</span>
                <span className="text-xs text-white/70">Kurang dari 15 Menit</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                <HelpCircle size={16} className="text-brand-200" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-200">Konsultasi Bebas</span>
                <span className="text-xs text-white/70">100% Gratis Tanpa DP</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                <ShieldCheck size={16} className="text-brand-200" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-200">Kerahasiaan Ide</span>
                <span className="text-xs text-white/70">Jaminan Keamanan SOP</span>
              </div>
            </div>
          </div>

          {/* Call to Action Button */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-base font-bold text-brand-700 bg-white hover:bg-slate-50 shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-0.5"
            >
              <MessageSquareCode size={20} className="text-brand-600 animate-bounce" />
              <span>Konsultasi Gratis via WhatsApp</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
