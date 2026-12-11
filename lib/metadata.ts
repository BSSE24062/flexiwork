import type { Metadata } from "next";
import { SITE_URL, site } from "./site";

export function createMetadata({
  title,
  description,
  path = "/",
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const url = `${SITE_URL}${path}`;
  const fullTitle = title.includes("FlexiWork") ? title : `${title} | FlexiWork`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: fullTitle,
      description,
      siteName: site.name,
      locale: "en_PK",
      images: [
        {
          url: `${SITE_URL}/logo.png`,
          width: 1200,
          height: 1200,
          alt: "FlexiWork — Syncing Skills with Shifts in Real Time",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${SITE_URL}/logo.png`],
    },
  };
}
