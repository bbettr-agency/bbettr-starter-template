/**
 * Central site configuration.
 *
 * This is the single source of truth for site-wide metadata, navigation,
 * and business details. Update these values once when starting a new client
 * project and they propagate across metadata, sitemap, robots, schema markup,
 * navigation, and the footer.
 */

function resolveSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL;
  if (fromEnv) return fromEnv.replace(/\/$/, "");

  // Vercel provides this automatically for preview/production deployments.
  const vercelUrl = process.env.NEXT_PUBLIC_VERCEL_URL ?? process.env.VERCEL_URL;
  if (vercelUrl) return `https://${vercelUrl}`;

  return "http://localhost:3000";
}

export const siteConfig = {
  name: "Bbettr Agency",
  shortName: "Bbettr",
  url: resolveSiteUrl(),
  description:
    "Bbettr Agency designs and builds fast, accessible, search-optimized websites and digital products that help ambitious brands grow.",
  tagline: "Websites that work harder for your business.",
  locale: "en_US",
  email: "hello@bbettr.agency",
  phone: "+1 (555) 010-2030",
  address: {
    street: "100 Market Street, Suite 400",
    city: "San Francisco",
    region: "CA",
    postalCode: "94103",
    country: "US",
  },
  social: {
    twitter: "https://twitter.com/bbettragency",
    linkedin: "https://www.linkedin.com/company/bbettragency",
    github: "https://github.com/bbettragency",
  },
  twitterHandle: "@bbettragency",
} as const;

export type NavItem = {
  label: string;
  href: string;
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];
