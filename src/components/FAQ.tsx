"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Berapa lama proses pembuatan website atau sistem?",
      answer: "Durasi pengerjaan sangat bervariasi bergantung pada skala kerumitan fitur. Landing page biasanya selesai dalam 3-5 hari kerja. Website profil sekolah atau company profile berkisar 7-14 hari kerja. Sedangkan sistem internal kustom atau dashboard admin memerlukan waktu sekitar 14-30 hari kerja.",
    },
    {
      question: "Apakah saya mendapatkan akses penuh ke source code?",
      answer: "Ya, tentu saja! Setelah proyek selesai dideploy dan semua administrasi dilunasi, hak kepemilikan penuh dari source code akan diserahkan kepada Anda. Kami menggunakan repositori GitHub privat yang nantinya akan kami transfer hak aksesnya ke akun Anda.",
    },
    {
      question: "Bagaimana jika terjadi kendala atau bug setelah serah terima?",
      answer: "Coding Studio berkomitmen penuh terhadap keandalan sistem Anda. Kami memberikan garansi bebas bug (maintenance gratis) selama 3 bulan penuh setelah serah terima sistem. Kami juga menawarkan opsi kontrak pemeliharaan tahunan jika Anda membutuhkan dukungan teknis jangka panjang.",
    },
    {
      question: "Apakah biaya yang tertera sudah termasuk domain dan hosting?",
      answer: "Ya, khusus untuk pembuatan Landing Page dan Website (Company Profile / Sekolah), harga penawaran sudah termasuk biaya domain (.com / .id) serta cloud hosting premium berkecepatan tinggi secara gratis selama 1 tahun pertama.",
    },
    {
      question: "Bagaimana tahapan kolaborasi dengan Coding Studio?",
      answer: "Prosesnya sangat transparan: (1) Konsultasi gratis via WhatsApp untuk merumuskan fitur & kesepakatan harga, (2) Pembayaran uang muka (DP), (3) Proses desain & pengodean yang progresnya dapat Anda pantau setiap saat, (4) Sesi demo aplikasi & pengujian bersama (UAT), (5) Pelunasan, migrasi data, dan sistem Go-Live.",
    },
  ];

  const toggleFAQ = (index: number) => {
    if (activeIndex === index) {
      setActiveIndex(null);
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <section id="faq" className="py-20 md:py-28 bg-slate-50 scroll-mt-20">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="text-brand-600 text-sm font-bold uppercase tracking-wider bg-brand-50 px-3 py-1 rounded-full">
            FAQ (Tanya Jawab)
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-4 mb-6 tracking-tight">
            Pertanyaan Yang Sering Diajukan
          </h2>
          <p className="text-slate-600 text-base md:text-lg">
            Kami menghargai kejelasan informasi di awal kolaborasi. Berikut jawaban atas kekhawatiran umum klien kami.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="flex flex-col gap-4 text-left">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div
                key={index}
                className="bg-white border border-slate-200/60 rounded-2xl overflow-hidden transition-all duration-300 hover:border-brand-200"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-slate-900 text-sm md:text-base font-bold text-left gap-4 cursor-pointer hover:bg-slate-50/50"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle size={18} className="text-brand-600 flex-shrink-0" />
                    <span>{faq.question}</span>
                  </div>
                  {isOpen ? (
                    <ChevronUp size={18} className="text-brand-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown size={18} className="text-slate-400 flex-shrink-0" />
                  )}
                </button>
                
                {isOpen && (
                  <div className="px-6 pb-5 text-xs md:text-sm text-slate-600 leading-relaxed border-t border-slate-100/70 pt-4 bg-slate-50/20">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
