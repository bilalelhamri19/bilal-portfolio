import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Bilal Elhamri — Développeur Full-Stack",
    short_name: "Bilal Elhamri",
    description:
      "Portfolio de Bilal Elhamri, Développeur Full-Stack spécialisé en développement web moderne.",
    start_url: "/",
    display: "standalone",
    background_color: "#09090B",
    theme_color: "#10B981",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
