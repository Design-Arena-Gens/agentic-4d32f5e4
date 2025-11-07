import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Manufacturing Automation Solutions | Transform Your Production",
  description: "Expert automation solutions for small and medium manufacturing industries. Increase efficiency, reduce costs, and scale your operations with cutting-edge technology.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
