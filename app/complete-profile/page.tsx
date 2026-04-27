"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { SelectCustom } from "@/components/ui/select-custom";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { OtpModal } from "@/components/otpModal";

interface FormData {
  firstName:   string;
  lastName:    string;
  dob:         string;
  gender:      string;
  phoneNumber: string;
}

interface FieldErrors {
  firstName?:   string[];
  lastName?:    string[];
  dob?:         string[];
  gender?:      string[];
  phoneNumber?: string[];
}

export default function CompleteProfilePage() {
  const { data: session, update: updateSession } = useSession();
  const router       = useRouter();
  const searchParams = useSearchParams();
  const fromPath     = searchParams.get("from") || "/booking";

  const [formData, setFormData] = useState<FormData>({
    firstName:   (session?.user as any)?.name?.split(" ")[0] ?? "",
    lastName:    (session?.user as any)?.name?.split(" ").slice(1).join(" ") ?? "",
    dob:         "",
    gender:      "",
    phoneNumber: "",
  });

  const [fieldErrors,   setFieldErrors]   = useState<FieldErrors>({});
  const [submitError,   setSubmitError]   = useState("");
  const [submitting,    setSubmitting]    = useState(false);
  const [sendingOtp,    setSendingOtp]    = useState(false);
  const [showOtp,       setShowOtp]       = useState(false);
  const [phoneVerified, setPhoneVerified] = useState(false);

  const genderOptions = [
    { label: "Male",   value: "male"   },
    { label: "Female", value: "female" },
    { label: "Other",  value: "other"  },
  ];

  // ── Handlers ──────────────────────────────────────────────
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    if (name === "phoneNumber") setPhoneVerified(false);
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  // ── Validate ───────────────────────────────────────────────
  const validate = (): boolean => {
    const errors: FieldErrors = {};
    if (!formData.firstName.trim()) errors.firstName   = ["First name is required"];
    if (!formData.lastName.trim())  errors.lastName    = ["Last name is required"];
    if (!formData.dob.trim())       errors.dob         = ["Date of birth is required"];
    if (!formData.gender)           errors.gender      = ["Gender is required"];
    if (!formData.phoneNumber.trim()) errors.phoneNumber = ["Phone number is required"];

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return false;
    }
    return true;
  };

  // ── Submit ke API setelah OTP verified ────────────────────
  const handleFinalSubmit = async () => {
    setSubmitting(true);
    setSubmitError("");

    try {
      const res  = await fetch("/api/complete-profile", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName:   formData.firstName.trim(),
          lastName:    formData.lastName.trim(),
          dob:         formData.dob,
          gender:      formData.gender,
          phoneNumber: formData.phoneNumber.trim(),
        }),
      });

      const data = await res.json();

      if (data.success) {
        // Update session JWT agar isProfileComplete = true
        await updateSession({
          isProfileComplete: true,
          phoneNumber:       formData.phoneNumber.trim(),
        });
        // Kembali ke halaman booking (atau dari mana user datang)
        router.push(fromPath);
      } else {
        if (data.errors) setFieldErrors(data.errors);
        setSubmitError(data.message || "Gagal menyimpan profil");
      }
    } catch {
      setSubmitError("Terjadi kesalahan jaringan, coba lagi.");
    } finally {
      setSubmitting(false);
    }
  };

  // ── Form submit: validasi → OTP → submit ──────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    if (!validate()) return;

    if (phoneVerified) {
      await handleFinalSubmit();
      return;
    }

    // Kirim OTP verifikasi nomor HP
    setSendingOtp(true);
    try {
      const res  = await fetch("/api/send-otp", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneNumber: formData.phoneNumber.trim() }),
      });
      const data = await res.json();

      if (data.success) {
        setShowOtp(true);
      } else {
        setSubmitError(data.message || "Gagal mengirim OTP");
      }
    } catch {
      setSubmitError("Terjadi kesalahan, coba lagi");
    } finally {
      setSendingOtp(false);
    }
  };

  const fieldErr = (key: keyof FieldErrors) => fieldErrors[key]?.[0];

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center py-20 px-4 overflow-hidden">
      {/* Background */}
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

      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-2xl"
      >
        <div className="bg-charcoal/40 backdrop-blur-xl border border-white/5 p-8 md:p-12 shadow-2xl">

          {/* Header */}
          <div className="text-center mb-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              {/* Avatar dari Google jika ada */}
              {session?.user?.image && (
                <div className="w-16 h-16 rounded-full overflow-hidden border border-gold/30 mx-auto mb-5">
                  <Image src={session.user.image} alt="Avatar" width={64} height={64} />
                </div>
              )}
              <h1 className="font-serif text-4xl md:text-5xl text-gold mb-3 tracking-tight">
                Complete Profile
              </h1>
              <p className="text-champagne/50 font-sans text-xs uppercase tracking-[0.25em]">
                Lengkapi data untuk melanjutkan booking
              </p>
            </motion.div>
          </div>

          {/* Info banner */}
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gold/5 border border-gold/15 px-5 py-4 mb-8 flex items-start gap-3"
          >
            <svg className="w-4 h-4 text-gold/70 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-champagne/60 text-xs leading-relaxed">
              Data ini diperlukan untuk keperluan booking. Cukup diisi sekali dan dapat diubah kapan saja di halaman profil.
            </p>
          </motion.div>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* First & Last Name */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="firstName" className="text-champagne/70 ml-1 text-xs uppercase tracking-wider">
                  First Name
                </Label>
                <Input
                  id="firstName" name="firstName"
                  placeholder="Your first name"
                  autoComplete="given-name"
                  value={formData.firstName}
                  onChange={handleChange}
                  className={`bg-void/40 border-white/10 text-champagne focus:border-gold h-12 rounded-none
                    ${fieldErr("firstName") ? "border-red-500/60" : ""}`}
                />
                {fieldErr("firstName") && <ErrMsg msg={fieldErr("firstName")!} />}
              </div>

              <div className="space-y-2">
                <Label htmlFor="lastName" className="text-champagne/70 ml-1 text-xs uppercase tracking-wider">
                  Last Name
                </Label>
                <Input
                  id="lastName" name="lastName"
                  placeholder="Your last name"
                  autoComplete="family-name"
                  value={formData.lastName}
                  onChange={handleChange}
                  className={`bg-void/40 border-white/10 text-champagne focus:border-gold h-12 rounded-none
                    ${fieldErr("lastName") ? "border-red-500/60" : ""}`}
                />
                {fieldErr("lastName") && <ErrMsg msg={fieldErr("lastName")!} />}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="dob" className="text-champagne/70 ml-1 text-xs uppercase tracking-wider">
                Date of Birth
              </Label>
              <Input
                id="dob" name="dob" type="date"
                value={formData.dob}
                onChange={handleChange}
                onClick={(e) => (e.target as HTMLInputElement).showPicker?.()}
                onFocus={(e) => (e.target as HTMLInputElement).showPicker?.()}
                onKeyDown={(e) => {
                  if (e.key !== "Tab") e.preventDefault();
                }}
                className={`bg-void/40 border-white/10 text-champagne focus:border-gold h-12 rounded-none cursor-pointer
                  ${fieldErr("dob") ? "border-red-500/60" : ""}`}
              />
              {fieldErr("dob") && <ErrMsg msg={fieldErr("dob")!} />}
            </div>

            {/* Gender + Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <SelectCustom
                label="Gender"
                options={genderOptions}
                placeholder="Choose your gender"
                value={formData.gender}
                onChange={(val) => handleSelectChange("gender", val)}
                error={fieldErr("gender")}
              />

              <div className="space-y-2">
                <Label htmlFor="phoneNumber" className="text-champagne/70 ml-1 text-xs uppercase tracking-wider">
                  WhatsApp Number
                </Label>
                <div className="relative">
                  <Input
                    id="phoneNumber" name="phoneNumber" type="tel"
                    placeholder="e.g. 628xxxxxxxxx"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    className={`bg-void/40 border-white/10 text-champagne focus:border-gold h-12 rounded-none pr-10
                      ${phoneVerified ? "border-gold/50" : ""}
                      ${fieldErr("phoneNumber") ? "border-red-500/60" : ""}`}
                  />
                  {phoneVerified && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
                      className="absolute right-3 top-1/2 -translate-y-1/2">
                      <svg className="w-5 h-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </motion.div>
                  )}
                </div>
                {phoneVerified && (
                  <p className="text-gold/60 text-xs ml-1 uppercase tracking-wider">✓ Number verified</p>
                )}
                {fieldErr("phoneNumber") && <ErrMsg msg={fieldErr("phoneNumber")!} />}
              </div>
            </div>

            {/* Submit error */}
            <AnimatePresence>
              {submitError && (
                <motion.p
                  key="err"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-red-400/80 text-sm text-center"
                >
                  {submitError}
                </motion.p>
              )}
            </AnimatePresence>

            {/* Button */}
            <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} className="pt-2">
              <Button
                type="submit"
                disabled={sendingOtp || submitting}
                className="w-full bg-gold hover:bg-gold/90 disabled:opacity-50 text-void font-bold py-6 text-sm tracking-[0.2em] uppercase transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.15)] rounded-none"
              >
                {sendingOtp ? (
                  <Spinner label="Sending OTP..." />
                ) : submitting ? (
                  <Spinner label="Saving..." />
                ) : phoneVerified ? (
                  "Save & Continue Booking"
                ) : (
                  "Verify & Save"
                )}
              </Button>
            </motion.div>
          </form>
        </div>
      </motion.div>

      {/* OTP Modal */}
      <OtpModal
        isOpen={showOtp}
        phoneNumber={formData.phoneNumber}
        onVerified={() => {
          setPhoneVerified(true);
          setShowOtp(false);
          handleFinalSubmit();
        }}
        onClose={() => setShowOtp(false)}
      />
    </div>
  );
}

// ── Helpers ────────────────────────────────────────────────
function ErrMsg({ msg }: { msg: string }) {
  return (
    <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
      className="text-red-400/80 text-xs ml-1">
      {msg}
    </motion.p>
  );
}

function Spinner({ label }: { label: string }) {
  return (
    <span className="flex items-center justify-center gap-2">
      <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
      </svg>
      {label}
    </span>
  );
}