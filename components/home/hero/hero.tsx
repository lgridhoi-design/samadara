"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, UtensilsCrossed, CalendarCheck, ScrollText } from "lucide-react";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

export const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const q = gsap.utils.selector(sectionRef);
    const ctx = gsap.context(() => {
      // 1. Text Reveal Animation
      gsap.fromTo(q(".char"),
        { y: 100, opacity: 0, scaleY: 1.2 },
        { y: 0, opacity: 1, scaleY: 1, duration: 1.5, ease: "expo.out", stagger: 0.03, delay: 0.2 }
      );

      // 2. Background Parallax
      gsap.fromTo(q(".hero-image"), { scale: 1.1 }, { scale: 1, duration: 2, ease: "power2.out" });
      gsap.to(q(".hero-bg"), {
        yPercent: 15,
        scrollTrigger: { trigger: sectionRef.current, start: "top top", scrub: true }
      });

      // 3. Magnetic Effect untuk Tombol
      const magneticButtons = q(".magnetic-btn");
      magneticButtons.forEach((btn) => {
        btn.addEventListener("mousemove", (e: any) => {
          const rect = btn.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;
          gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.5, ease: "power2.out" });
        });
        btn.addEventListener("mouseleave", () => {
          gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
        });
      });

      // 4. Reveal Line & CTA
      gsap.fromTo([q(".gold-line"), q(".cta-wrapper")],
        { scaleX: 0, opacity: 0, y: 30 },
        { scaleX: 1, opacity: 1, y: 0, duration: 1.8, ease: "power4.out", delay: 0.8, stagger: 0.2 }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const splitText = (text: string) => {
    return text.split("").map((char, i) => (
      <span key={i} className="char inline-block overflow-hidden pb-4">
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center overflow-hidden bg-[#050505]">
      {/* BACKGROUND */}
      <div className="hero-bg absolute right-0 top-0 w-full md:w-[75%] h-[120%] z-0">
        <div 
          className="hero-image w-full h-full bg-cover bg-center contrast-[1.05] brightness-[0.4] saturate-[0.8]"
          style={{ backgroundImage: "url('/asset/WhatsApp Image 2026-01-08 at 10.36.43 (2).jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/30" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-12 gap-8">
          
          <div className="col-span-12">
            <span className="text-[10px] md:text-xs font-bold tracking-[0.7em] text-amber-200/30 block mb-12 uppercase">
               Tulungagung — 
            </span>
            
            <h1 className="text-[clamp(3.5rem,14vw,11rem)] font-serif leading-[0.8] tracking-[-0.02em] text-white uppercase">
              <div className="overflow-hidden mb-2">
                <span className="inline-block text-amber-50/90 font-light tracking-[0.05em]">{splitText("SAMADARA")}</span>
              </div>
              <div className="overflow-hidden flex items-center">
                <span className="text-yellow-400 font-black ml-[10vw] md:ml-[15vw] tracking-tighter">{splitText("SPACE")}</span>
              </div>
            </h1>

            <div className="gold-line h-[1px] bg-gradient-to-r from-amber-600/60 via-amber-600/10 to-transparent mt-16 w-full origin-left" />
          </div>

          {/* CTA SECTION - DIBUAT LEBIH MENARIK */}
          <div className="cta-wrapper col-span-12 lg:col-span-8 lg:col-start-5 mt-20">
            <div className="flex flex-col md:flex-row gap-10 md:gap-20 items-start md:items-center">
              
              {/* TOMBOL 1: JELAJAHI MENU */}
              <div className="magnetic-btn relative group">
                <Link href="/menu" className="flex items-center gap-6">
                  <div className="relative w-16 h-16 flex items-center justify-center border border-yellow-400/30 rounded-full transition-all duration-500 group-hover:border-yellow-400 group-hover:bg-yellow-400/10">
                    <ScrollText className="w-6 h-6 text-yellow-400 transition-transform duration-500 group-hover:scale-110" />
                    {/* Lingkaran Dekoratif Luar */}
                    <div className="absolute inset-[-4px] border border-yellow-400/0 rounded-full transition-all duration-500 group-hover:inset-[-8px] group-hover:border-yellow-400/20" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] font-black tracking-[0.4em] text-amber-600 uppercase">Jelajahi Menu</span>
                    <span className="text-[9px] tracking-[0.2em] text-white/40 uppercase mt-1 transition-all group-hover:text-white/70">Signature & Coffee</span>
                  </div>
                </Link>
              </div>

              {/* TOMBOL 2: RESERVASI */}
              <div className="magnetic-btn relative group">
                <Link href="/booking" className="flex items-center gap-6">
                  <div className="relative w-16 h-16 flex items-center justify-center bg-yellow-400 rounded-full transition-all duration-500 group-hover:bg-amber-500 group-hover:shadow-[0_0_30px_rgba(217,119,6,0.3)]">
                    <CalendarCheck className="w-6 h-6 text-black" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] font-black tracking-[0.4em] text-white uppercase">Reservasi Meja</span>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[9px] tracking-[0.2em] text-white/40 uppercase transition-all group-hover:text-amber-500">Booking Sekarang</span>
                      <ArrowRight className="w-3 h-3 text-amber-500 -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
                    </div>
                  </div>
                </Link>
              </div>

            </div>
          </div>

        </div>
      </div>

      <style jsx>{`
        @keyframes scrollMove {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
      `}</style>
    </section>
  );
};