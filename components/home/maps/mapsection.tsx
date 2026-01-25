"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, ArrowUpRight, Instagram, Globe } from "lucide-react";

export const MapSection = () => {
  return (
    <section className="py-24 md:py-40 bg-transparent text-champagne overflow-hidden relative">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12 border-b border-gold/10 pb-16">
          <div className="space-y-4">
            <span className="text-gold text-[10px] font-black uppercase tracking-[0.6em] block">
              LOKASI — MALANG
            </span>
            <h2 className="text-5xl md:text-8xl font-serif font-black italic tracking-tighter leading-none">
              Temukan <br /> <span className="text-gold">Samadara.</span>
            </h2>
          </div>
          <p className="max-w-xs text-champagne/40 text-[11px] font-bold uppercase tracking-[0.2em] leading-relaxed italic border-l border-gold/30 pl-6">
            Berada di jantung Tulungagung. Sebuah tempat yang menyenangkan bagi mereka yang menghargai setiap detail kelembutan rasa.
          </p>
        </div>

        {/* Main Layout Grid */}
        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* LEFT: Info Column */}
          {/* UBAHAN 1: lg:col-span-4 menjadi lg:col-span-3 agar area teks lebih ramping */}
          <div className="lg:col-span-3 space-y-20">
            {/* Address */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <MapPin size={16} className="text-gold" />
                <span className="text-[10px] font-black tracking-[0.4em] text-gold/60 uppercase">Titik Koordinat</span>
              </div>
              <p className="text-2xl font-serif italic leading-relaxed text-champagne/80">
                Jl. Ahmad Yani Timur No.1, Kenayan, Kec. Tulungagung, Kabupaten Tulungagung, Jawa Timur 66212
              </p>
              <button 
                onClick={() => window.open('https://maps.app.goo.gl/ksgAjCqKrawWsxvn6', '_blank')}
                className="group flex items-center gap-4 text-[10px] font-black tracking-[0.4em] text-gold uppercase transition-all"
              >
                BUKA PETA
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </div>

            {/* Hours */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <Clock size={16} className="text-gold" />
                <span className="text-[10px] font-black tracking-[0.4em] text-gold/60 uppercase">Jam Operasional</span>
              </div>
              <div className="space-y-4 font-serif italic text-xl">
                <div className="flex justify-between border-b border-gold/10 pb-4">
                  <span>Hari Kerja</span>
                  <span className="text-gold">10:00 — 23:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Akhir Pekan</span>
                  <span className="text-gold">10:00 — 01:00</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: The Map */}
          {/* UBAHAN 2: 
              - lg:col-span-8 menjadi lg:col-span-9 (Lebih lebar ke samping)
              - Menambahkan min-h-[500px] lg:min-h-[700px] (Lebih panjang ke bawah secara paksa) 
          */}
          <div className="lg:col-span-9 relative w-full h-[500px] lg:h-[750px] rounded-3xl overflow-hidden border border-gold/10 shadow-2xl group">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3950.4336440288566!2d111.90491647572406!3d-8.05717159197037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e78e300024bbf39%3A0x16240b40c2999c42!2sSamaDara.Space!5e0!3m2!1sid!2sid!4v1768321671213!5m2!1sid!2s"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "" }}
              allowFullScreen
              loading="lazy"
              title="Samadara Space Location"
              className="w-full h-full object-cover transition-all duration-1000 group-hover:-0 group-hover:invert-0"
            />
            
            {/* Status Indicator */}
            <div className="absolute top-8 left-8 bg-background/40 backdrop-blur-xl border border-gold/20 px-4 py-2 rounded-full flex items-center gap-3">
              <div className="w-1.5 h-1.5 bg-gold rounded-full animate-pulse" />
              <span className="text-[9px] tracking-[0.3em] font-black uppercase text-gold">Ruang Terbuka</span>
            </div>
          </div>
        </div>

        {/* Info Footer */}
        <div className="mt-32 pt-12 border-t border-gold/10 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex gap-20">
            <div className="space-y-2">
              <span className="text-[9px] text-gold/40 font-black uppercase tracking-widest">KONTAK</span>
              <p className="text-sm font-bold tracking-widest">+62 821 3456 7890</p>
            </div>
            <div className="space-y-2">
              <span className="text-[9px] text-gold/40 font-black uppercase tracking-widest">SUREL</span>
              <p className="text-sm font-bold tracking-widest italic">HALO@SAMADARA.SPACE</p>
            </div>
          </div>

          <div className="flex gap-4">
            <a href="#" className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center hover:bg-gold hover:text-background transition-all">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center hover:bg-gold hover:text-background transition-all">
              <Globe size={18} />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};