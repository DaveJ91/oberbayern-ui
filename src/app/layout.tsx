import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OberbayernUI — Bavarian Alpine Design Language & React Component Library",
  description:
    "Heinrich Berann Alpine Panorama & Bad Tölz Lüftlmalerei design system for React and Tailwind CSS — cotton-rag parchment cards, painted cartouche inputs, brass cowbell timers, and 7 seamless watercolor countryside scenes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@500;600;700&family=Fraunces:ital,opsz,wght@0,9..144,600;0,9..144,700;1,9..144,500&family=Roboto+Mono:wght@500;600;700&family=Roboto:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased selection:bg-[#2B74A8]/20 selection:text-[#153B5E]">
        {children}
      </body>
    </html>
  );
}
