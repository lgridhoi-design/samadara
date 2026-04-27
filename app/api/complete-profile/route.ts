// app/api/complete-profile/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/prisma";
import { z } from "zod";

const CompleteProfileSchema = z.object({
  firstName:   z.string().min(1, "First name is required").max(100),
  lastName:    z.string().min(1, "Last name is required").max(100),
  dob:         z.string().refine((v) => !isNaN(Date.parse(v)), { message: "Invalid date" }),
  gender:      z.enum(["MALE", "FEMALE", "OTHER"]),
  phoneNumber: z.string().min(8, "Phone number too short").max(20),
});

export async function POST(req: NextRequest) {
  // 1. Pastikan user sudah login
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  try {
    const body   = await req.json();
    const parsed = CompleteProfileSchema.safeParse({
      ...body,
      gender: body.gender?.toUpperCase(),
    });

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: "Validasi gagal", errors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { firstName, lastName, dob, gender, phoneNumber } = parsed.data;

    // 2. Cek duplikat nomor HP (kecuali milik user sendiri)
    const existingPhone = await prisma.member.findFirst({
      where: {
        phoneNumber,
        NOT: { email: session.user.email },
      },
      select: { id: true },
    });

    if (existingPhone) {
      return NextResponse.json(
        { success: false, message: "Nomor WhatsApp sudah digunakan akun lain" },
        { status: 409 }
      );
    }

    // 3. Update member
    const updated = await prisma.member.update({
      where: { email: session.user.email },
      data: {
        firstName,
        lastName,
        dob:               new Date(dob),
        gender,
        phoneNumber,
        isPhoneVerified:   true,
        isProfileComplete: true,   // ← flag utama
      },
      select: {
        memberId:          true,
        firstName:         true,
        lastName:          true,
        isProfileComplete: true,
        phoneNumber:       true,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Profil berhasil dilengkapi",
      data: updated,
    });

  } catch (error) {
    console.error("[COMPLETE_PROFILE_ERROR]", error);
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}