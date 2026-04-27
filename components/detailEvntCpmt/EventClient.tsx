"use client"

import { useState } from "react"
import Poster from "./Poster"
import Content from "./Content"
import OtherEvents from "./OtherEvents"

export default function EventClient({ events }: any) {
  const [activeEvent, setActiveEvent] = useState(events[0])
  const otherEventsList = events.filter((ev: any) => ev.id !== activeEvent.id)

  const handleEventChange = (event: any) => {
    window.scrollTo({ top: 0, behavior: "smooth" })
    setActiveEvent(event)
  }

  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-gold/30 pt-28 pb-40 px-6 md:px-12 lg:px-20 overflow-x-hidden">
      {/* Background Decorative Elements */}
      <div className="fixed top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] pointer-events-none z-50" />
      <div className="fixed -top-1/4 -right-1/4 w-[800px] h-[800px] bg-gold/5 blur-[150px] rounded-full pointer-events-none -z-10" />

      <div key={activeEvent.id} className="max-w-7xl mx-auto mb-40">
        <div className="grid grid-cols-1 lg:grid-cols-[48%_52%] gap-12 lg:gap-20 items-start">
          <Poster image={activeEvent.image} id={activeEvent.id} />
          <Content event={activeEvent} />
        </div>
      </div>

      <OtherEvents events={otherEventsList} onChange={handleEventChange} />
      
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;700;800;900&display=swap');
        
        body {
          font-family: 'Manrope', sans-serif;
          background-color: #050505;
        }

        .text-gold {
          color: #D4AF37;
        }

        .bg-gold {
          background-color: #D4AF37;
        }

        .border-gold {
          border-color: #D4AF37;
        }
      `}</style>
    </main>
  )
}
