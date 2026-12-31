import type { Metadata } from "next";
import { IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import type { CSSProperties } from "react";
import cursorPlaneYellowImage from "@/public/assets/cursor-plane-yellow.svg";
import SoundProvider from "@/src/components/SoundProvider";
import SmoothScroll from "@/src/components/SmoothScroll";
import "./globals.css";

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-ui",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "MM. Portfolio",
  description: "Marcella Moussa's portfolio of websites, applications, and interactive development work.",
};

const cursorStyles = {
  "--cursor-plane": `url("${cursorPlaneYellowImage.src}") 5 4`,
} as CSSProperties;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${ibmPlexMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
      style={cursorStyles}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScroll />
        <SoundProvider>{children}</SoundProvider>
      </body>
    </html>
  );
}
