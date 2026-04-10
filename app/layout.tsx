import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "S.C.I. SANOGO | Gestion & Location Immobilière à Abidjan",
  description:
    "Depuis 1980, S.C.I. SANOGO gère et valorise votre patrimoine immobilier à Abidjan, Côte d'Ivoire. Location d'appartements, gestion immobilière, rénovation.",
  keywords:
    "appartement Abidjan, location immobilier Côte d'Ivoire, gestion immobilière, SCI Sanogo, rénovation Abidjan",
  openGraph: {
    title: "S.C.I. SANOGO | Gestion & Location Immobilière à Abidjan",
    description:
      "Depuis 1980, nous gérons et valorisons votre patrimoine immobilier à Abidjan.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Outfit:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ margin: 0, padding: 0, width: "100%", overflowX: "hidden" }}>
        {children}
      </body>
    </html>
  );
}