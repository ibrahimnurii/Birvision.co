import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BirVision — Retail Intelligence, in Focus",
  description: "Turn every camera into a clearer view of your business. Real-time retail analytics, customer flow intelligence and smart security by BirVision.",
  metadataBase: new URL("https://birvision.co"),
  openGraph: { title: "BirVision — Retail Intelligence, in Focus", description: "See more. Understand better. Act smarter.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
