// // app/api/auth/[...nextauth]/route.ts
// import NextAuth, { type NextAuthOptions } from "next-auth";
// import GoogleProvider from "next-auth/providers/google";
// import CredentialsProvider from "next-auth/providers/credentials";
// import prisma from "@/lib/prisma";

// export const authOptions: NextAuthOptions = {
//   providers: [
//     // ── Google ─────────────────────────────────────────────
//     GoogleProvider({
//       clientId:     process.env.GOOGLE_CLIENT_ID!,
//       clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
//     }),

//     // ── Phone / OTP (OTP already verified on frontend) ─────
//     CredentialsProvider({
//       name: "Phone",
//       credentials: {
//         phoneNumber: { label: "Phone", type: "text" },
//       },
//       async authorize(credentials) {
//         if (!credentials?.phoneNumber) return null;

//         const member = await prisma.member.findUnique({
//           where: { phoneNumber: credentials.phoneNumber },
//           select: {
//             id:          true,
//             memberId:    true,
//             firstName:   true,
//             lastName:    true,
//             email:       true,
//             phoneNumber: true,
//             isActive:    true,
//           },
//         });

//         if (!member || !member.isActive) return null;

//         return {
//           id:          String(member.id),
//           memberId:    member.memberId,
//           name:        `${member.firstName} ${member.lastName}`,
//           email:       member.email,
//           phoneNumber: member.phoneNumber,
//         };
//       },
//     }),
//   ],

//   // ── Callbacks ──────────────────────────────────────────────
//   callbacks: {
//     async signIn({ user, account }) {
//       // Google sign-in: upsert member by email
//       if (account?.provider === "google") {
//         const [firstName, ...rest] = (user.name ?? "").split(" ");
//         const lastName = rest.join(" ") || "-";

//         await prisma.member.upsert({
//           where:  { email: user.email! },
//           update: { firstName, lastName },
//           create: {
//             firstName,
//             lastName,
//             email:       user.email!,
//             dob:         new Date("2000-01-01"), // placeholder — can be collected later
//             gender:      "OTHER",
//             phoneNumber: `google_${user.id}`,   // placeholder for unique constraint
//             isPhoneVerified: false,
//           },
//         });
//       }
//       return true;
//     },

//     async jwt({ token, user }) {
//       if (user) {
//         token.memberId    = (user as any).memberId;
//         token.phoneNumber = (user as any).phoneNumber;
//       }
//       return token;
//     },

//     async session({ session, token }) {
//       if (session.user) {
//         (session.user as any).memberId    = token.memberId;
//         (session.user as any).phoneNumber = token.phoneNumber;
//       }
//       return session;
//     },
//   },

//   pages: {
//     signIn:  "/login",
//     error:   "/login",
//   },

//   session: { strategy: "jwt" },
//   secret:  process.env.NEXTAUTH_SECRET,
// };

// const handler = NextAuth(authOptions);
// export { handler as GET, handler as POST };

// app/api/auth/[...nextauth]/route.ts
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

    // ── Phone / OTP ─────────────────────────────────────────
    CredentialsProvider({
      name: "Phone",
      credentials: {
        phoneNumber: { label: "Phone", type: "text" },
      },
      async authorize(credentials) {
        if (!credentials?.phoneNumber) return null;

        const member = await prisma.member.findUnique({
          where:  { phoneNumber: credentials.phoneNumber },
          select: {
            id: true, memberId: true, firstName: true, lastName: true,
            email: true, phoneNumber: true, avatarUrl: true,
            isProfileComplete: true, isActive: true,
          },
        });

        if (!member || !member.isActive) return null;

        return {
          id:                String(member.id),
          memberId:          member.memberId,
          name:              `${member.firstName ?? ""} ${member.lastName ?? ""}`.trim(),
          email:             member.email,
          image:             member.avatarUrl ?? null,
          phoneNumber:       member.phoneNumber,
          isProfileComplete: member.isProfileComplete,
        };
      },
    }),
  ],

  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google") {
        const [firstName, ...rest] = (user.name ?? "").split(" ");
        const lastName = rest.join(" ") || "";

        const existing = await prisma.member.findUnique({
          where:  { email: user.email! },
          select: { id: true },
        });

        if (!existing) {
          await prisma.member.create({
            data: {
              email:             user.email!,
              firstName,
              lastName,
              avatarUrl:         user.image ?? null,
              provider:          "GOOGLE",
              isProfileComplete: false,
              isActive:          true,
            },
          });
        } else {
          await prisma.member.update({
            where: { email: user.email! },
            data:  { avatarUrl: user.image ?? undefined },
          });
        }
      }
      return true;
    },

    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.memberId          = (user as any).memberId;
        token.phoneNumber       = (user as any).phoneNumber ?? null;
        token.isProfileComplete = (user as any).isProfileComplete ?? false;
      }

      // Refresh token setelah complete-profile berhasil
      if (trigger === "update" && session) {
        token.isProfileComplete = session.isProfileComplete;
        token.phoneNumber       = session.phoneNumber;
      }

      // Re-fetch dari DB agar selalu sinkron
      if (token.email && !user) {
        const member = await prisma.member.findUnique({
          where:  { email: token.email as string },
          select: { memberId: true, phoneNumber: true, isProfileComplete: true },
        });
        if (member) {
          token.memberId          = member.memberId;
          token.phoneNumber       = member.phoneNumber;
          token.isProfileComplete = member.isProfileComplete;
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

  pages: { signIn: "/login", error: "/login" },
  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };