import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Meeting Mode",
  description: "Designed, Not Default. Helping leaders and teams move from Drift to Direction.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground">
        <header className="w-full flex justify-between items-center py-6 px-8 max-w-7xl mx-auto absolute top-0 left-0 right-0 z-50 pointer-events-none">
          <a href="/" className="text-xl font-semibold tracking-tight text-brand-primary pointer-events-auto">MM.</a>
          <nav className="flex gap-6 text-sm font-medium text-brand-secondary pointer-events-auto">
            <div className="relative group flex items-center">
              <span className="text-brand-secondary/50 transition-colors cursor-not-allowed" title="Coming soon">Saved</span>
              <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-brand-primary text-white text-xs py-1 px-2 rounded pointer-events-none whitespace-nowrap z-50">
                Coming soon
              </div>
            </div>
            <a href="/admin" className="hover:text-brand-primary transition-colors">Admin</a>
          </nav>
        </header>
        <div className="flex-1">
          {children}
        </div>
      </body>
    </html>
  );
}
