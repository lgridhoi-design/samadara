"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  const [isSent, setIsSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    setLoading(false);
    setIsSent(true);
  };

  return ( 
    <main className="min-h-screen pt-32 pb-40 px-6 md:px-12 bg-transparent text-champagne selection:bg-gold selection:text-background">
      
      {/* 1. Header: The Call */}
      <header className="container mx-auto mb-32 border-b border-gold/10 pb-20">
        <div className="grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8">
            <motion.span
              initial={{ opacity: 0, letterSpacing: "1em" }}
              animate={{ opacity: 1, letterSpacing: "0.5em" }}
              className="text-gold text-[10px] font-black uppercase mb-8 block"
            >
              HUBUNGI KAMI — KONEKSI MALAM
            </motion.span>
            <h1 className="text-[12vw] md:text-[8vw] font-serif font-black italic tracking-tighter leading-[0.8]">
              Jalin <br /> <span className="text-gold">Dialog.</span>
            </h1>
          </div>
          <p className="lg:col-span-4 text-sm text-champagne/40 italic leading-relaxed border-l border-gold/20 pl-6">
            "Pintu kami selalu terbuka untuk kolaborasi, pertanyaan, atau sekadar sapaan di tengah keremangan malam."
          </p>
        </div>
      </header>

      <div className="container mx-auto grid lg:grid-cols-12 gap-24">
        
        {/* Left: Contact Info */}
        <aside className="lg:col-span-4 space-y-20">
          
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-gold">
               <MapPin className="w-4 h-4" />
               <span className="text-[9px] font-black tracking-widest uppercase">LOKASI KAMI</span>
            </div>
            <address className="not-italic text-2xl font-serif italic text-champagne/80 leading-relaxed group">
              Jl. Mayjend Panjaitan No. 27 <br />
              Klojen, Kota Malang <br />
              Jawa Timur, Indonesia
            </address>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3 text-gold">
               <Mail className="w-4 h-4" />
               <span className="text-[9px] font-black tracking-widest uppercase">SUREL</span>
            </div>
            <p className="text-2xl font-serif italic text-champagne/80 hover:text-gold transition-colors cursor-pointer capitalize">
              hello@samadara.space
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3 text-gold">
               <Phone className="w-4 h-4" />
               <span className="text-[9px] font-black tracking-widest uppercase">KONTAK CEPAT</span>
            </div>
            <p className="text-2xl font-serif italic text-champagne/80 hover:text-gold transition-colors cursor-pointer">
              +62 812 3456 7890
            </p>
          </div>

          <div className="pt-12 border-t border-gold/10">
            <div className="flex gap-8">
              {["INSTAGRAM", "TWITTER", "TIKTOK"].map((social) => (
                <button key={social} className="text-[10px] font-black tracking-[0.2em] text-gold/40 hover:text-gold transition-all">
                  {social}
                </button>
              ))}
            </div>
          </div>

        </aside>

        {/* Right: Contact Form */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {!isSent ? (
              <motion.form
                key="contact-form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                onSubmit={handleSubmit}
                className="space-y-16"
              >
                <div className="grid md:grid-cols-2 gap-12">
                   <div className="space-y-4">
                      <label className="text-[9px] font-black tracking-widest text-gold/40 uppercase">NAMA LENGKAP</label>
                      <input type="text" required className="w-full bg-transparent border-b border-gold/10 py-4 font-serif italic text-xl outline-none focus:border-gold transition-all" />
                   </div>
                   <div className="space-y-4">
                      <label className="text-[9px] font-black tracking-widest text-gold/40 uppercase">ALAMAT SUREL</label>
                      <input type="email" required className="w-full bg-transparent border-b border-gold/10 py-4 font-serif italic text-xl outline-none focus:border-gold transition-all" />
                   </div>
                </div>

                <div className="space-y-4">
                   <label className="text-[9px] font-black tracking-widest text-gold/40 uppercase">PESAN ANDA</label>
                   <textarea rows={4} required className="w-full bg-transparent border-b border-gold/10 py-4 font-serif italic text-xl outline-none focus:border-gold transition-all resize-none" />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="group relative w-full md:w-auto px-20 py-6 bg-gold text-background overflow-hidden rounded-full font-black tracking-[0.4em] text-[10px] uppercase transition-all hover:scale-[1.02]"
                >
                  <span className="relative z-10 flex items-center justify-center gap-4">
                    {loading ? "MENGIRIM..." : "KIRIM PESAN"}
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                  <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                </button>
              </motion.form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-40 flex flex-col items-center text-center space-y-12 bg-gold/5 border border-gold/10 rounded-3xl shadow-2xl relative overflow-hidden"
              >
                <div className="w-24 h-24 bg-gold rounded-full flex items-center justify-center mb-8">
                   <CheckCircle2 size={40} className="text-background" />
                </div>
                <div className="space-y-6">
                  <h3 className="text-5xl md:text-7xl font-serif font-black italic tracking-tighter">Pesan <br /> <span className="text-gold">Diterima.</span></h3>
                  <p className="text-champagne/40 text-xs tracking-widest uppercase max-w-sm mx-auto leading-relaxed">
                    Terima kasih telah menyapa. Kami akan membalas pesan Anda dalam kesadaran penuh segera mungkin.
                  </p>
                </div>
                <button 
                  onClick={() => setIsSent(false)}
                  className="text-[10px] font-black tracking-[0.4em] text-gold border-b border-gold/20 pb-2 hover:border-gold transition-all uppercase"
                >
                  KIRIM PESAN LAIN
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </main>
  );
}
