import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import AuthProvider from "@/lib/auth-provider";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "SkillUp LMS Platform",
  description: "Your modern learning management system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} font-sans antialiased`} style={{ minHeight: "100vh" }}>
        <AuthProvider>
          {children}
          <Toaster position="top-center" toastOptions={{ className: 'glass-card border-none text-white' }} />
        </AuthProvider>
      </body>
    </html>
  );
}
