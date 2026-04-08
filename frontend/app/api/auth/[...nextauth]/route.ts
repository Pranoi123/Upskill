import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import axios from "axios";

const BACKEND_URL = (process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000").replace("localhost", "127.0.0.1");

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
      authorization: {
        params: {
          prompt: "select_account",
        },
      },
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        try {
          const res = await axios.post(`${BACKEND_URL}/api/auth/login`, {
            email: credentials.email,
            password: credentials.password,
          });
          
          if (res.data.user && res.data.accessToken) {
            return {
              id: res.data.user.id,
              name: res.data.user.name,
              email: res.data.user.email,
              role: res.data.user.role,
              accessToken: res.data.accessToken,
            };
          }
          return null;
        } catch (error: any) {
          throw new Error(error.response?.data?.error || "Login failed");
        }
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider === "google") {
        try {
          const res = await axios.post(`${BACKEND_URL}/api/auth/oauth/google`, {
            googleId: account.providerAccountId,
            email: user.email,
            name: user.name,
            avatar: user.image,
          });
          if (res.data.accessToken) {
            // Store backend token inside the user object to pass it to the JWT callback
            (user as any).accessToken = res.data.accessToken;
            (user as any).id = res.data.user.id;
            (user as any).role = res.data.user.role;
            return true;
          }
          return false;
        } catch (error) {
          console.error("Google sync error:", error);
          return false;
        }
      }
      return true;
    },
    async jwt({ token, user }) {
      // First time jwt callback is run, user object is available
      if (user) {
        token.id = user.id;
        token.role = (user as any).role;
        token.accessToken = (user as any).accessToken;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        (session.user as any).id = token.id;
        (session.user as any).role = token.role;
        (session as any).accessToken = token.accessToken;
      }
      return session;
    },
  },
  pages: {
    signIn: "/auth/login",
    error: "/auth/login",
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
