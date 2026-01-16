"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/shadcn/ui/button";
import { Calendar, Music, Coffee, ChevronDown } from "lucide-react";
import { useBackground } from "@/components/BackgroundProvider";

export const Hero = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const { setBgColor } = useBackground();

  useEffect(() => {
    setBgColor("#0a0a0a");
    setIsVisible(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [setBgColor]);

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-transparent">
        {/* Background Image with Parallax */}
        <div
          className="absolute inset-0 transition-transform duration-75"
          style={{
            backgroundImage:
              "url('/asset/WhatsApp Image 2026-01-08 at 10.36.43 (2).jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            transform: "fixed",
          }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90" />

        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(rgba(234, 179, 8, 0.3) 1px, transparent 1px),
                                       linear-gradient(90deg, rgba(234, 179, 8, 0.3) 1px, transparent 1px)`,
              backgroundSize: "50px 50px",
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 py-20">
          <div className="max-w-5xl mx-auto">
            {/* Top Badge */}
            <div
              className={`flex justify-center mb-8 transition-all duration-1000 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-4"
              }`}
            ></div>

            {/* Main Heading */}
            <h1
              className={`text-center mb-6 transition-all duration-1000 delay-200 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              <div className="text-5xl md:text-7xl lg:text-6xl font-bold leading-tight text-center">
                <div className="text-white mb-2">
                  WHERE{" "}
                  <span className="text-yellow-400 italic font-serif">
                    COFFEE
                  </span>
                </div>

                <div className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  MEETS MUSIC
                </div>
              </div>
            </h1>

            {/* CTA Buttons */}
            <div
              className={`flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 transition-all duration-1000 delay-500 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              <Button
                size="lg"
                className="bg-yellow-400 text-black hover:bg-yellow-500 px-10 py-6 text-base font-bold tracking-wider rounded-full shadow-lg shadow-yellow-400/20 hover:shadow-yellow-400/40 transition-all duration-300 hover:scale-105 group w-full sm:w-auto"
              >
                <Coffee className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                SEE MENU
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white/80 text-white hover:bg-white hover:text-black px-10 py-6 text-base font-bold tracking-wider rounded-full backdrop-blur-sm bg-white/5 transition-all duration-300 hover:scale-105 group w-full sm:w-auto"
              >
                <Calendar className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                SEE EVENTS
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
          <ChevronDown className="w-8 h-8 text-yellow-400/60" />
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-400/5 rounded-full blur-3xl animate-pulse delay-1000" />
      </section>
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none z-20" />
    </>
  );
};
