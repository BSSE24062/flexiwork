import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FlexiWork",
    short_name: "FlexiWork",
    description:
      "Syncing skills with shifts in real time. Match verified workers to 4–8 hour shifts in under 30 minutes.",
    start_url: "/",
    display: "standalone",
    background_color: "#f4f1ea",
    theme_color: "#0e4a48",
    icons: [
      {
        src: "/logo.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
