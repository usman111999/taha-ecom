import NextAuth from "next-auth/next";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import type { JWT } from "next-auth/jwt";
import type { Session, User as NextAuthUser } from "next-auth";

type CustomToken = JWT & {
  sub?: string;
  role?: string;
  storeName?: string;
  verificationStatus?: string;
  email?: string;
};

const handler = NextAuth({
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        role: { label: "Role", type: "text" },
      },
      async authorize(credentials) {
        console.log("Auth attempt:", {
          email: credentials?.email,
          role: credentials?.role,
        });

        if (
          !credentials?.email ||
          !credentials?.password ||
          !credentials?.role
        ) {
          console.log("Missing credentials");
          return null;
        }

        // Remove hardcoded admin logic. Always check DB for user.
        await dbConnect();
        const user = await User.findOne({
          email: credentials.email,
          role: credentials.role,
        });

        console.log("User found:", user ? "Yes" : "No");

        if (!user) {
          console.log("User not found");
          return null;
        }

        const isPasswordValid = await bcrypt.compare(
          credentials.password,
          user.password
        );

        console.log("Password valid:", isPasswordValid);

        if (!isPasswordValid) {
          console.log("Invalid password");
          return null;
        }

        // Return user data for both admin and seller
        return {
          id: user._id.toString(),
          email: user.email,
          role: user.role,
          storeName: user.storeName,
          verificationStatus: user.verificationStatus,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }: { token: JWT; user?: NextAuthUser }) {
      if (user) {
        const u = user as {
          id?: string;
          role?: string;
          storeName?: string;
          verificationStatus?: string;
          email?: string;
        };
        const customToken = token as CustomToken;
        customToken.role = u.role ?? "";
        customToken.storeName = u.storeName ?? "";
        customToken.verificationStatus = u.verificationStatus ?? "";
        customToken.email = u.email ?? "";
        customToken.sub = u.id ?? "";
      }
      return token;
    },
    async session({ session, token }: { session: Session; token: JWT }) {
      const customToken = token as CustomToken;
      // Extend session.user instead of replacing it
      session.user = {
        ...session.user,
        id: customToken.sub ?? "",
        email: customToken.email ?? "",
        role: customToken.role ?? "",
        storeName: customToken.storeName ?? "",
        verificationStatus: customToken.verificationStatus ?? "",
      };
      return session;
    },
  },
  pages: {
    signIn: "/auth/signin",
    error: "/auth/error",
  },
  session: {
    strategy: "jwt" as const,
  },
});

export { handler as GET, handler as POST };
