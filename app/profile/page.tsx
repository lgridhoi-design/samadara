"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import {
  User, Phone, Mail, Calendar,
  LogOut, ClipboardList, ChevronRight,
  Edit3
} from "lucide-react";

// ── Nav items ──────────────────────────────────────────────
type NavKey = "account" | "reservation";

const NAV_ITEMS: { key: NavKey; label: string; icon: React.ReactNode }[] = [
  { key: "account",     label: "My Account",     icon: <User className="w-4 h-4" /> },
  { key: "reservation", label: "My Reservation", icon: <ClipboardList className="w-4 h-4" /> },
];

export default function ProfilePage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [activeNav, setActiveNav] = useState<NavKey>("account");

  const user = session?.user as any;
  const fullName    = user?.name  ?? "—";
  const email       = user?.email ?? "—";
  const phoneNumber = user?.phoneNumber ?? null;
  const memberSince = user?.createdAt
    ? new Date(user.createdAt).getFullYear()
    : new Date().getFullYear();

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/login" });
  };

  return (
    <div className="relative min-h-screen w-full pt-28 pb-20 px-4 md:px-8 overflow-hidden">

      {/* ── Background ── */}
      <div className="fixed inset-0 z-0">
        <Image
          src="/asset/hero-space.jpg"
          alt="bg"
          fill
          className="object-cover brightness-[0.55] blur-[6px] scale-105"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/75 to-black/95" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* ── Page Title ── */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="font-serif text-3xl md:text-4xl text-gold tracking-tight">
            My Account
          </h1>
          <div className="w-16 h-px bg-gold/40 mt-3" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-6">

          {/* SIDEBAR */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="bg-black/40 backdrop-blur-xl border border-white/8 p-6 space-y-6">

              {/* Avatar */}
              <div className="flex flex-col items-center text-center pt-2 pb-4 border-b border-white/8">
                <div className="relative mb-4">
                  <div className="w-20 h-20 border-2 border-gold/40 overflow-hidden flex items-center justify-center bg-gold/5">
                    {user?.image ? (
                      <Image src={user.image} alt="avatar" width={80} height={80} className="object-cover" />
                    ) : (
                      <span className="font-serif text-3xl text-gold/70">
                        {fullName.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div className="absolute bottom-1 right-1 w-3 h-3 bg-gold rounded-full border-2 border-black/60" />
                </div>

                <h2 className="font-serif text-xl text-champagne tracking-wide">{fullName}</h2>
              </div>

              {/* Navigation */}
              <nav className="space-y-1">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.key}
                    onClick={() => setActiveNav(item.key)}
                    className={`w-full flex items-center justify-between px-4 py-3 transition-all duration-200 group
                      ${activeNav === item.key
                        ? "bg-gold/10 border-l-2 border-gold text-gold"
                        : "text-champagne/50 hover:text-champagne/80 hover:bg-white/4 border-l-2 border-transparent"
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      {item.icon}
                      <span className="text-sm font-medium tracking-wide">{item.label}</span>
                    </div>
                    {activeNav === item.key && (
                      <ChevronRight className="w-3.5 h-3.5 text-gold/60" />
                    )}
                  </button>
                ))}

                <div className="h-px bg-white/5 my-2" />

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 text-champagne/40 hover:text-red-400/80 hover:bg-red-500/5 transition-all duration-200 group border-l-2 border-transparent"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="text-sm font-medium tracking-wide">Log Out</span>
                </button>
              </nav>
            </div>
          </motion.aside>

          {/* MAIN */}
          <motion.main
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <AnimatePresence mode="wait">

              {/* ACCOUNT */}
              {activeNav === "account" && (
                <motion.div
                  key="account"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="bg-black/40 backdrop-blur-xl border border-white/8 p-8 md:p-10"
                >
                  <div className="flex items-center justify-between mb-8 pb-5 border-b border-white/8">
                    <div>
                      <h2 className="font-serif text-2xl text-champagne tracking-wide">Profile Details</h2>
                      <p className="text-champagne/30 text-xs uppercase tracking-widest mt-1">
                        Member since {memberSince}
                      </p>
                    </div>
                    <button
                      onClick={() => router.push("/complete-profile")}
                      className="flex items-center gap-2 border border-gold/25 hover:border-gold/60 text-gold/60 hover:text-gold px-4 py-2 text-xs uppercase tracking-widest transition-all duration-200"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Edit
                    </button>
                  </div>

                  <ProfileRow label="Full Name" value={fullName} />
                  <ProfileRow label="Phone Number" value={phoneNumber} />
                  <ProfileRow label="Email" value={email} />
                  <ProfileRow
                    label="Date of Birth"
                    value={user?.dob
                      ? new Date(user.dob).toLocaleDateString("id-ID")
                      : "Belum diisi"}
                  />
                </motion.div>
              )}

              {/* RESERVATION */}
              {activeNav === "reservation" && (
                <motion.div
                  key="reservation"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="bg-black/40 backdrop-blur-xl border border-white/8 p-8 md:p-10"
                >
                  <div className="pb-5 border-b border-white/8 mb-8">
                    <h2 className="font-serif text-2xl text-champagne tracking-wide">My Reservation</h2>
                  </div>

                  <div className="py-20 flex flex-col items-center justify-center text-center">
                    <p className="text-champagne/30 text-sm uppercase tracking-widest mb-2">
                      Belum ada reservasi
                    </p>
                    <button
                      onClick={() => router.push("/booking")}
                      className="mt-8 border border-gold/30 hover:border-gold/60 text-gold/60 hover:text-gold px-6 py-2.5 text-xs uppercase tracking-widest transition-all duration-200"
                    >
                      Buat Reservasi
                    </button>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </motion.main>

        </div>
      </div>
    </div>
  );
}

// ProfileRow
function ProfileRow({ label, value }: { label: string; value?: string | null }) {
  return (
    <div className="flex items-center justify-between py-5">
      <div>
        <p className="text-xs text-champagne/35">{label}</p>
        <p className="text-sm text-champagne">{value || "—"}</p>
      </div>
    </div>
  );
}