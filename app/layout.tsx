import type { Metadata } from "next";
import "./globals.css";
import { Noto_Sans_Ethiopic } from "next/font/google";

export const metadata: Metadata = {
  title: "Truth or Dare Game",
  description: "A fun party game built with Next.js and TypeScript",
};

const notoSansEthiopic = Noto_Sans_Ethiopic({
  subsets: ["ethiopic"],
  weight: ["400", "700"],
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={notoSansEthiopic.className}>
      <body>{children}</body>
    </html>
  );
}
