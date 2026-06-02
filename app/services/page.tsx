import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbSchema, servicesSchema } from "@/lib/schema";
import { services } from "@/lib/content";
import { Hero } from "@/components/Hero";
import { CTA } from "@/components/CTA";
import { Section, SectionHeading } from "@/components/ui/Section";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = createMetadata({
  title: "Services",
  path: "/services",
  description:
    "Web design, web development, SEO & performance, and brand strategy services from Bbettr Agency — built for speed, accessibility, and growth.",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <JsonLd
        data={servicesSchema(
          services.map((s) => ({ name: s.title, description: s.description })),
        )}
      />

      <Hero
        eyebrow="Services"
        title="Strategy, design, and engineering under one roof."
        description="Whether you're launching something new or rebuilding what you have, we deliver production-ready work tuned for performance and results."
        primaryCta={{ label: "Request a quote", href: "/contact" }}
      />

      <Section>
        <SectionHeading
          eyebrow="Capabilities"
          title="Services built around your goals"
          description="Pick what you need today — we'll grow with you tomorrow."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.slug}
              id={service.slug}
              className="flex flex-col rounded-card border border-ink-100 bg-white p-8"
            >
              <h3 className="text-2xl font-semibold text-ink-900">
                {service.title}
              </h3>
              <p className="mt-3 leading-relaxed text-ink-600">
                {service.description}
              </p>
              <ul className="mt-6 space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <svg
                      className="mt-0.5 h-5 w-5 flex-none text-brand-600"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.3 3.29 6.8-6.79a1 1 0 0 1 1.4 0Z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-sm text-ink-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <CTA
        title="Not sure where to start?"
        description="Book a free discovery call and we'll help you map the highest-impact next step for your website."
        primaryCta={{ label: "Book a discovery call", href: "/contact" }}
        secondaryCta={{ label: "About the team", href: "/about" }}
      />
    </>
  );
}
