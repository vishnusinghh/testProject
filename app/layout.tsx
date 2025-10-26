import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Product Catalog Admin",
  description: "Manage your product catalog with role-based access control",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">{children}</body>
    </html>
  );
}
