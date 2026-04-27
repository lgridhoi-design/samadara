import { NextRequest, NextResponse } from "next/server";

// In-memory store — ganti Redis/DB di production
export const otpStore: Record<string, { otp: string; expiredAt: number }> = {};

function formatPhone(phone: string): string {
  return phone.replace(/^0/, "62").replace(/\D/g, "");
}

function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function POST(req: NextRequest) {
  try {
    const { phoneNumber } = await req.json();

    if (!phoneNumber) {
      return NextResponse.json({ success: false, message: "Nomor wajib diisi" }, { status: 400 });
    }

    const formatted = formatPhone(phoneNumber);
    const otp = generateOTP();
    const expiredAt = Date.now() + 5 * 60 * 1000; // 5 menit
 
    otpStore[formatted] = { otp, expiredAt };

    const res = await fetch("https://api.fonnte.com/send", {
      method: "POST",
      headers: {
        Authorization: process.env.FONNTE_TOKEN!,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        target: formatted,
        message: `Halo! 👋\n\nKode verifikasi Samadara kamu:\n\n*${otp}*\n\nBerlaku selama 5 menit.\nJangan bagikan kode ini kepada siapapun.`,
        countryCode: "62",
      }),
    });

    const result = await res.json();

    console.log("=== FONNTE DEBUG ===");
    console.log("Token:", process.env.FONNTE_TOKEN ? "ADA ✅" : "TIDAK ADA ❌");
    console.log("Target nomor:", formatted);
    console.log("OTP yang digenerate:", otp);
    console.log("Fonnte response status:", res.status);
    console.log("Fonnte response body:", JSON.stringify(result, null, 2));
    console.log("====================");

    if (!res.ok || result.status === false) {
      return NextResponse.json(
        { success: false, message: "Gagal mengirim OTP ke WhatsApp" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, message: "OTP berhasil dikirim" });
  } catch (err) {
    console.error("send-otp error:", err);
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
  }
}