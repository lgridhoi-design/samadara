"use client"

import { motion } from "framer-motion"

export const ProfessionalPreloader = () => {
  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 1.0 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#020202]"
    >
      <div className="relative flex flex-col items-center">
        {/* Garis Progress Tipis di Atas */}
        <motion.div  
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="absolute -top-10 left-0 h-[1px] bg-[#C5A059]/50"
        />

        {/* Animasi Text Reveal */}
        <div className="overflow-hidden h-[45px] md:h-[80px] flex items-center">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ 
              duration: 1, 
              ease: [0.16, 1, 0.3, 1],
              delay: 0.5 
            }}
            className="text-[#C5A059] font-serif italic text-4xl md:text-7xl tracking-tighter"
          >
            SAMADARA SLOW BAR.
          </motion.h1>
        </div>

        {/* Subtitle kecil yang memudar */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="text-white/20 text-[10px] uppercase tracking-[0.5em] mt-4 font-light"
        >
          Exclusive Experience
        </motion.p>
      </div>
    </motion.div>
  )
}
