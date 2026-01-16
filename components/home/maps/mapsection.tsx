"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Phone, ArrowUpRight, Instagram, Globe } from "lucide-react";

export const MapSection = () => {
  return (
    <section className="py-24 md:py-40 bg-[#050505] text-white overflow-hidden">
      <div className="container mx-auto px-6">
        
        {/* Section Header */}
        <div className="grid lg:grid-cols-2 items-end mb-16 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl md:text-8xl font-serif tracking-tighter leading-[0.9] mb-4">
              Visit The <br />
              <span className="text-yellow-500 italic">Space.</span>
            </h2>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-4 items-start lg:items-end"
          >
            <p className="text-neutral-400 max-w-xs text-sm leading-relaxed uppercase tracking-widest text-left lg:text-right">
              Nestled in the heart of Kemang, Jakarta. A sanctuary for those who appreciate the finer things.
            </p>
          </motion.div>
        </div>

        {/* Main Layout Grid */}
        <div className="grid lg:grid-cols-12 gap-6">
          
          {/* LEFT: Info Cards Stack */}
          <div className="lg:col-span-4 grid gap-6">
            {/* Location Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-[#111] border border-white/5 flex flex-col justify-between group hover:border-yellow-500/30 transition-all duration-500"
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center mb-6 text-yellow-500">
                  <MapPin size={20} />
                </div>
                <h3 className="text-xs uppercase tracking-widest text-neutral-500 mb-2 font-bold">The Address</h3>
                <p className="text-xl font-serif leading-snug text-neutral-200">
                  Jl. Ahmad Yani Timur No.1, Kenayan, Kec. Tulungagung, Kabupaten Tulungagung, Jawa Timur 66212
                </p>
              </div>
            </motion.div>

            {/* Time Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 rounded-3xl bg-[#111] border border-white/5 group hover:border-yellow-500/30 transition-all duration-500"
            >
              <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center mb-6 text-yellow-500">
                <Clock size={20} />
              </div>
              <h3 className="text-xs uppercase tracking-widest text-neutral-500 mb-4 font-bold">Open Hours</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-sm text-neutral-400">Weekdays</span>
                  <span className="text-sm font-medium">10 AM — 11 PM</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-neutral-400">Weekends</span>
                  <span className="text-sm font-medium text-yellow-500">10 AM — 01 AM</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT: The Map (Full Color) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-8 h-[500px] lg:h-auto min-h-[500px] relative rounded-[2rem] overflow-hidden border border-white/10"
          >
            {/* Map Frame */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3950.4336440288566!2d111.90491647572406!3d-8.05717159197037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e78e300024bbf39%3A0x16240b40c2999c42!2sSamaDara.Space!5e0!3m2!1sid!2sid!4v1768321671213!5m2!1sid!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="Samadara Space Location"
              className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-700"
            />
            
            {/* Floating Action Button */}
            <button 
              onClick={() => window.open('https://maps.app.goo.gl/ksgAjCqKrawWsxvn6', '_blank')}
              className="absolute bottom-8 right-8 bg-yellow-500 hover:bg-white text-black px-8 py-4 rounded-full font-bold flex items-center gap-3 shadow-2xl transition-all duration-300 group"
            >
              GET DIRECTIONS
              <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={18} />
            </button>

            {/* Status Badge */}
            <div className="absolute top-8 left-8 bg-black/60 backdrop-blur-xl border border-white/10 px-4 py-2 rounded-full flex items-center gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[10px] tracking-[0.2em] font-bold uppercase text-white">Open Now</span>
            </div>
          </motion.div>
        </div>

        {/* Dynamic Footer Info */}
        <div className="mt-12 flex flex-col md:flex-row justify-between items-center py-8 border-t border-white/5 gap-8">
          <div className="flex gap-12">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Contact</span>
              <p className="text-sm hover:text-yellow-500 transition-colors cursor-pointer">+62 21 7654 3210</p>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Email</span>
              <p className="text-sm hover:text-yellow-500 transition-colors cursor-pointer">hello@samadara.com</p>
            </div>
          </div>

          <div className="flex gap-6">
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
              <Globe size={18} />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};