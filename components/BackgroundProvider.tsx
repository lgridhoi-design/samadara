"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { motion } from "framer-motion";

type BackgroundContextType = {
  bgColor: string;
  setBgColor: (color: string) => void;
};

const BackgroundContext = createContext<BackgroundContextType | undefined>(undefined);

export function BackgroundProvider({ children }: { children: React.ReactNode }) {
  const [bgColor, setBgColor] = useState("#0a0a0a");

  return (
    <BackgroundContext.Provider value={{ bgColor, setBgColor }}>
      <div className="relative w-full min-h-screen">
        {/* Background Layer */}
        <motion.div
          className="fixed inset-0 z-0"
          animate={{ backgroundColor: bgColor }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
        
        {/* Content Layer */}
        <div className="relative z-10 w-full">
          {children}
        </div>
      </div>
    </BackgroundContext.Provider>
  );
}

export function useBackground() {
  const context = useContext(BackgroundContext);
  if (!context) {
    throw new Error("useBackground must be used within BackgroundProvider");
  }
  return context;
}
