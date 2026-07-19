import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://keep-it-inmind.github.io"),
  title: "Keep It InMind — The Implicit-Association Blind Spot in Agent Memory",
  description:
    "InMind is a 125-task benchmark for whether long-term-memory agents surface personal facts when relevance depends on world knowledge.",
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
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
