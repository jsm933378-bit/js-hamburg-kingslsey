import type { Metadata } from "next";
import { Bebas_Neue, IBM_Plex_Mono, Source_Serif_4 } from "next/font/google";

import { HazardStripe } from "@/components/hazard-stripe";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { diner } from "@/lib/diner";

import "./globals.css";

const display = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
});

const body = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-body",
});

const ticket = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-ticket",
});

export const metadata: Metadata = {
  title: {
    default: `${diner.name} · Family diner`,
    template: `%s · ${diner.name}`,
  },
  description:
    "A locomotive-themed family diner. Breakfast all day, smash burgers, and pie by the slice. Black coffee. Orange lights.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`dark ${display.variable} ${body.variable} ${ticket.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <HazardStripe />
        <SiteHeader />
        <main className="flex flex-1 flex-col">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
