"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  Clock,
  Info,
  X,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/shadcn/ui/button";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { useBackground } from "@/components/BackgroundProvider";

interface SlideItem {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  media: string;
  type: "image" | "video";
  category: string;
  location: string;
  day: string;
  month: string;
  color: string;
}

const newsEvents: SlideItem[] = [
  {
    id: 1,
    title: "Acoustic Sessions",
    description:
      "Experience an intimate evening with Ardhito Pramono performing his greatest hits live at Samadara Space. A night filled with soulful melodies and jazz-pop vibes that will leave you spellbound.",
    date: "18",
    day: "SAT",
    month: "JAN",
    time: "8:00 PM",
    media: "asset/WhatsApp-Image-2026-01-13-at-00.11.43.jpeg",
    type: "image",
    category: "Live Music",
    location: "SAMADARA SPACE",
    color: "#EAB308",
  },
  {
    id: 2,
    title: "Jazz Night",
    description:
      "The Jakarta Quartet brings smooth jazz vibes to our cozy lounge. Perfect for a relaxing weekend with friends and family. Enjoy the finest selection of jazz standards in a sophisticated atmosphere.",
    date: "24",
    day: "SAT",
    month: "JAN",
    time: "7:30 PM",
    media: "/video/pm4.mp4",
    type: "video",
    category: "Folk",
    location: "SAMADARA GARDEN",
    color: "#F97316",
  },
  {
    id: 3,
    title: "Electronic Beats",
    description:
      "Dance the night away with the best electronic music DJs in town. A high-energy event featuring cutting-edge sound systems and immersive visual displays for an unforgettable nightlife experience.",
    date: "26",
    day: "SUN",
    month: "JAN",
    time: "10:00 PM",
    media: "/video/pm3.mp4",
    type: "video",
    category: "Electronic",
    location: "SAMADARA CLUB",
    color: "#06B6D4",
  },
  {
    id: 4,
    title: "Electronic Beats",
    description:
      "Dance the night away with the best electronic music DJs in town. A high-energy event featuring cutting-edge sound systems and immersive visual displays for an unforgettable nightlife experience.",
    date: "26",
    day: "SUN",
    month: "JAN",
    time: "10:00 PM",
    media: "/video/pemanduKaraokeSedih.mp4",
    type: "video",
    category: "Electronic",
    location: "SAMADARA CLUB",
    color: "#06B6D4",
  },
];

const NewsEventSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showDetails, setShowDetails] = useState(false);
  const [direction, setDirection] = useState(0);
  const [isLandscape, setIsLandscape] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);
  const { setBgColor } = useBackground();

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const { naturalWidth, naturalHeight } = e.currentTarget;
    setIsLandscape(naturalWidth > naturalHeight);
  };

  useEffect(() => {
    if (newsEvents[currentIndex].type === "video") {
      setIsLandscape(true);
    }
    setBgColor("#151515");
  }, [currentIndex, setBgColor]);

  const paginate = useCallback((newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex >= newsEvents.length) nextIndex = 0;
      if (nextIndex < 0) nextIndex = newsEvents.length - 1;
      return nextIndex;
    });
    setShowDetails(false);
  }, []);

  const goToSlide = useCallback(
    (index: number) => {
      setDirection(index > currentIndex ? 1 : -1);
      setCurrentIndex(index);
      setShowDetails(false);
    },
    [currentIndex]
  );

  const currentSlide = newsEvents[currentIndex];

  const variants: Variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 500 : -500,
      opacity: 0,
      scale: 1.05,
      filter: "blur(10px)",
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        x: { type: "spring", stiffness: 200, damping: 25 },
        opacity: { duration: 0.6 },
        scale: { duration: 0.8, ease: "easeOut" },
      },
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 500 : -500,
      opacity: 0,
      scale: 0.95,
      filter: "blur(10px)",
      transition: {
        x: { type: "spring", stiffness: 200, damping: 25 },
        opacity: { duration: 0.4 },
      },
    }),
  };

  return (
    <section className="relative w-full h-[100dvh] overflow-hidden bg-transparent text-white selection:bg-primary selection:text-black">
      {/* Background Masks */}
      <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-[#0a0a0a] to-transparent z-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#0a0a0a] to-transparent z-20 pointer-events-none" />

      {/* Dynamic Background Ambience */}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={`bg-${currentIndex}`}
          custom={direction}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 z-0 scale-110"
          style={{
            backgroundImage:
              currentSlide.type === "image"
                ? `url(${currentSlide.media})`
                : "none",
            backgroundPosition: "center",
            backgroundSize: "cover",
            filter: "blur(50px) brightness(0.75)",
          }}
        />
        <motion.div
          key={`tint-${currentIndex}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 z-[1] pointer-events-none"
          style={{ backgroundColor: (currentSlide as any).color }}
        />
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="relative z-10 w-full h-full flex flex-col md:flex-row items-stretch justify-between px-6 md:px-10 lg:px-24 py-8 md:py-12 lg:py-14">
        
        {/* =========================================================
            LEFT SIDE - PROFESSIONAL DESCRIPTION LAYOUT
           ========================================================= */}
        <div className="w-full md:w-[45%] xl:w-[40%] flex flex-col justify-center order-2 md:order-1 relative z-20 h-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-8"
            >
              {/* Category Badge */}
              <div className="flex items-center gap-3">
                <div className="h-[2px] w-10 bg-primary" />
                <span className="text-primary text-[10px] font-black uppercase tracking-[0.4em]">
                  {currentSlide.category}
                </span>
              </div>

              {/* Event Title - Prominent */}
              <div className="space-y-4">
                <h2 className="text-4xl lg:text-6xl xl:text-7xl font-black uppercase tracking-tighter leading-[0.85] text-white">
                  {currentSlide.title}
                </h2>
              </div>

              {/* Description - Larger & More Prominent */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <p className="text-base lg:text-lg text-white/80 leading-relaxed font-medium">
                  {currentSlide.description}
                </p>
              </div>

              {/* Event Metadata - Clean Cards */}
              <div className="grid grid-cols-1 gap-4">
                {/* Date & Time Card */}
                <div className="flex items-center gap-5 bg-white/5 border border-white/10 rounded-xl p-5 backdrop-blur-sm">
                  <div className="flex flex-col items-center justify-center w-16 h-16 bg-primary/10 border border-primary/30 rounded-lg shrink-0">
                    <span className="text-[9px] uppercase font-bold text-primary/70 tracking-wider">
                      {currentSlide.month}
                    </span>
                    <span className="text-2xl font-black text-primary leading-none">
                      {currentSlide.date}
                    </span>
                  </div>
                  <div className="flex flex-col flex-1">
                    <span className="text-[10px] uppercase tracking-widest text-white/50 font-bold mb-1">
                      Schedule
                    </span>
                    <div className="flex items-baseline gap-3">
                      <span className="text-sm font-black uppercase tracking-wide text-white">
                        {currentSlide.day}
                      </span>
                      <div className="flex items-center gap-2 text-white/70">
                        <Clock size={14} className="text-primary" />
                        <span className="text-sm font-bold">
                          {currentSlide.time}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Location Card */}
                <div className="flex items-center gap-5 bg-white/5 border border-white/10 rounded-xl p-5 backdrop-blur-sm">
                  <div className="w-16 h-16 bg-primary/10 border border-primary/30 rounded-lg flex items-center justify-center shrink-0">
                    <MapPin size={24} className="text-primary" />
                  </div>
                  <div className="flex flex-col flex-1">
                    <span className="text-[10px] uppercase tracking-widest text-white/50 font-bold mb-1">
                      Venue
                    </span>
                    <span className="text-sm font-black uppercase tracking-wide text-white">
                      {currentSlide.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* CTA Button - Professional */}
              <div className="pt-4">
                <button
                  onClick={() => setShowDetails(true)}
                  className="group flex items-center gap-4 w-full bg-primary/10 hover:bg-primary border border-primary/30 hover:border-primary rounded-xl p-5 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/20 group-hover:bg-black/20 flex items-center justify-center transition-all">
                    <Info size={20} className="text-primary group-hover:text-black transition-colors" />
                  </div>
                  <div className="flex flex-col items-start flex-1">
                    <span className="text-sm font-black uppercase tracking-[0.2em] text-white group-hover:text-black transition-colors">
                      View Full Details
                    </span>
                    <span className="text-[10px] text-white/60 group-hover:text-black/60 uppercase tracking-widest transition-colors">
                      Tickets & Information
                    </span>
                  </div>
                  <ArrowRight size={20} className="text-primary group-hover:text-black transition-colors" />
                </button>
              </div>

              {/* Event Counter - Bottom */}
              <div className="flex items-center gap-4 text-white/30 text-xs font-bold tracking-[0.3em] pt-4 border-t border-white/5">
                <span>EVENT {currentIndex + 1}</span>
                <div className="h-[1px] flex-1 bg-white/10" />
                <span>OF {newsEvents.length}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* =========================================================
            RIGHT SIDE - POSTER (TIDAK BERUBAH SAMA SEKALI)
           ========================================================= */}
        <div className="w-full md:w-[55%] lg:w-[60%] h-full flex items-center justify-center order-1 md:order-2 relative z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent blur-[120px] pointer-events-none" />

          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              className="relative w-full h-full flex items-center justify-center"
            >
              <div className="relative group w-full h-full flex items-center justify-center">
                {currentSlide.type === "video" ? (
                  <video
                    src={currentSlide.media}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="h-full w-full object-contain drop-shadow-[0_40px_100px_rgba(0,0,0,1)] transition-all duration-1000 ease-out"
                  />
                ) : (
                  <img
                    ref={imageRef}
                    src={currentSlide.media}
                    alt={currentSlide.title}
                    onLoad={handleImageLoad}
                    className="h-full w-full object-contain drop-shadow-[0_40px_100px_rgba(0,0,0,1)] transition-all duration-1000 ease-out"
                  />
                )}

                {/* Visual Accent Glow */}
                <div
                  className="absolute inset-0 blur-[200px] opacity-10 pointer-events-none transition-colors duration-1000"
                  style={{ backgroundColor: (currentSlide as any).color }}
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Modern Event Navigator (Bottom Floating) */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 md:left-24 md:translate-x-0 z-50">
        <div className="bg-black/40 backdrop-blur-2xl border border-white/10 rounded-2xl p-3 flex items-center gap-3 shadow-2xl">
          <button
            onClick={() => paginate(-1)}
            className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center hover:bg-primary hover:text-black transition-all"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="hidden md:flex items-center gap-2 px-4">
            {newsEvents.map((event, idx) => (
              <button
                key={event.id}
                onClick={() => goToSlide(idx)}
                className={`w-2 h-2 rounded-full transition-all duration-500 ${
                  idx === currentIndex
                    ? "bg-primary w-10"
                    : "bg-white/20 hover:bg-white/50"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => paginate(1)}
            className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center hover:bg-primary hover:text-black transition-all"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Detail Panel Remains Identical for Consistency */}
      <AnimatePresence>
        {showDetails && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/95 backdrop-blur-3xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 30 }}
              className="relative max-w-5xl w-full bg-[#0a0a0a] border border-white/10 p-8 md:p-16 rounded-[2rem] overflow-y-auto max-h-[90vh]"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />

              <button
                onClick={() => setShowDetails(false)}
                className="absolute top-6 right-6 p-3 rounded-full bg-white/5 hover:bg-primary hover:text-black transition-all duration-300"
              >
                <X size={20} />
              </button>

              <div className="space-y-10">
                <div className="space-y-4">
                  <span className="text-primary text-[10px] font-black uppercase tracking-[0.6em]">
                    Event Details
                  </span>
                  <h3 className="text-4xl md:text-6xl font-black uppercase leading-[0.9] tracking-tighter">
                    {currentSlide.title}
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-white/5">
                  <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                     <span className="text-white/30 text-[9px] uppercase font-black tracking-widest block mb-2">Date</span>
                     <p className="text-lg font-bold">{currentSlide.day}, {currentSlide.date} {currentSlide.month}</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                     <span className="text-white/30 text-[9px] uppercase font-black tracking-widest block mb-2">Time</span>
                     <p className="text-lg font-bold">{currentSlide.time}</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                     <span className="text-white/30 text-[9px] uppercase font-black tracking-widest block mb-2">Location</span>
                     <p className="text-lg font-bold">{currentSlide.location}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-lg font-bold uppercase tracking-widest text-white">About</h4>
                  <p className="text-base md:text-lg leading-relaxed text-white/60 font-normal">
                    {currentSlide.description}
                  </p>
                </div>

                <div className="flex gap-4 pt-4">
                  <Button className="h-12 px-8 bg-primary hover:bg-white text-black font-bold uppercase tracking-widest rounded-full">
                    Get Tickets
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .vertical-text {
          writing-mode: vertical-rl;
          transform: rotate(180deg);
        }
      `}</style>
    </section>
  );
};

export default NewsEventSlider;