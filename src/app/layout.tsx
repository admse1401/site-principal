import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aliança Tur - Plataforma Corporativa",
  description: "Plataforma colaborativa para transporte corporativo",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
