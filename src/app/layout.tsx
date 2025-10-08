import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ad Campaign Dashboard",
  description:
    "Ad Campaign Dashboard web app that fetches and displays campaign data from a public API.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
