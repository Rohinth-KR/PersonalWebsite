import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rohinth KR — AI & Full-Stack Engineer",
  description:
    "Portfolio of Rohinth KR — building production-grade AI systems with LangChain, RAG, Computer Vision, and FastAPI.",
  keywords: [
    "Rohinth KR",
    "AI Engineer",
    "Full Stack Developer",
    "LangChain",
    "RAG",
    "Computer Vision",
    "FastAPI",
    "React",
    "Portfolio",
  ],
  authors: [{ name: "Rohinth KR" }],
  openGraph: {
    title: "Rohinth KR — AI & Full-Stack Engineer",
    description: "Building production-grade AI systems that solve real problems.",
    type: "website",
    url: "https://rohinthkr.dev", // update when deployed
    images: [
      {
        url: "/og-image.png", // add your OG image to /public
        width: 1200,
        height: 630,
        alt: "Rohinth KR Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rohinth KR — AI & Full-Stack Engineer",
    description: "Building production-grade AI systems that solve real problems.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="noise antialiased">
        {children}
      </body>
    </html>
  );
}
