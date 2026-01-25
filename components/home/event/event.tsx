"use client";

import { useState, useEffect, useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  ArrowRight,
  X,
  Calendar
} from "lucide-react";
import Image from "next/image";
import { Button } from "@/shadcn/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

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
    description: "Experience an intimate evening with Ardhito Pramono performing his greatest hits live at Samadara Space. A night filled with soulful melodies and jazz-pop vibes.",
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
    description: "The Jakarta Quartet brings smooth jazz vibes to our cozy lounge. Perfect for a relaxing weekend with friends and family in a sophisticated atmosphere.",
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
    description: "Dance the night away with the best electronic music DJs in town. A high-energy event featuring cutting-edge sound systems and immersive visual displays.",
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
    title: "Karaoke Night",
    description: "Express your soul through songs. Join our weekly karaoke session where every voice find its stage and every emotion find its melody.",
    date: "28",
    day: "TUE",
    month: "JAN",
    time: "9:00 PM",
    media: "/video/pemanduKaraokeSedih.mp4",
    type: "video",
    category: "Social",
    location: "SAMADARA CLUB",
    color: "#A855F7",
  },
];

const NewsEventSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showDetails, setShowDetails] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [particles, setParticles] = useState<{ top: string; left: string; opacity: number }[]>([]);
  const sectionRef = useRef<HTMLElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);
  
  // --- TRANSITION ANIMATION ---
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal Text
      gsap.fromTo(".event-text-item", 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out" }
      );

      // Reveal Media
      gsap.fromTo(".event-media-item",
        { scale: 0.9, opacity: 0, filter: "blur(20px)" },
        { scale: 1, opacity: 1, filter: "blur(0px)", duration: 1.2, ease: "expo.out" }
      );

      // Background Text Fade/Slide
      gsap.fromTo(bgTextRef.current,
        { x: 100, opacity: 0 },
        { x: 0, opacity: 0.03, duration: 2, ease: "power4.out" }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [currentIndex]);

  // --- INTERACTIVE BACKGROUND (Neural Web & Scanners) ---
  useEffect(() => {
    setIsMounted(true);
    setParticles([...Array(25)].map(() => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      opacity: Math.random() * 0.4
    })));

    const ctx = gsap.context(() => {
        // Floating Orbs Idle
        gsap.to(".event-orb", {
            x: "random(-100, 100)",
            y: "random(-100, 100)",
            duration: 15,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });

        // Periodic Scanner Sweeps
        const sweepLines = () => {
            gsap.fromTo(".event-scanner-h", 
                { top: "-10%", opacity: 0 },
                { top: "110%", opacity: 0.5, duration: 4, ease: "power1.inOut", stagger: 2, repeat: -1 }
            );
            gsap.fromTo(".event-scanner-v", 
                { left: "-10%", opacity: 0 },
                { left: "110%", opacity: 0.5, duration: 6, ease: "power1.inOut", stagger: 3, repeat: -1 }
            );
        };
        sweepLines();

        // 3D Geometry Rotation
        gsap.to(".event-geometry", {
            rotateX: 360,
            rotateY: 360,
            duration: 20,
            repeat: -1,
            ease: "none"
        });

        // Mouse Parallax & Deep Interaction
        const handleMouseMove = (e: MouseEvent) => {
            const { clientX, clientY } = e;
            const xPos = (clientX / window.innerWidth - 0.5);
            const yPos = (clientY / window.innerHeight - 0.5);

            // Move Orbs
            gsap.to(".event-orb", {
                x: xPos * 150,
                y: yPos * 150,
                duration: 2,
                ease: "power2.out"
            });

            // Tilt Geometries
            gsap.to(".event-geometry-container", {
                x: xPos * 60,
                y: yPos * 60,
                rotateY: xPos * 20,
                rotateX: -yPos * 20,
                duration: 1.5,
                ease: "power2.out"
            });

            // Move Background Text
            gsap.to(bgTextRef.current, {
                x: -xPos * 80,
                y: -yPos * 50,
                duration: 2,
                ease: "power2.out"
            });

            // "Neural" Particles - Converge toward mouse
            gsap.to(".event-particle", {
                x: xPos * 40,
                y: yPos * 40,
                stagger: {
                    each: 0.02,
                    from: "center"
                },
                duration: 1.2,
                ease: "power1.out"
            });
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const paginate = (newDirection: number) => {
    setCurrentIndex((prev) => {
      let next = prev + newDirection;
      if (next >= newsEvents.length) next = 0;
      if (next < 0) next = newsEvents.length - 1;
      return next;
    });
  };

  const currentSlide = newsEvents[currentIndex];

  return (
    <section ref={sectionRef} className="relative w-full h-screen bg-[#050505] overflow-hidden text-white selection:bg-primary">
      
      {/* --- HYPER-INTERACTIVE BACKGROUND LAYER --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
         {/* Parallax Background Text */}
         <div 
            ref={bgTextRef}
            className="absolute inset-0 flex items-center justify-center whitespace-nowrap overflow-hidden select-none pointer-events-none"
         >
            <span className="text-[25vw] font-black uppercase italic leading-none text-white opacity-[0.02] tracking-tighter">
                {currentSlide.title}
            </span>
         </div>

         {/* Scanning Lasers */}
         <div className="event-scanner-h absolute left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent blur-[1px]" />
         <div className="event-scanner-v absolute top-0 w-[1px] h-full bg-gradient-to-b from-transparent via-primary/20 to-transparent blur-[1px]" />

         {/* Interactive Orbs */}
         <div className="event-orb absolute top-[10%] left-[0%] w-[50vw] h-[50vw] bg-primary/10 blur-[180px] rounded-full mix-blend-screen opacity-40" />
         <div className="event-orb absolute bottom-[0%] right-[0%] w-[60vw] h-[60vw] bg-yellow-900/10 blur-[240px] rounded-full mix-blend-screen opacity-30" />
         
         {/* 3D Floating Geometries */}
         <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
            {[...Array(3)].map((_, i) => (
                <div 
                    key={`geo-${i}`}
                    className="event-geometry-container absolute"
                    style={{
                        top: `${20 + i * 30}%`,
                        left: `${15 + i * 35}%`,
                        perspective: "1000px"
                    }}
                >
                    <div className="event-geometry w-24 h-24 border border-white/5 relative transform-style-3d">
                        <div className="absolute inset-0 border border-primary/10 transform rotateY-90" />
                        <div className="absolute inset-0 border border-primary/10 transform rotateX-90" />
                    </div>
                </div>
            ))}
         </div>

         {/* Neural Particle Swarm */}
         {isMounted && particles.map((p, i) => (
            <div 
                key={i}
                className="event-particle absolute w-[2px] h-[2px] bg-primary/30 rounded-full blur-[1px]"
                style={p}
            />
         ))}

         {/* Architectural Grid */}
         <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:80px_80px] opacity-20" />
         <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-black opacity-80" />
      </div>

      {/* --- MAIN CONTENT AREA --- */}
      <div className="relative z-10 w-full h-full">
        <div className="container mx-auto h-full flex items-center justify-center px-6 md:px-12">
           <div className="grid lg:grid-cols-12 gap-12 items-center w-full">
                
                {/* LEFT: CONTENT (Aesthetic info block) */}
                <div className="lg:col-span-4 flex flex-col justify-center">
                    <div className="flex items-center gap-4 text-primary mb-6 event-text-item">
                        <div className="h-[2px] w-12 bg-primary" />
                        <span className="text-[10px] font-black uppercase tracking-[0.5em]">{currentSlide.category}</span>
                    </div>
                    <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.8] mb-8 italic event-text-item">
                        {currentSlide.title.split(" ")[0]} <br />
                        <span className="text-primary">{currentSlide.title.split(" ").slice(1).join(" ")}</span>
                    </h2>
                    <div className="p-8 border-l-2 border-primary/20 bg-white/5 rounded-r-3xl backdrop-blur-xl mb-10 max-w-sm event-text-item">
                        <p className="text-base text-white/30 leading-relaxed italic font-light">
                            "{currentSlide.description}"
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 gap-3 mb-10 event-text-item">
                        <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5 backdrop-blur-md">
                            <Clock className="text-primary w-4 h-4" />
                            <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">{currentSlide.day}, {currentSlide.time}</p>
                        </div>
                        <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5 backdrop-blur-md">
                            <MapPin className="text-primary w-4 h-4" />
                            <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">{currentSlide.location}</p>
                        </div>
                    </div>

                    <button 
                        onClick={() => setShowDetails(true)}
                        className="group flex items-center gap-6 w-fit h-14 px-8 bg-primary text-black font-black uppercase tracking-[0.2em] rounded-full hover:bg-white transition-all duration-500 event-text-item"
                    >
                        <span className="text-[10px] text-black">Get Access</span>
                        <div className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center group-hover:rotate-45 transition-transform">
                            <ArrowRight className="w-4 h-4" />
                        </div>
                    </button>
                </div>

                {/* RIGHT: MEDIA - MAGNIFIED SCALE */}
                <div className="lg:col-span-8 relative h-[70vh] md:h-[85vh] flex items-center justify-center group event-media-item">
                    {/* Depth Effects */}
                    <div className="absolute inset-x-10 bottom-0 h-20 bg-black/90 blur-3xl rounded-full scale-110 opacity-70" />
                    <div className="absolute inset-0 bg-primary/20 blur-[180px] rounded-full scale-75 group-hover:scale-95 transition-transform duration-[2s]" />
                    
                    <div className="relative w-full h-full overflow-visible flex items-center justify-center">
                        <div className="relative w-full h-full transform transition-transform duration-1000 group-hover:scale-[1.03]">
                            {currentSlide.media.endsWith(".mp4") ? (
                                <video 
                                    src={currentSlide.media} 
                                    autoPlay 
                                    loop 
                                    muted 
                                    playsInline 
                                    className="w-full h-full object-contain drop-shadow-[0_80px_120px_rgba(0,0,0,1)]" 
                                />
                            ) : (
                                <Image 
                                    src={`/${currentSlide.media}`} 
                                    alt={currentSlide.title} 
                                    fill 
                                    className="object-contain drop-shadow-[0_80px_120px_rgba(0,0,0,1)]"
                                    sizes="(max-width: 768px) 100vw, 80vw"
                                    priority
                                />
                            )}
                        </div>
                        
                        {/* Interactive Date Overlay */}
                        <div className="absolute top-10 right-10 flex flex-col items-center justify-center w-24 h-24 md:w-32 md:h-32 rounded-[2.5rem] bg-black/60 backdrop-blur-3xl border border-white/10 text-white shadow-3xl opacity-0 group-hover:opacity-100 -translate-y-4 group-hover:translate-y-0 transition-all duration-700">
                            <span className="text-primary text-[10px] font-black uppercase tracking-[0.6em] mb-2">{currentSlide.month}</span>
                            <span className="text-5xl font-black italic leading-none">{currentSlide.date}</span>
                        </div>
                    </div>
                </div>

           </div>
        </div>

        {/* --- REFINED NAVIGATION CONTROLS --- */}
        <div className="absolute bottom-10 left-12 right-12 z-50 flex items-center justify-between pointer-events-none">
            
            <div className="pointer-events-auto bg-black/60 backdrop-blur-3xl border border-white/10 rounded-full p-2 flex items-center gap-2 shadow-2xl">
                <button
                    onClick={() => paginate(-1)}
                    className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-black transition-all"
                >
                    <ChevronLeft size={20} />
                </button>

                <div className="hidden md:flex items-center gap-3 px-6">
                    {newsEvents.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => setCurrentIndex(idx)}
                            className="group flex flex-col items-center gap-2"
                        >
                            <div className={`h-[2px] transition-all duration-700 rounded-full ${
                                idx === currentIndex ? "bg-primary w-12" : "bg-white/10 w-4 group-hover:bg-white/30"
                            }`} />
                        </button>
                    ))}
                </div>

                <button
                    onClick={() => paginate(1)}
                    className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-black transition-all"
                >
                    <ChevronRight size={20} />
                </button>
            </div>
        </div>

      </div>

      {/* --- DETAIL MODAL --- */}
      <AnimatePresence>
        {showDetails && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/95 backdrop-blur-3xl"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 30 }}
              className="relative max-w-5xl w-full bg-[#0a0a0a] border border-white/10 p-12 md:p-20 rounded-[3rem] shadow-[0_0_100px_rgba(0,0,0,1)] overflow-y-auto max-h-[90vh]"
            >
              <button 
                onClick={() => setShowDetails(false)}
                className="absolute top-8 right-8 p-4 rounded-full bg-white/5 hover:bg-primary hover:text-black transition-all"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="grid md:grid-cols-2 gap-20">
                  <div className="space-y-12">
                      <div>
                          <span className="text-primary text-[10px] font-black uppercase tracking-[0.8em] block mb-6">EVENT DETAILS</span>
                          <h3 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none italic">
                              {currentSlide.title}
                          </h3>
                      </div>
                      
                      <div className="p-10 bg-white/5 rounded-3xl border border-white/10 space-y-8 backdrop-blur-md">
                          <div className="flex items-center gap-6">
                              <Calendar className="text-primary w-6 h-6" />
                              <span className="text-xl font-bold tracking-wide uppercase">{currentSlide.day}, {currentSlide.date} {currentSlide.month}</span>
                          </div>
                          <div className="flex items-center gap-6">
                              <Clock className="text-primary w-6 h-6" />
                              <span className="text-xl font-bold tracking-wide">{currentSlide.time} — FINISH</span>
                          </div>
                          <div className="flex items-center gap-6">
                              <MapPin className="text-primary w-6 h-6" />
                              <span className="text-xl font-bold tracking-wide uppercase">{currentSlide.location}</span>
                          </div>
                      </div>

                      <p className="text-white/40 text-xl leading-relaxed italic font-medium">
                          "{currentSlide.description}"
                      </p>
                  </div>
                  
                  <div className="flex flex-col justify-end space-y-12">
                      <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden border border-white/10 bg-black">
                           {currentSlide.media.endsWith(".mp4") ? (
                             <video src={currentSlide.media} autoPlay loop muted playsInline className="w-full h-full object-contain" />
                           ) : (
                             <Image 
                               src={`/${currentSlide.media}`} 
                               alt={currentSlide.title} 
                               fill 
                               className="w-full h-full object-contain" 
                               sizes="(max-width: 768px) 100vw, 400px"
                             />
                           )}
                      </div>
                      <Button className="w-full h-20 bg-primary hover:bg-white text-black text-[10px] font-black uppercase tracking-[0.4em] rounded-full shadow-[0_20px_50px_rgba(234,179,8,0.2)]">
                          Reserve Access Pass
                      </Button>
                  </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .bg-radial-gradient {
          background: radial-gradient(circle at center, var(--tw-gradient-from), var(--tw-gradient-to));
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .rotateY-90 {
          transform: rotateY(90deg);
        }
        .rotateX-90 {
          transform: rotateX(90deg);
        }
      `}</style>
    </section>
  );
};

export default NewsEventSlider;