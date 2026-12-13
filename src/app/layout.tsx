import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mastery Hub — Zero-Gap Personal Learning OS",
  description:
    "Plataforma modular de aprendizaje personal con progreso estricto al 100%, repaso espaciado Leitner SRS y evaluación con Google Gemini.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body className="min-h-screen bg-[#09090b] text-zinc-100 antialiased selection:bg-zinc-700 selection:text-white">
        {children}
      </body>
    </html>
  );
}
