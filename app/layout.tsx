import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DigiMaDe Media | Creativity. Marketing. Digital Growth.",
  description: "A creative digital growth studio combining design, marketing and technology to help ambitious businesses stand out.",
  metadataBase: new URL("https://digimademedia.com"),
  openGraph: {
    title: "DigiMaDe Media",
    description: "Creativity. Marketing. Digital Growth.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}