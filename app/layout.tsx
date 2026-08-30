import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WSS - Web Space Ship",
  description: "We go beyond the web.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
