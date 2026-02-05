import type { Metadata } from "next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PromptCraft - Learn Prompt Engineering",
  description: "Master the art of prompt engineering through interaction and logic. Learn to think, structure, debug, and improve prompts.",
  keywords: ["prompt engineering", "AI", "learning", "prompts", "ChatGPT", "LLM"],
  authors: [{ name: "PromptCraft" }],
  openGraph: {
    title: "PromptCraft - Learn Prompt Engineering",
    description: "Master the art of prompt engineering through interaction and logic.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0a0f] text-[#e0e0e8]`}
        suppressHydrationWarning
      >
        <AuthProvider>
          {children}
          <SpeedInsights />
        </AuthProvider>
      </body>
    </html>
  );
}
