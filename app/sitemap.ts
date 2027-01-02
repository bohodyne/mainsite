import type { MetadataRoute } from "next";
import { legalPages } from "./site-facts";

export default function sitemap(): MetadataRoute.Sitemap {
  const legal = legalPages.filter(({ text }) => text).map(({ href }) => href);
  return ["/", "/infinyty", "/poetical", "/thesis", "/principia", "/join", ...legal].map((path) => ({
    url: new URL(path, "https://bd.enterprises").href,
  }));
}
