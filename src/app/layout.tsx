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
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
