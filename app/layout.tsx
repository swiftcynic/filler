import type { Metadata } from "next";
import "./globals.css";

import localFont from 'next/font/local';

const bolaroFont = localFont({
  src: '../public/fonts/Bolaro-Regular.ttf', // Path to your local font file
  variable: '--font-bolaro', // This defines the CSS variable
});

export const metadata: Metadata = {
  title: "Filler game",
  description: "A simple multiplayer color game.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${bolaroFont.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
