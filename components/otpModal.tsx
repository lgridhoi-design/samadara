"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

interface OtpModalProps {
  isOpen: boolean;
  phoneNumber: string;
  onVerified: () => void;
  onClose: () => void;
}

export function OtpModal({ isOpen, phoneNumber, onVerified, onClose }: OtpModalProps) {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(60);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (!isOpen) return;
    setResendCooldown(60);
    setOtp(["", "", "", "", "", ""]);
    setError("");
    const interval = setInterval(() => {
      setResendCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRefs.current[0]?.focus(), 100);
    }
  }, [isOpen]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError("");
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    const newOtp = ["", "", "", "", "", ""];
    pasted.split("").forEach((char, i) => {
      newOtp[i] = char;
    });
    setOtp(newOtp);
    inputRefs.current[Math.min(pasted.length, 5)]?.focus();
  };

  const handleVerify = async () => {
    const code = otp.join("");
    if (code.length < 6) return setError("Masukkan 6 digit kode OTP");

    setLoading(true);
    try {
      const res = await fetch("/api/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneNumber, otp: code }),
      });
      const data = await res.json();
      if (data.success) {
        onVerified();
      } else {
        setError(data.message || "Kode OTP salah");
        setOtp(["", "", "", "", "", ""]);
        setTimeout(() => inputRefs.current[0]?.focus(), 50);
      }
    } catch {
      setError("Terjadi kesalahan, coba lagi");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (resendCooldown > 0) return;
    try {
      await fetch("/api/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneNumber }),
      });
      setResendCooldown(60);
      setOtp(["", "", "", "", "", ""]);
      setError("");
      setTimeout(() => inputRefs.current[0]?.focus(), 50);
    } catch {
      setError("Gagal mengirim ulang OTP");
    }
  };

  const maskedNumber = phoneNumber
    .replace(/^0/, "62")
    .replace(/\D/g, "")
    .replace(/(\d{2})(\d{4})(\d{4})(\d+)/, "+$1 $2 $3 $4");

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/70 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 24 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="w-full max-w-md bg-charcoal/60 backdrop-blur-xl border border-white/10 p-8 md:p-10 shadow-2xl"
          >
            {/* Icon */}
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 border border-gold/40 flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-gold"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                  />
                </svg>
              </div>
            </div>

            <h2 className="font-serif text-3xl text-gold text-center mb-2 tracking-tight">
              Verify Your Number
            </h2>
            <p className="text-champagne/50 text-sm text-center uppercase tracking-[0.15em] mb-2">
              Code sent to WhatsApp
            </p>
            <p className="text-champagne/80 text-sm text-center font-medium mb-8">
              {maskedNumber}
            </p>

            {/* OTP Input Boxes */}
            <div className="flex gap-3 justify-center mb-6" onPaste={handlePaste}>
              {otp.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => {
                    inputRefs.current[i] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  className={`w-11 h-14 text-center text-xl font-bold bg-void/50 border text-gold
                    focus:outline-none focus:border-gold transition-colors duration-200
                    ${
                      error
                        ? "border-red-500/60"
                        : digit
                        ? "border-gold/60"
                        : "border-white/10"
                    }`}
                />
              ))}
            </div>

            {/* Error Message */}
            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-red-400/80 text-sm text-center mb-4"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>

            {/* Verify Button */}
            <Button
              onClick={handleVerify}
              disabled={loading || otp.join("").length < 6}
              className="w-full bg-gold hover:bg-gold/90 disabled:opacity-40 text-void font-bold py-6 text-sm tracking-widest uppercase transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.15)] rounded-none mb-4"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8H4z"
                    />
                  </svg>
                  Verifying...
                </span>
              ) : (
                "Verify & Continue"
              )}
            </Button>

            {/* Resend */}
            <p className="text-center text-champagne/40 text-sm">
              Didn&apos;t receive it?{" "}
              <button
                onClick={handleResend}
                disabled={resendCooldown > 0}
                className={`transition-colors duration-200 ${
                  resendCooldown > 0
                    ? "text-champagne/30 cursor-not-allowed"
                    : "text-gold hover:underline cursor-pointer"
                }`}
              >
                {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : "Resend Code"}
              </button>
            </p>

            {/* Back */}
            <button
              onClick={onClose}
              className="mt-6 w-full text-champagne/30 hover:text-champagne/60 text-xs uppercase tracking-widest transition-colors duration-200"
            >
              ← Change Number
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}