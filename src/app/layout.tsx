import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SyndicPro Maroc - Gestion de copropriété en toute transparence",
  description: "La solution pour les syndics de copropriété au Maroc. Suivi des paiements, communication WhatsApp, transparence des dépenses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
