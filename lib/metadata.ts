import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

type PageMetadataInput = {
  title?: string;
  description?: string;
  /** Path relative to the site root, e.g. "/about". */
  path?: string;
};

/**
 * Builds a fully-formed Next.js Metadata object for a page, with sensible
 * defaults pulled from the site config. Use this in every `generateMetadata`
 * or exported `metadata` so titles, canonicals, and social tags stay consistent.
 *
 * The Open Graph / Twitter image is supplied automatically by the file-based
 * `app/opengraph-image.tsx` convention, so it does not need to be set here.
 */
export function createMetadata({
  title,
  description = siteConfig.description,
  path = "/",
}: PageMetadataInput = {}): Metadata {
  const url = new URL(path, siteConfig.url).toString();
  const resolvedTitle = title
    ? `${title} | ${siteConfig.name}`
    : `${siteConfig.name} — ${siteConfig.tagline}`;

  return {
    title: resolvedTitle,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      url,
      siteName: siteConfig.name,
      title: resolvedTitle,
      description,
      locale: siteConfig.locale,
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      site: siteConfig.twitterHandle,
      creator: siteConfig.twitterHandle,
    },
  };
}
