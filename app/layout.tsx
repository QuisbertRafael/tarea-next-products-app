import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tarea Sis Info",
  description: "Objetivo: Desarrollar una aplicación web básica utilizando Next.js (App Router) que consuma datos desde una API externa, implemente componentes reutilizables y aplique estilos mediante CSS externo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const navItems = [
    { label: "Inicio", href:"/"},
    { label: "Productos", href:"/productos"},
    { label: "Contacto", href:"/contacto"}

  ]
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <Navbar items={navItems}/>
        {children}
        </body>
    </html>
  );
}
