import type { NextAuthOptions } from "next-auth";
import type { User } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import axios from "axios";

type UserWithBackend = User & { accessToken?: string; role?: string; id?: string };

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
        } catch (error: unknown) {
          const msg = axios.isAxiosError(error)
            ? (error.response?.data as { error?: string } | undefined)?.error
            : undefined;
          throw new Error(msg || "Login failed");
        }
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google") {
        try {
          const res = await axios.post(`${BACKEND_URL}/api/auth/oauth/google`, {
            googleId: account.providerAccountId,
            email: user.email,
            name: user.name,
            avatar: user.image,
          });
          if (res.data.accessToken) {
            const u = user as UserWithBackend;
            u.accessToken = res.data.accessToken;
            u.id = res.data.user.id;
            u.role = res.data.user.role;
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
      if (user) {
        const u = user as UserWithBackend;
        token.id = u.id;
        token.role = u.role;
        token.accessToken = u.accessToken;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        const sUser = session.user as UserWithBackend;
        sUser.id = token.id as string;
        sUser.role = token.role as string;
        session.accessToken = token.accessToken as string;
      }
      return session;
    },
    async redirect({ url, baseUrl, token }) {
      const role = (token as { role?: string } | null | undefined)?.role;
      if (role === "ADMIN") {
        return `${baseUrl}/admin`;
      }
      // Allow relative callback URLs
      if (url.startsWith("/")) return `${baseUrl}${url}`;
      if (new URL(url).origin === baseUrl) return url;
      return `${baseUrl}/dashboard`;
    },
  },
  pages: {
    signIn: "/auth/login",
    error: "/auth/login",
  },
};
