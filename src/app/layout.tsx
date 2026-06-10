import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["300", "400", "500"],
});

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Orion — Strategic Intelligence, Applied",
  description:
    "A high-performance junior enterprise connecting university talent with real business delivery. Strategy, intelligence, and systems.",
  openGraph: {
    title: "Orion — Strategic Intelligence, Applied",
    description:
      "Where university rigor meets commercial certainty. Strategy, intelligence, systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${displayFont.variable} h-full`}
    >
      <body className="min-h-full bg-[var(--void)] text-[var(--text-primary)] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
