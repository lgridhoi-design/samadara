"use client";

import Hero from "@/components/home/hero/hero";
import MapSection from "@/components/home/maps/mapsection";
export default function HomeView({ 
  newsComponent, 
  menuComponent,
  eventComponent
}: { 
  newsComponent: React.ReactNode, 
  menuComponent: React.ReactNode,
  eventComponent: React.ReactNode
}) {
  // Components are now dynamically loaded within the render cycle

  return (
    <>
      <main className="flex flex-col gap-8 md:gap-12 bg-transparent relative">
        {/* Global Fixed Masks */}
        <div className="fixed top-0 left-0 right-0 h-8 bg-gradient-to-b from-[#0a0a0a] to-transparent z-[100] pointer-events-none" />
        <div className="fixed bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#0a0a0a] to-transparent z-[100] pointer-events-none" />

        {/* Hero Section */}
        <div className="relative">
          <Hero />
        </div>

        {/* Events Section */}
        <div className="relative">
          <div className="absolute -top-8 left-0 right-0 h-8 bg-gradient-to-t from-[#0a0a0a] to-transparent z-20 pointer-events-none" />
          {eventComponent}
          <div className="absolute -bottom-8 left-0 right-0 h-8 bg-gradient-to-b from-[#0a0a0a] to-transparent z-20 pointer-events-none" />
        </div>

        {/* Menu Section */}
        <div className="relative">
          {menuComponent}
        </div>

        {/* Map Section */}
        <div className="relative">
          <MapSection />
        </div>

        {/* News Section */}
        <div className="relative">
          {newsComponent}
        </div>
      </main>
    </>
  );
}
