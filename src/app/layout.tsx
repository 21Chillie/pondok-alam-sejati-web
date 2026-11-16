import type { Metadata } from "next";

import { DM_Sans, Playfair_Display } from "next/font/google";

import "./globals.css";
import { Toaster } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });

const playfairDisplay = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pondok Alam Sejati",
  description: "Hunian strategis, nyaman, dan murah",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        "font-sans",
        dmSans.variable,
        playfairDisplay.variable
      )}>
      <body className="flex min-h-full flex-col bg-background">
        <Toaster />
        {children}
      </body>
    </html>
  );
}
