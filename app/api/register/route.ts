// app/api/register/route.ts
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { z } from "zod";

// ── Validation Schema ──────────────────────────────────────
const RegisterSchema = z.object({
  firstName:   z.string().min(1, "First name is required").max(100),
  lastName:    z.string().min(1, "Last name is required").max(100),
  email:       z.string().email("Invalid email address"),
  dob:         z.string().refine((val) => !isNaN(Date.parse(val)), {
                 message: "Invalid date of birth",
               }),
  gender:      z.enum(["MALE", "FEMALE", "OTHER"], {
                 message: "Invalid gender value",
               }),
  phoneNumber: z.string().min(8, "Phone number too short").max(20),
});

// ── POST /api/register ─────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 1. Validate input
    const parsed = RegisterSchema.safeParse({
      ...body,
      // Normalize gender to uppercase to match enum
      gender: body.gender?.toUpperCase(),
    });

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Validasi gagal",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { firstName, lastName, email, dob, gender, phoneNumber } = parsed.data;

    // 2. Check duplicate email
    const existingEmail = await prisma.member.findUnique({
      where: { email },
      select: { id: true },
    });
    if (existingEmail) {
      return NextResponse.json(
        { success: false, message: "Email sudah terdaftar" },
        { status: 409 }
      );
    }

    // 3. Check duplicate phone
    const existingPhone = await prisma.member.findUnique({
      where: { phoneNumber },
      select: { id: true },
    });
    if (existingPhone) {
      return NextResponse.json(
        { success: false, message: "Nomor WhatsApp sudah terdaftar" },
        { status: 409 }
      );
    }

    // 4. Create member
    const member = await prisma.member.create({
      data: {
        firstName,
        lastName,
        email,
        dob:         new Date(dob),
        gender,
        phoneNumber,
        isPhoneVerified: true, // OTP sudah diverifikasi sebelum submit
      },
      select: {
        memberId:  true,
        firstName: true,
        lastName:  true,
        email:     true,
        createdAt: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Registrasi berhasil",
        data: member,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("[REGISTER_ERROR]", error);
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}