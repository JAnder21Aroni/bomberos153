import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Compañía de Bomberos | Prototipo Premium",
  description: "Prototipo institucional premium para una compañía de bomberos.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
