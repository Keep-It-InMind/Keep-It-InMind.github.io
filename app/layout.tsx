import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://keep-it-inmind.github.io"),
  title: "Keep It InMind — The Implicit-Association Blind Spot in Agent Memory",
  description:
    "InMind is a 125-task benchmark for whether long-term-memory agents surface personal facts when relevance depends on world knowledge.",
  alternates: {
    canonical: "https://keep-it-inmind.github.io/",
  },
  openGraph: {
    type: "website",
    url: "https://keep-it-inmind.github.io",
    siteName: "Keep It InMind",
    title: "Keep It InMind",
    description: "A benchmark for the implicit-association blind spot in long-term agent memory.",
    images: [{ url: "/og.png", width: 1730, height: 909, alt: "Keep It InMind paper website" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Keep It InMind",
    description: "A benchmark for the implicit-association blind spot in long-term agent memory.",
    images: ["/og.png"],
  },
  other: {
    citation_title: "Keep It InMind: Benchmarking the Implicit-Association Blind Spot in Agent Memory",
    citation_author: ["Ruizhe Li", "Mingxuan Du", "Benfeng Xu", "Zhendong Mao"],
    citation_publication_date: "2026/07/27",
    citation_arxiv_id: "2607.24368",
    citation_doi: "10.48550/arXiv.2607.24368",
    citation_pdf_url: "https://arxiv.org/pdf/2607.24368",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
