"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import Image from "next/image";
import { OtpModal } from "@/components/otpModal";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";

export default function LoginPage() {
  return (
    <React.Suspense fallback={<div className="min-h-screen bg-black flex items-center justify-center text-gold">Loading...</div>}>
      <LoginContent />
    </React.Suspense>
  );
}

function LoginContent() {
  const searchParams = useSearchParams();
  const fromPath     = searchParams.get("from") || "/";

  const [mounted, setMounted] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [phoneError, setPhoneError]   = useState("");
  const [sendingOtp, setSendingOtp]   = useState(false);
  const [showOtp,    setShowOtp]      = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;


  // ── Phone submit ───────────────────────────────────────────
  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPhoneError("");

    if (!phoneNumber.trim()) {
      setPhoneError("Nomor WhatsApp wajib diisi");
      return;
    }
    if (phoneNumber.trim().length < 8) {
      setPhoneError("Nomor tidak valid");
      return;
    }

    setSendingOtp(true);
    try {
      const res  = await fetch("/api/send-otp", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneNumber: phoneNumber.trim() }),
      });
      const data = await res.json();

      if (data.success) {
        setShowOtp(true);
      } else {
        setPhoneError(data.message || "Gagal mengirim OTP, coba lagi.");
      }
    } catch {
      setPhoneError("Terjadi kesalahan jaringan, coba lagi.");
    } finally {
      setSendingOtp(false);
    }
  };

  // ── Google login ───────────────────────────────────────────
  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    try {
      await signIn("google", { callbackUrl: fromPath });
    } catch {
      setGoogleLoading(false);
    }
  };

  // ── OTP verified → redirect ────────────────────────────────
  const handleOtpVerified = async () => {
    setShowOtp(false);
    // Hit NextAuth credentials provider with phone
    await signIn("credentials", {
      phoneNumber: phoneNumber.trim(),
      callbackUrl: fromPath,
    });
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center px-4 overflow-hidden">
      {/* ── Background ── */}
      <div className="fixed inset-0 z-0">
        <Image
          src="/asset/hero-space.jpg"
          alt="Background"
          fill
          className="object-cover brightness-[0.6] blur-[8px] scale-105"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/70 to-black/90" />
      </div>

      {/* Decorative lines */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      {/* ── Card ── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="bg-charcoal/40 backdrop-blur-xl border border-white/5 p-8 md:p-12 shadow-2xl">

          {/* Header */}
          <div className="text-center mb-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.5 }}
            >
              {/* Logo mark */}
              <div className="w-12 h-12 border border-gold/30 flex items-center justify-center mx-auto mb-6">
                <div className="w-2 h-2 bg-gold/80 rotate-45" />
              </div>
              <h1 className="font-serif text-4xl md:text-5xl text-gold mb-3 tracking-tight">
                Welcome Back
              </h1>
              <p className="text-champagne/50 font-sans text-xs uppercase tracking-[0.25em]">
                Sign in to Samadara
              </p>
            </motion.div>
          </div>

          {/* ── Google Button ── */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={googleLoading}
              className="group w-full flex items-center justify-center gap-3 border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 text-champagne/80 hover:text-champagne transition-all duration-300 h-12 text-sm tracking-widest uppercase disabled:opacity-50"
            >
              {googleLoading ? (
                <Spinner />
              ) : (
                <>
                  <GoogleIcon />
                  Continue with Google
                </>
              )}
            </button>
          </motion.div>

          {/* ── Divider ── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex items-center gap-4 my-8"
          >
            <div className="flex-1 h-px bg-white/8" />
            <span className="text-champagne/30 text-xs uppercase tracking-[0.2em]">or</span>
            <div className="flex-1 h-px bg-white/8" />
          </motion.div>

          {/* ── Phone Form ── */}
          <motion.form
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.5 }}
            onSubmit={handlePhoneSubmit}
            className="space-y-5"
          >
            <div className="space-y-2">
              <Label htmlFor="phoneNumber" className="text-champagne/70 ml-1 text-xs uppercase tracking-wider">
                WhatsApp Number
              </Label>
              <Input
                id="phoneNumber"
                name="phoneNumber"
                type="tel"
                placeholder="e.g. 628xxxxxxxxx"
                value={phoneNumber}
                onChange={(e) => {
                  setPhoneNumber(e.target.value);
                  setPhoneError("");
                }}
                className={`bg-void/40 border-white/10 text-champagne placeholder:text-champagne/25
                  focus:border-gold h-12 rounded-none transition-colors duration-200
                  ${phoneError ? "border-red-500/60" : ""}`}
              />
              <AnimatePresence>
                {phoneError && (
                  <motion.p
                    key="phone-err"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="text-red-400/80 text-xs ml-1"
                  >
                    {phoneError}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
              <Button
                type="submit"
                disabled={sendingOtp}
                className="w-full bg-gold hover:bg-gold/90 disabled:opacity-50 text-void font-bold py-6 text-sm tracking-[0.2em] uppercase transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.15)] rounded-none"
              >
                {sendingOtp ? (
                  <span className="flex items-center justify-center gap-2">
                    <Spinner />
                    Sending OTP...
                  </span>
                ) : (
                  "Send OTP"
                )}
              </Button>
            </motion.div>
          </motion.form>

          {/* ── Footer ── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-10 pt-8 border-t border-white/5 text-center"
          >
            <p className="text-champagne/30 text-sm">
              Don't have an account?{" "}
              <a
                href="/register"
                className="text-gold/70 hover:text-gold transition-colors duration-200"
              >
                Register here
              </a>
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* ── OTP Modal ── */}
      <OtpModal
        isOpen={showOtp}
        phoneNumber={phoneNumber}
        onVerified={handleOtpVerified}
        onClose={() => setShowOtp(false)}
      />
    </div>
  );
}

// ── Icons & helpers ────────────────────────────────────────
function Spinner() {
  return (
    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24">
      <path
        fill="#EA4335"
        d="M5.266 9.765A7.077 7.077 0 0 1 12 4.909c1.69 0 3.218.6 4.418 1.582L19.91 3C17.782 1.145 15.055 0 12 0 7.27 0 3.198 2.698 1.24 6.65l4.026 3.115Z"
      />
      <path
        fill="#34A853"
        d="M16.04 18.013c-1.09.703-2.474 1.078-4.04 1.078a7.077 7.077 0 0 1-6.723-4.823l-4.04 3.067A11.965 11.965 0 0 0 12 24c2.933 0 5.735-1.043 7.834-3l-3.793-2.987Z"
      />
      <path
        fill="#4A90E2"
        d="M19.834 21c2.195-2.048 3.62-5.096 3.62-9 0-.71-.109-1.473-.272-2.182H12v4.637h6.436c-.317 1.559-1.17 2.766-2.395 3.558L19.834 21Z"
      />
      <path
        fill="#FBBC05"
        d="M5.277 14.268A7.12 7.12 0 0 1 4.909 12c0-.782.125-1.533.357-2.235L1.24 6.65A11.934 11.934 0 0 0 0 12c0 1.92.445 3.73 1.237 5.335l4.04-3.067Z"
      />
    </svg>
  );
}