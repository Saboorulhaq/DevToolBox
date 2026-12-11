import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevToolbox — free online developer utilities",
  description:
    "Fast browser-based tools: HTML color codes, text diff, HEX to RGB converter, image editor and RGB/HEX color explorer. Everything runs locally in your browser.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
