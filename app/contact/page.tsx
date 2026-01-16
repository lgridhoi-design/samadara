"use client"

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence, Variants } from "framer-motion"
import { Instagram, Linkedin, Twitter, Globe, ArrowUpRight, CheckCircle2, AlertCircle } from "lucide-react"

// --- Constants ---
const SOCIAL_LINKS = [
  { name: "LinkedIn", Icon: Linkedin, href: "#" },
  { name: "Instagram", Icon: Instagram, href: "#" },
  { name: "Twitter", Icon: Twitter, href: "#" },
  { name: "Dribbble", Icon: Globe, href: "#" },
]

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.8, ease: [0.215, 0.61, 0.355, 1] },
  }),
}

// --- Background Living Element ---
const LivingBackground = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: (e.clientX / window.innerWidth) - 0.5, y: (e.clientY / window.innerHeight) - 0.5 })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <motion.div 
        animate={{ x: mousePos.x * 60, y: mousePos.y * 60 }}
        className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-[#C5A059]/10 blur-[150px] rounded-full"
      />
      <motion.div 
        animate={{ x: mousePos.x * -40, y: mousePos.y * -40 }}
        className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-[#C5A059]/5 blur-[120px] rounded-full"
      />
      <div className="absolute top-1/4 -left-20 opacity-[0.02] select-none">
        <h2 className="text-[20vw] font-serif italic rotate-90 tracking-widest">STUDIO</h2>
      </div>
    </div>
  )
}

