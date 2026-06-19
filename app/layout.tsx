import type { Metadata, Viewport } from "next";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: "WaxKing Detailing | Professional Car Detailing",
  description:
    "Professional automotive detailing services delivering showroom-quality results. Book exterior, interior, ceramic coating, and premium detailing packages.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full overflow-x-hidden">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
