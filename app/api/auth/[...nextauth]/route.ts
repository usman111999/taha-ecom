import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import { JWT } from "next-auth/jwt";
import { Session } from "next-auth";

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
    async jwt({ token, user }: { token: JWT; user?: Record<string, unknown> }) {
      if (user) {
        token.role = String(user.role);
        token.storeName = user.storeName ? String(user.storeName) : undefined;
        token.verificationStatus = user.verificationStatus
          ? String(user.verificationStatus)
          : undefined;
      }
      return token;
    },
    async session({ session, token }: { session: Session; token: JWT }) {
      if (token) {
        session.user.id =
          "sub" in token && typeof token.sub === "string" ? token.sub : "";
        session.user.role = token.role as string;
        session.user.storeName = token.storeName as string;
        session.user.verificationStatus = token.verificationStatus as string;
      }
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
