// "use client";

// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { Label } from "@/components/ui/label";
// import { SelectCustom } from "@/components/ui/select-custom";
// import Image from "next/image";
// import { OtpModal } from "@/components/otpModal";

// export default function RegisterPage() {
//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     dob: "",
//     gender: "",
//     phoneNumber: "",
//   });

//   const [showOtp, setShowOtp] = useState(false);
//   const [isVerified, setIsVerified] = useState(false);
//   const [sendingOtp, setSendingOtp] = useState(false);
//   const [submitError, setSubmitError] = useState("");
//   const [submitSuccess, setSubmitSuccess] = useState(false);

//   const genderOptions = [
//     { label: "Male", value: "male" },
//     { label: "Female", value: "female" },
//     { label: "Other", value: "other" },
//   ];

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//     if (name === "phoneNumber") setIsVerified(false);
//   };

//   const handleSelectChange = (name: string, value: string) => {
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleFinalSubmit = async () => {
//     try {
//       // Ganti dengan API register kamu
//       console.log("Registering user:", formData);
//       setSubmitSuccess(true);
//     } catch {
//       setSubmitError("Gagal mendaftar, coba lagi.");
//     }
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setSubmitError("");

//     if (!formData.phoneNumber) {
//       setSubmitError("Nomor WhatsApp wajib diisi");
//       return;
//     }

//     // Jika sudah verified, langsung submit
//     if (isVerified) {
//       await handleFinalSubmit();
//       return;
//     }

//     // Kirim OTP
//     setSendingOtp(true);
//     try {
//       const res = await fetch("/api/send-otp", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ phoneNumber: formData.phoneNumber }),
//       });
//       const data = await res.json();
//       if (data.success) {
//         setShowOtp(true);
//       } else {
//         setSubmitError(data.message || "Gagal mengirim OTP");
//       }
//     } catch {
//       setSubmitError("Terjadi kesalahan, coba lagi");
//     } finally {
//       setSendingOtp(false);
//     }
//   };

//   if (submitSuccess) {
//     return (
//       <div className="relative min-h-screen w-full flex items-center justify-center px-4 overflow-hidden">
//         <div className="fixed inset-0 z-0">
//           <Image
//             src="/asset/hero-space.jpg"
//             alt="Background"
//             fill
//             className="object-cover brightness-[0.2] blur-[8px] scale-105"
//             priority
//           />
//           <div className="absolute inset-0 bg-gradient-to-b from-void/50 via-void/80 to-void" />
//         </div>
//         <motion.div
//           initial={{ opacity: 0, scale: 0.95 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.6, ease: "easeOut" }}
//           className="relative z-10 text-center"
//         >
//           <div className="w-20 h-20 border border-gold/40 flex items-center justify-center mx-auto mb-6">
//             <svg className="w-10 h-10 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
//             </svg>
//           </div>
//           <h1 className="font-serif text-4xl text-gold mb-3">Welcome to Samadara</h1>
//           <p className="text-champagne/60 text-sm uppercase tracking-[0.2em]">
//             Registration successful
//           </p>
//           <a
//             href="/login"
//             className="mt-8 inline-block text-gold/70 hover:text-gold text-sm uppercase tracking-widest transition-colors duration-200"
//           >
//             Proceed to Login →
//           </a>
//         </motion.div>
//       </div>
//     );
//   }

//   return (
//     <div className="relative min-h-screen w-full flex items-center justify-center py-20 px-4 overflow-hidden">
//       {/* Background */}
//       <div className="fixed inset-0 z-0">
//         <Image
//           src="/asset/hero-space.jpg"
//           alt="Background"
//           fill
//           className="object-cover brightness-[0.2] blur-[8px] scale-105"
//           priority
//         />
//         <div className="absolute inset-0 bg-gradient-to-b from-void/50 via-void/80 to-void" />
//       </div>

//       <div className="absolute top-0 left-0 w-full h-1 bg-gold/30 blur-sm" />
//       <div className="absolute bottom-0 right-0 w-full h-1 bg-gold/20 blur-[2px]" />

//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8, ease: "easeOut" }}
//         className="relative z-10 w-full max-w-2xl"
//       >
//         <div className="bg-charcoal/40 backdrop-blur-xl border border-white/5 p-8 md:p-12 shadow-2xl">
//           <div className="text-center mb-10">
//             <motion.h1
//               initial={{ opacity: 0, scale: 0.95 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ delay: 0.2, duration: 0.5 }}
//               className="font-serif text-4xl md:text-5xl text-gold mb-3 tracking-tight"
//             >
//               Join the Space
//             </motion.h1>
//             <p className="text-champagne/60 font-sans text-sm uppercase tracking-[0.2em]">
//               Start your journey with Samadara
//             </p>
//           </div>

//           <form onSubmit={handleSubmit} className="space-y-6">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div className="space-y-2">
//                 <Label htmlFor="firstName" className="text-champagne/80 ml-1">
//                   First Name
//                 </Label>
//                 <Input
//                   id="firstName"
//                   name="firstName"
//                   placeholder="Enter your first name"
//                   autoComplete="given-name"
//                   value={formData.firstName}
//                   onChange={handleChange}
//                   className="bg-void/40 border-white/10 text-champagne focus:border-gold h-12 rounded-none"
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="lastName" className="text-champagne/80 ml-1">
//                   Last Name
//                 </Label>
//                 <Input
//                   id="lastName"
//                   name="lastName"
//                   placeholder="Enter your last name"
//                   autoComplete="family-name"
//                   value={formData.lastName}
//                   onChange={handleChange}
//                   className="bg-void/40 border-white/10 text-champagne focus:border-gold h-12 rounded-none"
//                 />
//               </div>
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="email" className="text-champagne/80 ml-1">
//                 Email Address
//               </Label>
//               <Input
//                 id="email"
//                 name="email"
//                 type="email"
//                 placeholder="email@example.com"
//                 autoComplete="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 className="bg-void/40 border-white/10 text-champagne focus:border-gold h-12 rounded-none"
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="dob" className="text-champagne/80 ml-1">
//                 Date of Birth
//               </Label>
//               <Input
//                 id="dob"
//                 name="dob"
//                 placeholder="YYYY/MM/DD"
//                 value={formData.dob}
//                 onChange={handleChange}
//                 className="bg-void/40 border-white/10 text-champagne focus:border-gold h-12 rounded-none"
//               />
//             </div>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <SelectCustom
//                 label="Gender"
//                 options={genderOptions}
//                 placeholder="Choose your gender"
//                 value={formData.gender}
//                 onChange={(val) => handleSelectChange("gender", val)}
//               />

//               {/* Phone Number + Verified Badge */}
//               <div className="space-y-2">
//                 <Label htmlFor="phoneNumber" className="text-champagne/80 ml-1">
//                   WhatsApp Number
//                 </Label>
//                 <div className="relative">
//                   <Input
//                     id="phoneNumber"
//                     name="phoneNumber"
//                     type="tel"
//                     placeholder="e.g. 628xxxxxxxxx"
//                     value={formData.phoneNumber}
//                     onChange={handleChange}
//                     className={`bg-void/40 border-white/10 text-champagne focus:border-gold h-12 rounded-none pr-10
//                       ${isVerified ? "border-gold/50" : ""}`}
//                   />
//                   {isVerified && (
//                     <motion.div
//                       initial={{ scale: 0 }}
//                       animate={{ scale: 1 }}
//                       className="absolute right-3 top-1/2 -translate-y-1/2"
//                     >
//                       <svg
//                         className="w-5 h-5 text-gold"
//                         fill="none"
//                         viewBox="0 0 24 24"
//                         stroke="currentColor"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth={2}
//                           d="M5 13l4 4L19 7"
//                         />
//                       </svg>
//                     </motion.div>
//                   )}
//                 </div>
//                 {isVerified && (
//                   <p className="text-gold/60 text-xs ml-1 uppercase tracking-wider">
//                     ✓ Number verified
//                   </p>
//                 )}
//               </div>
//             </div>

//             {/* Submit Error */}
//             {submitError && (
//               <motion.p
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 className="text-red-400/80 text-sm text-center"
//               >
//                 {submitError}
//               </motion.p>
//             )}

//             <motion.div
//               whileHover={{ scale: 1.01 }}
//               whileTap={{ scale: 0.99 }}
//               className="pt-4"
//             >
//               <Button
//                 type="submit"
//                 disabled={sendingOtp}
//                 className="w-full bg-gold hover:bg-gold/90 disabled:opacity-50 text-void font-bold py-6 text-lg tracking-widest uppercase transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.2)] rounded-none"
//               >
//                 {sendingOtp ? (
//                   <span className="flex items-center justify-center gap-2">
//                     <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
//                       <circle
//                         className="opacity-25"
//                         cx="12"
//                         cy="12"
//                         r="10"
//                         stroke="currentColor"
//                         strokeWidth="4"
//                       />
//                       <path
//                         className="opacity-75"
//                         fill="currentColor"
//                         d="M4 12a8 8 0 018-8v8H4z"
//                       />
//                     </svg>
//                     Sending OTP...
//                   </span>
//                 ) : isVerified ? (
//                   "Complete Registration"
//                 ) : (
//                   "Register"
//                 )}
//               </Button>
//             </motion.div>
//           </form>

//           <div className="mt-10 pt-8 border-t border-white/5 text-center">
//             <p className="text-champagne/40 text-sm">
//               Already have an account?{" "}
//               <a href="/login" className="text-gold hover:underline transition-all">
//                 Login here
//               </a>
//             </p>
//           </div>
//         </div>
//       </motion.div>

//       {/* OTP Modal */}
//       <OtpModal
//         isOpen={showOtp}
//         phoneNumber={formData.phoneNumber}
//         onVerified={() => {
//           setIsVerified(true);
//           setShowOtp(false);
//           handleFinalSubmit();
//         }}
//         onClose={() => setShowOtp(false)}
//       />
//     </div>
//   );
// }

"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { SelectCustom } from "@/components/ui/select-custom";
import Image from "next/image";
import { OtpModal } from "@/components/otpModal";

// ── Types ──────────────────────────────────────────────────
interface FormData {
  firstName:   string;
  lastName:    string;
  email:       string;
  dob:         string;
  gender:      string;
  phoneNumber: string;
}

interface FieldErrors {
  firstName?:   string[];
  lastName?:    string[];
  email?:       string[];
  dob?:         string[];
  gender?:      string[];
  phoneNumber?: string[];
}

export default function RegisterPage() {
  const [formData, setFormData] = useState<FormData>({
    firstName:   "",
    lastName:    "",
    email:       "",
    dob:         "",
    gender:      "",
    phoneNumber: "",
  });

  const [showOtp,     setShowOtp]     = useState(false);
  const [isVerified,  setIsVerified]  = useState(false);
  const [sendingOtp,  setSendingOtp]  = useState(false);
  const [submitting,  setSubmitting]  = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitSuccess, setSubmitSuccess] = useState(false);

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
    if (name === "phoneNumber") setIsVerified(false);
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  // ── Client-side quick validation before OTP ───────────────
  const validateForm = (): boolean => {
    const errors: FieldErrors = {};
    if (!formData.firstName.trim()) errors.firstName = ["First name is required"];
    if (!formData.lastName.trim())  errors.lastName  = ["Last name is required"];
    if (!formData.email.trim())     errors.email     = ["Email is required"];
    if (!formData.dob.trim())       errors.dob       = ["Date of birth is required"];
    if (!formData.gender)           errors.gender    = ["Gender is required"];
    if (!formData.phoneNumber.trim()) errors.phoneNumber = ["Phone number is required"];

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return false;
    }
    return true;
  };

  // ── Final submit → hits /api/register ─────────────────────
  const handleFinalSubmit = async () => {
    setSubmitting(true);
    setSubmitError("");

    try {
      const res = await fetch("/api/register", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName:   formData.firstName.trim(),
          lastName:    formData.lastName.trim(),
          email:       formData.email.trim().toLowerCase(),
          dob:         formData.dob,
          gender:      formData.gender,
          phoneNumber: formData.phoneNumber.trim(),
        }),
      });

      const data = await res.json();

      if (data.success) {
        setSubmitSuccess(true);
      } else {
        // Handle field-level errors from server
        if (data.errors) {
          setFieldErrors(data.errors);
        }
        setSubmitError(data.message || "Registrasi gagal, coba lagi.");
      }
    } catch {
      setSubmitError("Terjadi kesalahan jaringan, coba lagi.");
    } finally {
      setSubmitting(false);
    }
  };

  // ── Main form submit ───────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");

    // Validate all fields first
    if (!validateForm()) return;

    // Already OTP-verified → straight to register
    if (isVerified) {
      await handleFinalSubmit();
      return;
    }

    // Send OTP first
    setSendingOtp(true);
    try {
      const res  = await fetch("/api/send-otp", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneNumber: formData.phoneNumber }),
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

  // ── Field error helper ────────────────────────────────────
  const fieldErr = (key: keyof FieldErrors) =>
    fieldErrors[key]?.[0];

  // ── Success Screen ────────────────────────────────────────
  if (submitSuccess) {
    return (
      <div className="relative min-h-screen w-full flex items-center justify-center px-4 overflow-hidden">
        <div className="fixed inset-0 z-0">
          <Image
            src="/asset/hero-space.jpg"
            alt="Background"
            fill
            className="object-cover scale-110 blur-xl brightness-[0.9]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-void/50 via-void/80 to-void" />
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative z-10 text-center"
        >
          <div className="w-20 h-20 border border-gold/40 flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="font-serif text-4xl text-gold mb-3">Welcome to Samadara</h1>
          <p className="text-champagne/60 text-sm uppercase tracking-[0.2em]">
            Registration successful
          </p>
          <a
            href="/login"
            className="mt-8 inline-block text-gold/70 hover:text-gold text-sm uppercase tracking-widest transition-colors duration-200"
          >
            Proceed to Login →
          </a>
        </motion.div>
      </div>
    );
  }

  // ── Form ──────────────────────────────────────────────────
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center py-20 px-4 overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 z-0">
        <Image
          src="/asset/hero-space.jpg"
          alt="Background"
          fill
          className="object-cover brightness-[0.2] blur-[8px] scale-105"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-void/50 via-void/80 to-void" />
      </div>

      <div className="absolute top-0 left-0 w-full h-1 bg-gold/30 blur-sm" />
      <div className="absolute bottom-0 right-0 w-full h-1 bg-gold/20 blur-[2px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-2xl"
      >
        <div className="bg-charcoal/40 backdrop-blur-xl border border-white/5 p-8 md:p-12 shadow-2xl">
          <div className="text-center mb-10">
            <motion.h1
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="font-serif text-4xl md:text-5xl text-gold mb-3 tracking-tight"
            >
              Join the Space
            </motion.h1>
            <p className="text-champagne/60 font-sans text-sm uppercase tracking-[0.2em]">
              Start your journey with Samadara
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* First & Last Name */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="firstName" className="text-champagne/80 ml-1">
                  First Name
                </Label>
                <Input
                  id="firstName"
                  name="firstName"
                  placeholder="Enter your first name"
                  autoComplete="given-name"
                  value={formData.firstName}
                  onChange={handleChange}
                  className={`bg-void/40 border-white/10 text-champagne focus:border-gold h-12 rounded-none
                    ${fieldErr("firstName") ? "border-red-500/60" : ""}`}
                />
                {fieldErr("firstName") && (
                  <p className="text-red-400/80 text-xs ml-1">{fieldErr("firstName")}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="lastName" className="text-champagne/80 ml-1">
                  Last Name
                </Label>
                <Input
                  id="lastName"
                  name="lastName"
                  placeholder="Enter your last name"
                  autoComplete="family-name"
                  value={formData.lastName}
                  onChange={handleChange}
                  className={`bg-void/40 border-white/10 text-champagne focus:border-gold h-12 rounded-none
                    ${fieldErr("lastName") ? "border-red-500/60" : ""}`}
                />
                {fieldErr("lastName") && (
                  <p className="text-red-400/80 text-xs ml-1">{fieldErr("lastName")}</p>
                )}
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-champagne/80 ml-1">
                Email Address
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="email@example.com"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                className={`bg-void/40 border-white/10 text-champagne focus:border-gold h-12 rounded-none
                  ${fieldErr("email") ? "border-red-500/60" : ""}`}
              />
              {fieldErr("email") && (
                <p className="text-red-400/80 text-xs ml-1">{fieldErr("email")}</p>
              )}
            </div>

            {/* Date of Birth */}
            <div className="space-y-2">
              <Label htmlFor="dob" className="text-champagne/80 ml-1">
                Date of Birth
              </Label>
              <Input
                id="dob"
                name="dob"
                type="date"
                placeholder="YYYY-MM-DD"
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
              {fieldErr("dob") && (
                <p className="text-red-400/80 text-xs ml-1">{fieldErr("dob")}</p>
              )}
            </div>

            {/* Gender + Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <SelectCustom
                  label="Gender"
                  options={genderOptions}
                  placeholder="Choose your gender"
                  value={formData.gender}
                  onChange={(val) => handleSelectChange("gender", val)}
                  error={fieldErr("gender")}
                />
              </div>

              {/* Phone Number + Verified Badge */}
              <div className="space-y-2">
                <Label htmlFor="phoneNumber" className="text-champagne/80 ml-1">
                  WhatsApp Number
                </Label>
                <div className="relative">
                  <Input
                    id="phoneNumber"
                    name="phoneNumber"
                    type="tel"
                    placeholder="e.g. 628xxxxxxxxx"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    className={`bg-void/40 border-white/10 text-champagne focus:border-gold h-12 rounded-none pr-10
                      ${isVerified ? "border-gold/50" : ""}
                      ${fieldErr("phoneNumber") ? "border-red-500/60" : ""}`}
                  />
                  {isVerified && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute right-3 top-1/2 -translate-y-1/2"
                    >
                      <svg className="w-5 h-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </motion.div>
                  )}
                </div>
                {isVerified && (
                  <p className="text-gold/60 text-xs ml-1 uppercase tracking-wider">
                    ✓ Number verified
                  </p>
                )}
                {fieldErr("phoneNumber") && (
                  <p className="text-red-400/80 text-xs ml-1">{fieldErr("phoneNumber")}</p>
                )}
              </div>
            </div>

            {/* Submit Error */}
            {submitError && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-red-400/80 text-sm text-center"
              >
                {submitError}
              </motion.p>
            )}

            {/* Submit Button */}
            <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} className="pt-4">
              <Button
                type="submit"
                disabled={sendingOtp || submitting}
                className="w-full bg-gold hover:bg-gold/90 disabled:opacity-50 text-void font-bold py-6 text-lg tracking-widest uppercase transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.2)] rounded-none"
              >
                {sendingOtp ? (
                  <LoadingSpinner label="Sending OTP..." />
                ) : submitting ? (
                  <LoadingSpinner label="Registering..." />
                ) : isVerified ? (
                  "Complete Registration"
                ) : (
                  "Register"
                )}
              </Button>
            </motion.div>
          </form>

          <div className="mt-10 pt-8 border-t border-white/5 text-center">
            <p className="text-champagne/40 text-sm">
              Already have an account?{" "}
              <a href="/login" className="text-gold hover:underline transition-all">
                Login here
              </a>
            </p>
          </div>
        </div>
      </motion.div>

      {/* OTP Modal */}
      <OtpModal
        isOpen={showOtp}
        phoneNumber={formData.phoneNumber}
        onVerified={() => {
          setIsVerified(true);
          setShowOtp(false);
          handleFinalSubmit();       // ← langsung submit setelah OTP verified
        }}
        onClose={() => setShowOtp(false)}
      />
    </div>
  );
}

// ── Spinner helper ─────────────────────────────────────────
function LoadingSpinner({ label }: { label: string }) {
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