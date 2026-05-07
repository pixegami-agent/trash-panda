import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trash Panda Metal | Raccoon Grooming Service",
  description: "Metal-themed raccoon grooming service. We turn trash pandas into rock gods. 🦝🤘",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
