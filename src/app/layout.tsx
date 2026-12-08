import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { personalConfig } from "@/config/config";
import MotionProvider from "@/components/animations/MotionProvider";
import ScrollProgress from "@/components/animations/ScrollProgress";
import AmbientBackground from "@/components/animations/AmbientBackground";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: `${personalConfig.name} | Portfolio`,
  description: `${personalConfig.tagline}. ${personalConfig.bio.slice(0, 140)}...`,
  keywords: [
    "portfolio",
    "software engineer",
    "full-stack",
    personalConfig.name,
    "Python",
    "FastAPI",
    "React",
    "Next.js",
    "Vue.js",
    "TypeScript",
    "AWS",
  ],
  authors: [{ name: personalConfig.name }],
  openGraph: {
    title: `${personalConfig.name} | Portfolio`,
    description: personalConfig.tagline,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="night"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
        <ThemeProvider>
          <MotionProvider>
            <ScrollProgress />
            <AmbientBackground />
            {children}
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
