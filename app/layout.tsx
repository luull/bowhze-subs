import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bowhze Subs - Premium Apps",
  description:
    "Pesan langganan Netflix, YouTube Premium, dan aplikasi premium lain via WhatsApp.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" data-scribe-recorder-ready="true">
      <body>{children}</body>
    </html>
  );
}
