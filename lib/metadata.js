import { shareImage } from "../data/site.js";

// Public canonical origin. Override with NEXT_PUBLIC_SITE_URL if the live domain changes.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://crystalstairsltd.com").replace(/\/+$/, "");
export const siteTitle = "Crystal Stairs Ltd — Architecture & Project Management, Abuja";
export function deploymentRobots(environment = process.env.VERCEL_ENV) {
  const indexable = environment !== "preview";
  return { index: indexable, follow: indexable };
}

export function pageMetadata(title, description, path) {
  const url = new URL(path, siteUrl).href;
  const images = [{ url: new URL(shareImage.src, siteUrl).href, width: shareImage.width, height: shareImage.height, alt: shareImage.alt }];
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", siteName: "Crystal Stairs Ltd", locale: "en_NG", images },
    twitter: { card: "summary_large_image", title, description, images: images.map((image) => image.url) }
  };
}
