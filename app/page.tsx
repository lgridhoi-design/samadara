"use client"

import { useState, useEffect } from "react"
import { AnimatePresence } from "framer-motion"
import { ProfessionalPreloader } from "@/components/ui/Preloader"
import { Hero } from "@/components/home/hero/hero"
import NewsEventSlider from "@/components/home/event/event"
import MainMenuPage from "@/components/home/menu/MenuMainPage"
import { MapSection } from "@/components/home/maps/mapsection"
import NewsSection from "@/components/home/news/news"

export default function Home() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading time or wait for assets
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1500) // Slightly shorter than the preloader's internal exit delay if needed, 
              // but here we wait for the preloader's own exit transition.
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <ProfessionalPreloader key="preloader" />}
      </AnimatePresence>

      <main className="flex flex-col gap-8 md:gap-12 bg-transparent relative">
      {/* Global Fixed Masks - Minimalized */}
      <div className="fixed top-0 left-0 right-0 h-8 bg-gradient-to-b from-[#0a0a0a] to-transparent z-[100] pointer-events-none" />
      <div className="fixed bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#0a0a0a] to-transparent z-[100] pointer-events-none" />

      {/* Hero Section */}
      <div className="relative">
        <Hero />
      </div>

      {/* Events Section with Bridge Gradients */}
      <div className="relative">
        <div className="absolute -top-8 left-0 right-0 h-8 bg-gradient-to-t from-[#0a0a0a] to-transparent z-20 pointer-events-none" />
        <NewsEventSlider />
        <div className="absolute -bottom-8 left-0 right-0 h-8 bg-gradient-to-b from-[#0a0a0a] to-transparent z-20 pointer-events-none" />
      </div>

      {/* Menu Section */}
      <div className="relative">
        <MainMenuPage />
      </div>

      {/* Map Section */}
      <div className="relative">
        <MapSection />
      </div>
      {/* News Section */}
      <div className="relative">
        <NewsSection />
      </div>
    </main>
  </>
)
}
 