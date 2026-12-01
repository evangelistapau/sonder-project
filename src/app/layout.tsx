import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sonder · Seeking Stories",
  description:
    "A quiet corner of the internet to share what you never got to say, and offer comfort to strangers walking through similar moments.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#FAF7F2] text-[#1F1D1A] selection:bg-[#E7D8C3] selection:text-[#1F1D1A]">
        {children}
      </body>
    </html>
  );
}
