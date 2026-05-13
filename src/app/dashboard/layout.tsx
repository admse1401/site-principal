import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard - Aliança Tur",
  description: "Dashboard e área do colaborador",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
