import type { Metadata } from "next";
import { Orbitron, Share_Tech_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const geistSans = Orbitron({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display:"swap",
  weight: "400"
});

const geistMono = Share_Tech_Mono({
  variable: "--font-share-tech-mono",
  subsets: ["latin"],
  display:"swap",
  weight: "400"
});

export const metadata: Metadata = {
  title: process.env.NEXT_PUBLIC_COMMUNITY_NAME,
  description: process.env.NEXT_PUBLIC_COMMUNITY_DESCRIPTION,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
