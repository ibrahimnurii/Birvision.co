import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BirVision — Biznesinizə daha aydın baxış",
  description: "BirVision kamera görüntülərini biznes üçün faydalı analitikaya çevirir. Müştəri axını, davranış analitikası, risk aşkarlanması və filial hesabatları.",
  metadataBase: new URL("https://birvision.co"),
  openGraph: {
    title: "BirVision — Biznesinizə daha aydın baxış",
    description: "Görüntüdən anlayışa. BirVision ağıllı görüntü analitikası.",
    type: "website",
    locale: "az_AZ"
  },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="az"><body>{children}</body></html>;
}
