
import type { Metadata } from "next";
import { Lobster } from "next/font/google";
import "./globals.css";

const lobster = Lobster({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-taskd",
});

export const metadata: Metadata = {
  title: "TaskD",
  description: "Plateforme de délégation de tâches",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={lobster.variable}>{children}</body>
    </html>
  );
}
