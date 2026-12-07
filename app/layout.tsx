import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "SAGE CAMPUS | Your Personal AI University",
  description: "A school-aware academic workspace for learning, coursework, research and progress.",
  applicationName: "SAGE CAMPUS",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon-192.png", apple: "/icon-192.png" },
  appleWebApp: { capable: true, statusBarStyle: "default", title: "SAGE CAMPUS" },
};

export const viewport: Viewport = {
  themeColor: "#101b2b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
