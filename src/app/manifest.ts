import type { MetadataRoute } from 'next';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Required since the site is exported as static files
export const dynamic = "force-static";

// Lets users add DVS to their home screen. On iPhone this also keeps their saved details:
// Safari clears them after 7 days without a visit, but not for pages on the home screen.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DVS",
    short_name: "DVS",
    description: "Digitalt system för skapande av verifikationer",
    start_url: `${basePath}/`,
    scope: `${basePath}/`,
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#110969",
    icons: [
      { src: `${basePath}/images/icon-192.png`, sizes: "192x192", type: "image/png" },
      { src: `${basePath}/images/icon-512.png`, sizes: "512x512", type: "image/png" },
    ],
  };
}
