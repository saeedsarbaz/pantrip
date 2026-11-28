import type { MetadataRoute } from "next";

// Web app manifest so the prototype can be added to the home screen and opened full screen.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Pantrip",
    short_name: "Pantrip",
    description: "Decide what to cook with what you already have at home.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#f5f7f3",
    theme_color: "#f5f7f3",
    icons: [
      { src: "/icons/192", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/512", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/512", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
