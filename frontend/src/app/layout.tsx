import type { Metadata } from "next";
import { Cormorant_Garamond, Literata, DM_Mono } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const literata = Literata({
  variable: "--font-literata",
  subsets: ["latin"],
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "ProjectX - Editorial Resume Builder",
  description: "A local-first, single-user resume management application.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${cormorant.variable} ${literata.variable} ${dmMono.variable} antialiased`}
      >
        <header className="sticky top-0 z-50 w-full transition-all duration-300 bg-cream/90 backdrop-blur border-b border-border-light">
          <div className="container mx-auto px-6 h-16 flex items-center justify-between">
            <h1 className="font-serif text-2xl text-text-primary tracking-tight italic">
              ProjectX
            </h1>
            <nav className="hidden md:flex items-center space-x-8 font-mono text-xs uppercase tracking-wider text-text-secondary">
              <a href="/" className="hover:text-accent transition-hover">Dashboard</a>
              <a href="/profile/1" className="hover:text-accent transition-hover">Profile</a>
              <a href="/resume/1" className="hover:text-accent transition-hover">Resume</a>
            </nav>
            <button className="md:hidden p-2 text-text-primary">
              <span className="sr-only">Open menu</span>
              <div className="w-6 h-px bg-current mb-1.5" />
              <div className="w-6 h-px bg-current mb-1.5" />
              <div className="w-6 h-px bg-current" />
            </button>
          </div>
        </header>
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
