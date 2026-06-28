import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ankit Singh — Full-Stack Engineer",
  description: "Full-Stack Engineer · AI Integration · BFSI & Fintech. I build production-grade web products from zero to deployed.",
  openGraph: {
    title: "Ankit Singh — Full-Stack Engineer",
    description: "3+ years shipping real software at Nagarro. AI SaaS, fintech, microservices.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