const FloatingInput = ({ label, name, type = "text", value, onChange, error }: any) => (
  <div className="relative z-0 w-full mb-10 group">
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      className={`block py-4 px-0 w-full text-lg text-white bg-transparent border-0 border-b appearance-none focus:outline-none focus:ring-0 transition-all duration-500 peer ${
        error ? "border-red-500/50 focus:border-red-500" : "border-white/10 focus:border-[#C5A059]"
      }`}
      placeholder=" "
    />
    <label className={`peer-focus:font-medium absolute text-sm duration-300 transform -translate-y-8 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-8 uppercase tracking-[0.2em] ${
      error ? "text-red-400" : "text-white/30 peer-focus:text-[#C5A059]"
    }`}>
      {label}
    </label>
    {error && (
      <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute right-0 bottom-4 text-red-500">
        <AlertCircle size={16} />
      </motion.span>
    )}
  </div>
)

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", service: "", message: "" })
  const [emailError, setEmailError] = useState(false)
  const [isSent, setIsSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setFormData({ ...formData, email: val })
    setEmailError(val.length > 0 ? !validateEmail(val) : false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (emailError || !formData.email) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1800))
    setLoading(false)
    setIsSent(true)
  }

  return (
    <main className="min-h-screen bg-[#020202] text-white selection:bg-[#C5A059]/30 pt-40 pb-20 relative overflow-hidden">

      <LivingBackground />
      <div className="fixed inset-0 pointer-events-none z-[60] opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-12 gap-20">
          
          <div className="lg:col-span-12 mb-10">
            <motion.div custom={0} initial="hidden" animate="visible" variants={fadeUp}>
              <span className="inline-block px-4 py-1.5 border border-[#C5A059]/20 rounded-full text-[10px] uppercase tracking-[0.3em] text-[#C5A059] mb-8 bg-[#C5A059]/5 backdrop-blur-md">
                Contact Us
              </span>
              <h1 className="text-[clamp(3rem,10vw,7rem)] font-serif leading-[0.8] tracking-tighter mb-8 italic">
                Let's create <br /> 
                <span className="not-italic text-[#C5A059] drop-shadow-[0_0_30px_rgba(197,160,89,0.2)]">something</span> iconic.
              </h1>
            </motion.div>
          </div>

          {/* Form Section */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {!isSent ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-4 bg-white/[0.03] border border-white/10 p-8 md:p-12 rounded-3xl backdrop-blur-xl shadow-2xl relative overflow-hidden group"
                >
                  <div className="grid md:grid-cols-2 gap-x-8">
                    <FloatingInput label="Full Name" name="name" value={formData.name} onChange={(e: any) => setFormData({...formData, name: e.target.value})} />
                    <FloatingInput label="Email Address" name="email" type="email" value={formData.email} onChange={handleEmailChange} error={emailError} />
                  </div>
                  <FloatingInput label="Service Interest" name="service" value={formData.service} onChange={(e: any) => setFormData({...formData, service: e.target.value})} />
                  <div className="relative z-0 w-full mb-12 group">
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="block py-4 px-0 w-full text-lg text-white bg-transparent border-0 border-b border-white/10 focus:outline-none focus:ring-0 focus:border-[#C5A059] peer transition-all duration-500 resize-none rounded-none placeholder-transparent"
                      placeholder="Message"
                      required
                    ></textarea>
                    <label className="peer-focus:font-medium absolute text-sm text-white/30 duration-300 transform -translate-y-8 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#C5A059] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-8 uppercase tracking-[0.2em]">
                      Message
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={loading || emailError}
                    className="relative inline-flex items-center justify-center px-12 py-5 overflow-hidden font-medium transition-all bg-[#C5A059] rounded-xl group w-full md:w-auto disabled:opacity-50"
                  >
                    <span className="absolute inset-0 border-0 group-hover:border-[40px] ease-linear duration-100 transition-all border-black/10 rounded-xl"></span>
                    <span className="relative w-full text-black text-[12px] uppercase tracking-[0.3em] font-bold">
                      {loading ? "Transmitting..." : "Send Message"}
                    </span>
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                  className="h-[500px] flex flex-col items-center justify-center text-center space-y-6 border border-[#C5A059]/20 rounded-3xl bg-[#C5A059]/5 backdrop-blur-xl"
                >
                  <CheckCircle2 size={60} className="text-[#C5A059] animate-pulse" />
                  <h3 className="text-3xl font-serif italic">Message Received</h3>
                  <button onClick={() => setIsSent(false)} className="underline text-[#C5A059] text-xs tracking-widest uppercase hover:text-white">Send another</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Section (Info) */}
          <div className="lg:col-span-5 flex flex-col justify-between py-4">
            <div className="space-y-16">
              {/* Studio Diletakkan di Atas Inquiries */}
              <motion.section custom={2} initial="hidden" animate="visible" variants={fadeUp}>
                <h4 className="text-[10px] uppercase tracking-[0.4em] text-[#C5A059] mb-6 font-bold">Studio</h4>
                <address className="not-italic text-2xl text-white/60 font-light leading-relaxed">
                  263 Homebush Road, <br />
                  Strathfield South 2136 <br />
                  Sydney, Australia
                </address>
              </motion.section>

              {/* Inquiries */}
              <motion.section custom={3} initial="hidden" animate="visible" variants={fadeUp}>
                <h4 className="text-[10px] uppercase tracking-[0.4em] text-[#C5A059] mb-6 font-bold">Inquiries</h4>
                <div className="space-y-4">
                  <p className="text-3xl font-light hover:text-[#C5A059] transition-colors cursor-pointer tracking-tight">helen@helenarvan.com</p>
                  <p className="text-3xl font-light">+61 421 307 998</p>
                </div>
              </motion.section>

              <motion.section custom={4} initial="hidden" animate="visible" variants={fadeUp}>
                <h4 className="text-[10px] uppercase tracking-[0.4em] text-[#C5A059] mb-6 font-bold">Follow Us</h4>
                <div className="flex flex-wrap gap-8">
                  {SOCIAL_LINKS.map((link) => (
                    <motion.a 
                      key={link.name} href={link.href}
                      whileHover={{ x: 5, color: "#C5A059" }}
                      className="text-white/40 flex items-center gap-2"
                    >
                      <span className="text-[11px] uppercase tracking-widest">{link.name}</span>
                      <ArrowUpRight size={14} />
                    </motion.a>
                  ))}
                </div>
              </motion.section>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Outfit:wght@100..900&display=swap');
        :root { --font-main: 'Outfit', sans-serif; --font-heading: 'Playfair Display', serif; }
        body { background-color: #020202; overflow-x: hidden; }
        main { font-family: var(--font-main); }
        h1, h3 { font-family: var(--font-heading); }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: #C5A059; }
      `}</style>
    </main>
  )
}