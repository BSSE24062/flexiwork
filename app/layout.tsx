import type { Metadata, Viewport } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import { AppProviders } from "@/components/layout/AppProviders";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL, site } from "@/lib/site";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${site.name} — ${site.punchline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "FlexiWork",
    "urgent electrician Pakistan",
    "plumber near me",
    "home cleaning",
    "hire programmer",
    "video editor",
    "on-demand services Pakistan",
    "Raast payouts",
    "Lahore",
    "Karachi",
    "Islamabad",
  ],
  authors: [{ name: "FlexiWork" }],
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: `${site.name} — ${site.punchline}`,
    description: site.description,
    siteName: site.name,
    locale: "en_PK",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 1200,
        alt: "FlexiWork",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.punchline}`,
    description: site.description,
    images: ["/logo.png"],
  },
  icons: {
    icon: "/logo-mark.png",
    apple: "/logo-mark.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#faf8f3",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-PK"
      dir="ltr"
      className={`${plusJakarta.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <JsonLd />
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
