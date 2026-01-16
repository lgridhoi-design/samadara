"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/shadcn/ui/badge"
import Image from "next/image"
import { motion } from "framer-motion"

// Custom Color Palette (Avoiding global CSS variables as requested)
const COLORS = {
  background: "#050505",
  cardBg: "#0d0d0d",
  cardBorder: "#1a1a1a",
  accent: "#D4AF37", // Gold
  accentHover: "#FFBF00", // Brighter Gold
  textPrimary: "#FFFFFF",
  textSecondary: "#A0A0A0",
  textMuted: "#666666",
  badgeBg: "#1a1a1a",
  divider: "#222222",
}

export default function MenuPage() {
  return (
    <div 
      className="min-h-screen p-6 md:p-12 pb-32 relative overflow-hidden"
      style={{ 
        background: `
          radial-gradient(circle at 20% 10%, rgba(212, 175, 55, 0.05) 0%, transparent 25%),
          radial-gradient(circle at 80% 30%, rgba(212, 175, 55, 0.03) 0%, transparent 30%),
          radial-gradient(circle at 40% 80%, rgba(212, 175, 55, 0.04) 0%, transparent 35%),
          linear-gradient(to bottom, ${COLORS.background} 0%, #0a0a0a 50%, ${COLORS.background} 100%)
        `,
        color: COLORS.textPrimary, 
        fontFamily: "'Inter', sans-serif" 
      }}
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" 
           style={{ 
             backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, ${COLORS.divider} 2px, ${COLORS.divider} 4px)`,
             backgroundSize: "100% 4px"
           }} 
      />
      
      {/* Subtle noise texture */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none mix-blend-overlay"
           style={{
             backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")"
           }}
      />

      {/* Header Section */}
      <header className="text-center mb-20 space-y-6 pt-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center gap-3"
        >
          <div className="h-[1px] w-8 translate-y-px" style={{ backgroundColor: COLORS.accent }} />
          <span className="text-[10px] md:text-xs tracking-[0.4em] font-bold uppercase" style={{ color: COLORS.accent }}>
            Premium Selection
          </span>
          <div className="h-[1px] w-8 translate-y-px" style={{ backgroundColor: COLORS.accent }} />
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-6xl md:text-8xl font-serif tracking-tight"
          style={{ 
            color: COLORS.accent,
            textShadow: "0 0 30px rgba(212, 175, 55, 0.15)",
            fontFamily: "Georgia, 'Times New Roman', Times, serif"
          }}
        >
          SAMADARA
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="max-w-xl mx-auto text-sm md:text-base leading-relaxed font-light italic"
          style={{ color: COLORS.textSecondary }}
        >
          "Where every sip tells a story of elegance and mystery."
        </motion.p>
      </header>

      {/* Navigation / Filters */}
      <Tabs defaultValue="all" className="w-full max-w-6xl mx-auto">
        <div className="flex justify-center mb-16 px-4">
          <TabsList 
            className="flex flex-wrap h-auto justify-center gap-3 p-2 rounded-2xl border"
            style={{ backgroundColor: "rgba(255,255,255,0.03)", borderColor: COLORS.divider }}
          >
            <MenuTabTrigger value="all" label="All" />
            <MenuTabTrigger value="signature" label="Signature" icon="✨" />
            <MenuTabTrigger value="classic" label="Classic" icon="🍸" />
            <MenuTabTrigger value="wines" label="Wines" icon="🍷" />
            <MenuTabTrigger value="champagne" label="Sparkling" icon="🥂" />
          </TabsList>
        </div>

        <TabsContent value="all" className="mt-0 space-y-32">
          <MenuSections />
        </TabsContent>
        <TabsContent value="signature" className="mt-0">
          <SignatureCocktails />
        </TabsContent>
        <TabsContent value="classic" className="mt-0">
          <ClassicCocktails />
        </TabsContent>
        <TabsContent value="wines" className="mt-0">
          <Wines />
        </TabsContent>
        <TabsContent value="champagne" className="mt-0">
          <div className="text-center py-32 border border-dashed rounded-3xl" style={{ borderColor: COLORS.divider }}>
            <span className="text-4xl block mb-4">🥂</span>
            <h3 className="text-xl font-serif italic mb-2">Champagne & Sparkling</h3>
            <p className="text-sm" style={{ color: COLORS.textMuted }}>Our premium bubbles are being chilled. Stay tuned.</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function MenuTabTrigger({ value, label, icon }: { value: string, label: string, icon?: string }) {
  return (
    <TabsTrigger 
      value={value}
      className="data-[state=active]:bg-[#D4AF37] data-[state=active]:text-black data-[state=active]:shadow-lg rounded-xl px-5 py-2.5 text-xs md:text-sm font-medium transition-all duration-500 flex items-center gap-2 border-none ring-0 focus:ring-0"
      style={{ 
        color: COLORS.textPrimary,
        backgroundColor: "transparent",
      }}
    >
      {icon && <span className="text-base group-data-[state=active]:opacity-100 opacity-60 transition-opacity">{icon}</span>}
      {label}
    </TabsTrigger>
  )
}

function SectionHeader({ title, icon }: { title: string, icon: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="relative flex items-center gap-5 mb-12"
    >
      <div className="flex items-center justify-center w-12 h-12 rounded-full border border-gold/20" style={{ backgroundColor: "rgba(212, 175, 55, 0.05)", borderColor: "rgba(212, 175, 55, 0.2)" }}>
        <span className="text-2xl">{icon}</span>
      </div>
      <h2 
        className="text-3xl md:text-4xl font-serif tracking-tight"
        style={{ fontFamily: "Georgia, serif", color: COLORS.textPrimary }}
      >
        {title}
      </h2>
      <div className="flex-grow h-[1px]" style={{ backgroundColor: COLORS.divider }} />
    </motion.div>
  )
}

function MenuSections() {
  return (
    <div className="space-y-32">
      <SignatureCocktails />
      <ClassicCocktails />
      <Wines />
    </div>
  )
}

function SignatureCocktails() {
  const cocktails = [
    {
      name: "Midnight Eclipse",
      description: "Vodka, blue curacao, butterfly pea flower, lime, topped with edible gold",
      price: "185.000",
      image: "/asset/menujos.jpeg",
      popular: true
    },
    {
      name: "Golden Hour",
      description: "Aged rum, passion fruit, honey syrup, champagne float",
      price: "195.000",
      image: "/asset/menujos.jpeg",
      popular: true,
    },
    {
      name: "Velvet Night",
      description: "Whiskey, dark cherry, bitters, smoked with oak",
      price: "210.000",
      image: "/images/velvet-night.jpg",
    },
    {
      name: "Neon Dreams",
      description: "Gin, elderflower, cucumber, tonic, LED ice cube",
      price: "175.000",
      image: "/images/neon-dreams.jpg",
    },
  ]

  return (
    <section className="max-w-6xl mx-auto px-4">
      <SectionHeader title="Signature Cocktails" icon="✨" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {cocktails.map((cocktail, index) => (
          <MenuCard key={index} {...cocktail} />
        ))}
      </div>
    </section>
  )
}

function ClassicCocktails() {
  const cocktails = [
    {
      name: "Old Fashioned",
      description: "Bourbon, angostura bitters, sugar, orange peel",
      price: "145.000",
      image: "/images/old-fashioned.jpg",
    },
    {
      name: "Espresso Martini",
      description: "Vodka, fresh espresso, coffee liqueur",
      price: "155.000",
      image: "/images/espresso-martini.jpg",
      popular: true,
    },
    {
      name: "Mojito",
      description: "White rum, fresh mint, lime, soda water",
      price: "135.000",
      image: "/images/mojito.jpg",
    },
    {
      name: "Margarita",
      description: "Tequila, triple sec, fresh lime, salt rim",
      price: "140.000",
      image: "/images/margarita.jpg",
    },
  ]

  return (
    <section className="max-w-6xl mx-auto px-4">
      <SectionHeader title="Classic Cocktails" icon="🍸" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {cocktails.map((cocktail, index) => (
          <MenuCard key={index} {...cocktail} />
        ))}
      </div>
    </section>
  )
}

function Wines() {
  const wines = [
    {
      name: "Chateau Margaux",
      description: "2015 Bordeaux with notes of blackcurrant and cedar",
      price: "3.500.000",
      image: "/images/chateau-margaux.jpg",
    },
    {
      name: "Cloudy Bay",
      description: "Crisp New Zealand Sauvignon Blanc with citrus and tropical notes",
      price: "850.000",
      image: "/images/cloudy-bay.jpg",
    },
  ]

  return (
    <section className="max-w-6xl mx-auto px-4">
      <SectionHeader title="Wines" icon="🍷" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {wines.map((wine, index) => (
          <MenuCard key={index} {...wine} />
        ))}
      </div>
    </section>
  )
}

interface MenuCardProps {
  name: string
  description: string
  price: string
  image: string
  popular?: boolean
}

function MenuCard({ name, description, price, image, popular }: MenuCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="group"
    >
      <Card 
        className="overflow-hidden border transition-all duration-500 flex flex-col h-full rounded-2xl shadow-2xl relative"
        style={{ 
          backgroundColor: COLORS.cardBg, 
          borderColor: COLORS.cardBorder,
        }}
      >
        {/* Taller image with compact description */}
        <div className="relative h-96 w-full overflow-hidden" style={{ backgroundColor: "rgba(0,0,0,0.2)" }}>
          <Image
            src={image}
            alt={name}
            fill
            className="object-contain transition-opacity duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-transparent opacity-20" />
          
          {popular && (
            <div 
              className="absolute top-4 right-4 px-2 py-0.5 rounded-full text-[9px] uppercase tracking-widest font-bold shadow-lg"
              style={{ backgroundColor: COLORS.accent, color: "black" }}
            >
              Popular
            </div>
          )}
        </div>

        <CardContent className="p-3 flex-grow space-y-1 relative">
          <h3 
            className="text-base font-serif tracking-wide group-hover:text-[#D4AF37] transition-colors"
            style={{ color: COLORS.textPrimary }}
          >
            {name}
          </h3>
          
          <p 
            className="text-[10px] leading-snug line-clamp-2 font-medium"
            style={{ color: COLORS.textSecondary }}
          >
            {description}
          </p>
        </CardContent>

        <CardFooter 
          className="px-3 py-2 flex justify-end items-end border-t"
          style={{ borderColor: COLORS.cardBorder }}
        >
          <div className="text-right">
            <div className="text-[10px] uppercase tracking-widest font-bold mb-0.5" style={{ color: COLORS.textMuted }}>Price</div>
            <div 
              className="text-base font-bold tracking-tight"
              style={{ color: COLORS.accent }}
            >
              <span className="text-[10px] mr-1 opacity-60 italic">Rp</span>{price}
            </div>
          </div>
        </CardFooter>
        
        {/* Subtle glow effect on hover */}
        <div className="absolute inset-0 border-2 border-transparent group-hover:border-gold/20 rounded-2xl transition-all duration-500 pointer-events-none" 
             style={{ boxShadow: "inset 0 0 20px rgba(212,175,55,0)" }} />
      </Card>
    </motion.div>
  )
}