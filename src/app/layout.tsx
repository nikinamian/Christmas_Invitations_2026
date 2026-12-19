import type { Metadata } from "next";
import { Caveat, Fredoka, Mountains_of_Christmas } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

const mountains = Mountains_of_Christmas({
  variable: "--font-mountains",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Merry Christmas",
  description:
    "A tiny Christmas gathering with squishy trading, cookies, and a letter from Santa.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${caveat.variable} ${mountains.variable} h-full antialiased`}
    >
      <body className="min-h-full overflow-hidden">{children}</body>
    </html>
  );
}
