import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cuerpo de Bomberos | Protección y Servicio",
  description: "Sitio institucional de bomberos dedicado a la prevención y atención de emergencias.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
