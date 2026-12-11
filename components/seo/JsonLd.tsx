import { SITE_URL, site } from "@/lib/site";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: site.name,
        url: SITE_URL,
        logo: `${SITE_URL}/logo.png`,
        email: site.email,
        description: site.description,
        slogan: site.tagline,
        sameAs: [],
      },
      {
        "@type": ["SoftwareApplication", "WebApplication"],
        "@id": `${SITE_URL}/#app`,
        name: site.name,
        url: SITE_URL,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web, iOS, Android",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "PKR",
          description: "Early access waitlist and interactive prototype",
        },
        publisher: { "@id": `${SITE_URL}/#organization` },
        description: site.description,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
