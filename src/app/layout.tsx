import type { Metadata } from "next";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Now You're Technical",
  description: "Technical used to mean you could write code. Now it means you can identify problems and communicate clearly with AI.",
  keywords: ["AI education", "AI workshop", "non-technical", "AI skills", "newsletter"],
  openGraph: {
    title: "Now You're Technical",
    description: "Technical used to mean you could write code. Now it means you can identify problems and communicate clearly with AI.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Now You're Technical",
    description: "Technical used to mean you could write code. Now it means you can identify problems and communicate clearly with AI.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-neutral-950 text-neutral-50 antialiased">
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
