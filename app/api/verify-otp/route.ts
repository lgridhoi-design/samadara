import { NextRequest, NextResponse } from "next/server";
import { otpStore } from "../send-otp/route";

function formatPhone(phone: string): string {
  return phone.replace(/^0/, "62").replace(/\D/g, "");
}

export async function POST(req: NextRequest) {
  try {
    const { phoneNumber, otp } = await req.json();

    if (!phoneNumber || !otp) {
      return NextResponse.json(
        { success: false, message: "Nomor dan OTP wajib diisi" },
        { status: 400 }
      );
    }

    const formatted = formatPhone(phoneNumber);
    const data = otpStore[formatted];

    if (!data) {
      return NextResponse.json(
        { success: false, message: "OTP tidak ditemukan, minta ulang kode" },
        { status: 400 }
      );
    }

    if (Date.now() > data.expiredAt) {
      delete otpStore[formatted];
      return NextResponse.json(
        { success: false, message: "OTP sudah kadaluarsa, minta ulang kode" },
        { status: 400 }
      );
    }

    if (data.otp !== otp) {
      return NextResponse.json(
        { success: false, message: "Kode OTP salah" },
        { status: 400 }
      );
    }

    delete otpStore[formatted];
    return NextResponse.json({ success: true, message: "Verifikasi berhasil" });
  } catch (err) {
    console.error("verify-otp error:", err);
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
  }
}