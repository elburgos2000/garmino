import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/estudio"],
        disallow: ["/api/", "/*?draft="],
      },
    ],
    sitemap: "https://garmino.co/sitemap.xml",
  };
}
