import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FlexiWork — Hire Pros & Earn on Your Terms",
    short_name: "FlexiWork",
    description:
      "Need an urgent electrician, plumber, cleaner, programmer, or video editor? Browse pros, name your price, and switch between Service Taker and Service Provider.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf8f3",
    theme_color: "#16424a",
    icons: [
      {
        src: "/logo-mark.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
