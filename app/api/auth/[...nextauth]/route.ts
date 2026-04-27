import NextAuth, { type NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import prisma from "@/lib/prisma";

export const authOptions: NextAuthOptions = {
  providers: [
    // ── Google ─────────────────────────────────────────────
    GoogleProvider({
      clientId:     process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),

    // ── Phone / OTP (OTP already verified on frontend) ─────
    CredentialsProvider({
      name: "Phone",
      credentials: {
        phoneNumber: { label: "Phone", type: "text" },
      },
      async authorize(credentials) {
        if (!credentials?.phoneNumber) return null;

        const member = await prisma.member.findUnique({
          where: { phoneNumber: credentials.phoneNumber },
          select: {
            id:          true,
            memberId:    true,
            firstName:   true,
            lastName:    true,
            email:       true,
            phoneNumber: true,
            isActive:    true,
            isProfileComplete: true,
          },
        });

        if (!member || !member.isActive) return null;

        return {
          id:          String(member.id),
          memberId:    member.memberId,
          name:        `${member.firstName} ${member.lastName}`,
          email:       member.email,
          phoneNumber: member.phoneNumber,
          isProfileComplete: member.isProfileComplete,
        };
      },
    }),
  ],

  // ── Callbacks ──────────────────────────────────────────────
  callbacks: {
    async signIn({ user, account }) {
      // Google sign-in: upsert member by email
      if (account?.provider === "google") {
        const [firstName, ...rest] = (user.name ?? "").split(" ");
        const lastName = rest.join(" ") || "-";

        await prisma.member.upsert({
          where:  { email: user.email! },
          update: { firstName, lastName },
          create: {
            firstName,
            lastName,
            email:       user.email!,
            dob:         new Date("2000-01-01"), // placeholder — can be collected later
            gender:      "OTHER",
            phoneNumber: `google_${user.id}`,   // placeholder for unique constraint
            isPhoneVerified: false,
          },
        });
      }
      return true;
    },

    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.memberId          = (user as any).memberId;
        token.phoneNumber       = (user as any).phoneNumber;
        token.isProfileComplete = (user as any).isProfileComplete;
      }

      // Handle session update (from client side useSession().update())
      if (trigger === "update" && session) {
        if (session.isProfileComplete !== undefined) {
          token.isProfileComplete = session.isProfileComplete;
        }
        if (session.phoneNumber !== undefined) {
          token.phoneNumber = session.phoneNumber;
        }
      }

      // Optional: Fetch latest data from DB if needed
      // This ensures middleware always has fresh status
      if (token.email && token.isProfileComplete === undefined) {
        try {
          const member = await prisma.member.findUnique({
            where: { email: token.email },
            select: { isProfileComplete: true }
          });
          token.isProfileComplete = member?.isProfileComplete ?? false;
        } catch (error) {
          console.error("JWT Callback Error:", error);
          token.isProfileComplete = false;
        }
      }

      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        (session.user as any).memberId          = token.memberId;
        (session.user as any).phoneNumber       = token.phoneNumber;
        (session.user as any).isProfileComplete = token.isProfileComplete;
      }
      return session;
    },
  },

  pages: {
    signIn:  "/login",
    error:   "/login",
  },

  session: { strategy: "jwt" },
  secret:  process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
