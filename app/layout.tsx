import type { Metadata } from "next";
import Providers from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "LUMEO SERVICES (U) LIMITED | Cleaning & Facilities Services",
  description: "Professional residential, commercial, industrial cleaning and facilities management services in Kampala, Uganda.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-US">
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
