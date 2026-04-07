import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Намаз и Сунна",
    short_name: "Намаз",
    description: "PWA-сайт с временем намаза, тасбихом и исламскими материалами.",
    start_url: "/",
    display: "standalone",
    background_color: "#07130f",
    theme_color: "#07130f",
    lang: "ru",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
