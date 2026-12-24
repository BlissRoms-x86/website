import { Inter } from "next/font/google";
import localFont from "next/font/local";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-inter",
});

const paperMono = localFont({
  src: "./fonts/PaperMono-Medium.woff2",
  weight: "500",
  display: "swap",
  preload: false,
  variable: "--font-paper-mono",
});

export const fontVariables = `${inter.variable} ${paperMono.variable}`;
