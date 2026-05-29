"use client";

import Link from "next/link";
import { Terminal, Mail, Phone, MapPin, MessageSquareCode } from "lucide-react";

export default function Footer() {
  const whatsappUrl = "https://wa.me/6281234567890?text=Halo%20Coding%20Studio%2C%20saya%20tertarik%20untuk%20konsultasi%20pembuatan%20website%2Fsistem.";

  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 pt-16 pb-8 text-left">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
          
          {/* Brand Info Column */}
          <div className="lg:col-span-4 flex flex-col items-start gap-4">
            <Link href="#" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center text-white shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform duration-300">
                <Terminal size={22} className="stroke-[2.5]" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-white flex items-center gap-1">
                  Coding<span className="text-brand-400">Studio</span>
                </span>
                <span className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase -mt-1">
                  Software House
                </span>
              </div>
            </Link>
            
            <p className="text-sm text-slate-400 leading-relaxed mt-2 max-w-sm">
              Membantu bisnis, UMKM, sekolah, instansi, dan startup merancang dan membangun website kustom, dashboard, serta sistem internal berkualitas premium dan tepercaya.
            </p>
            
            {/* Social Links */}
            <div className="flex items-center gap-3 mt-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-brand-600 hover:text-white flex items-center justify-center transition-colors duration-200"
                aria-label="GitHub"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-github"
                >
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-brand-600 hover:text-white flex items-center justify-center transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-linkedin"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2 flex flex-col items-start gap-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Navigasi</h4>
            <div className="flex flex-col gap-3 text-sm">
              <a href="#tentang" className="hover:text-white transition-colors">Tentang Kami</a>
              <a href="#layanan" className="hover:text-white transition-colors">Layanan Utama</a>
              <a href="#keunggulan" className="hover:text-white transition-colors">Keunggulan</a>
              <a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a>
              <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
            </div>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-3 flex flex-col items-start gap-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Hubungi Kami</h4>
            <div className="flex flex-col gap-3.5 text-sm">
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-brand-400 flex-shrink-0" />
                <a href="mailto:info@codingstudio.id" className="hover:text-white transition-colors">info@codingstudio.id</a>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-brand-400 flex-shrink-0" />
                <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">+62 812-3456-7890</a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={16} className="text-brand-400 flex-shrink-0" />
                <span>Jakarta, Indonesia</span>
              </div>
            </div>
          </div>

          {/* Call to Action Column */}
          <div className="lg:col-span-3 flex flex-col items-start gap-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Mulai Proyek</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Punya ide menarik? Diskusikan dengan tim kami secara gratis hari ini.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 shadow-md shadow-brand-600/10 hover:shadow-lg transition-all duration-200"
            >
              <MessageSquareCode size={14} />
              <span>Konsultasi via WA</span>
            </a>
          </div>

        </div>

        {/* Footer Bottom bar */}
        <div className="border-t border-slate-800 pt-8 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium">
          <span>&copy; {new Date().getFullYear()} Coding Studio. Hak Cipta Dilindungi Undang-Undang.</span>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white transition-colors">Kebijakan Privasi</a>
            <span>&bull;</span>
            <a href="#" className="hover:text-white transition-colors">Syarat & Ketentuan</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
