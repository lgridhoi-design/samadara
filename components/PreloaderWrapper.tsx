"use client";

import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { ProfessionalPreloader } from "@/components/ui/Preloader";

export function PreloaderWrapper({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted) return <div className="min-h-screen bg-[#050505]" />;

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <ProfessionalPreloader key="preloader" />}
      </AnimatePresence>
      {!loading && children}
    </>
  );
}
