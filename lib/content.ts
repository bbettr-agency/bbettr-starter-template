/**
 * Shared, structured content used across pages and components. Keeping copy in
 * one place makes it easy to reuse in both the UI and structured data (schema).
 */

export type Service = {
  slug: string;
  title: string;
  description: string;
  features: string[];
};

export const services: Service[] = [
  {
    slug: "web-design",
    title: "Web Design",
    description:
      "Conversion-focused, mobile-first interfaces designed around your brand and your customers' goals.",
    features: [
      "Brand-aligned visual design",
      "Responsive, mobile-first layouts",
      "Accessible, WCAG-minded components",
      "Interactive prototypes",
    ],
  },
  {
    slug: "web-development",
    title: "Web Development",
    description:
      "Fast, reliable websites and web apps built with Next.js, TypeScript, and a performance-first mindset.",
    features: [
      "Next.js + TypeScript builds",
      "Core Web Vitals optimization",
      "Headless CMS integration",
      "Vercel deployment & CI",
    ],
  },
  {
    slug: "seo-performance",
    title: "SEO & Performance",
    description:
      "Technical SEO and speed optimization that help your pages rank, load instantly, and convert.",
    features: [
      "Technical SEO audits",
      "Structured data & metadata",
      "Image and asset optimization",
      "Analytics & reporting",
    ],
  },
  {
    slug: "brand-strategy",
    title: "Brand & Strategy",
    description:
      "Positioning, messaging, and design systems that make your brand instantly recognizable.",
    features: [
      "Positioning & messaging",
      "Visual identity systems",
      "Content strategy",
      "Design guidelines",
    ],
  },
];

export type Stat = { value: string; label: string };

export const stats: Stat[] = [
  { value: "120+", label: "Projects shipped" },
  { value: "98", label: "Avg. Lighthouse score" },
  { value: "2.1x", label: "Avg. conversion lift" },
  { value: "14", label: "Industries served" },
];

export type Step = { title: string; description: string };

export const process: Step[] = [
  {
    title: "Discover",
    description:
      "We learn your goals, audience, and metrics, then map the fastest path to results.",
  },
  {
    title: "Design",
    description:
      "We craft mobile-first, on-brand designs and validate them with real content.",
  },
  {
    title: "Build",
    description:
      "We develop production-ready, accessible code optimized for Core Web Vitals.",
  },
  {
    title: "Launch & Grow",
    description:
      "We deploy to Vercel, measure performance, and iterate to keep improving outcomes.",
  },
];

export type Value = { title: string; description: string };

export const values: Value[] = [
  {
    title: "Performance by default",
    description:
      "Every build targets top Core Web Vitals scores so your site feels instant on any device.",
  },
  {
    title: "Designed for people",
    description:
      "Accessible, intuitive experiences that respect your users and convert more of them.",
  },
  {
    title: "Built to scale",
    description:
      "Clean, typed, well-structured code that your team can confidently maintain and grow.",
  },
];
