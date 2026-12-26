import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./footer.css";

const title = "A bouquet for you · Sozoq";
const images = ["/og/flower-card.jpg"];

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: "Sozoq · Flower cards",
  description:
    "Arrange a digital bouquet, write a note and send a flower card with Sozoq.",
  referrer: "no-referrer",
  robots: { index: false },
  openGraph: {
    type: "website",
    siteName: "Sozoq",
    title,
    description: "A bouquet, one flower at a time. Break the seal to open your card.",
    images,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: "Break the seal to open your flower card.",
    images,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/assets/cards-B0Kvg_RD.css" />
        <link rel="stylesheet" href="/assets/collections.css" />
      </head>
      <body>
        <div className="site-shell">
          {children}
          <footer className="site-footer">
            <span>©2027 All rights reserved.</span>{" "}
            <span>
              Designed and developed by{" "}
              <a href="https://www.sozoq.in" target="_blank" rel="noopener noreferrer">
                SOZOQ
              </a>.
            </span>
          </footer>
        </div>
      </body>
    </html>
  );
}
