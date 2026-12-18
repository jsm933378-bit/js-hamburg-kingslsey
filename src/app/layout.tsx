import type { Metadata } from "next";
import { Bebas_Neue, IBM_Plex_Mono, Source_Serif_4 } from "next/font/google";

import { HazardStripe } from "@/components/hazard-stripe";
import { LocomotiveBackdrop } from "@/components/locomotive-backdrop";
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
  metadataBase: new URL("https://www.jshamburg-kingsley.com"),
  title: {
    default: `${diner.name} Kingsley`,
    template: `%s · ${diner.name} Kingsley`,
  },
  description:
    "Family-owned diner on Main Street in Kingsley, Michigan. Breakfast anytime, burgers, homemade pancakes, and coffee. Wednesday through Sunday at 413 W Main St.",
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${display.variable} ${body.variable} ${ticket.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <LocomotiveBackdrop />
        <HazardStripe />
        <SiteHeader />
        <main className="flex flex-1 flex-col">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
