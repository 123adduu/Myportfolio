import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "next-themes";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Advaith S Hegde | Full Stack Developer",
  description:
    "Portfolio of Advaith S Hegde - Full Stack Developer skilled in Next.js and modern web technologies.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.className} bg-[#0B0F19] text-gray-200 relative`}
      >
        <ThemeProvider attribute="class">

          {/* Global Background Gradient */}
          <div className="fixed inset-0 -z-50 bg-gradient-to-br from-[#0B0F19] via-[#111827] to-[#0B0F19]" />

          {/* Soft Blue Glow */}
          <div className="fixed top-32 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-blue-500/10 blur-[180px] -z-40" />

          <Navbar />

          <main className="min-h-screen max-w-6xl mx-auto px-6 md:px-10 pt-28 pb-20">
            {children}
          </main>

          <Footer />

        </ThemeProvider>
      </body>
    </html>
  );
}
