import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { property } from "@/data/property";

const display = Poppins({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const body = Poppins({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(property.siteUrl),
  title: {
    default: `${property.name} | Accommodation in Parklands, Cape Town`,
    template: `%s | ${property.name}`,
  },
  description:
    "Timcy Lodge offers warm, boutique accommodation in Parklands, Cape Town — private rooms and whole-house stays for short breaks, family holidays and small events.",
  openGraph: {
    title: `${property.name} | Accommodation in Parklands, Cape Town`,
    description: property.positioning,
    url: property.siteUrl,
    siteName: property.name,
    locale: "en_ZA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${property.name} | Accommodation in Parklands, Cape Town`,
    description: property.positioning,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
