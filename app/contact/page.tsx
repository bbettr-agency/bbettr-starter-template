import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = createMetadata({
  title: "Contact",
  path: "/contact",
  description:
    "Get in touch with Bbettr Agency. Tell us about your project and we'll respond within one business day.",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand-600">
              Contact
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-ink-900 sm:text-5xl">
              Let&apos;s build something better.
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-ink-600">
              Tell us about your project and goals. We typically reply within one
              business day.
            </p>

            <dl className="mt-10 space-y-6">
              <div>
                <dt className="text-sm font-semibold text-ink-900">Email</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-brand-600 hover:text-brand-700"
                  >
                    {siteConfig.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-ink-900">Phone</dt>
                <dd className="mt-1">
                  <a
                    href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
                    className="text-brand-600 hover:text-brand-700"
                  >
                    {siteConfig.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-ink-900">Office</dt>
                <dd className="mt-1">
                  <address className="not-italic leading-relaxed text-ink-600">
                    {siteConfig.address.street}
                    <br />
                    {siteConfig.address.city}, {siteConfig.address.region}{" "}
                    {siteConfig.address.postalCode}
                  </address>
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-card border border-ink-100 bg-white p-6 shadow-sm sm:p-8">
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}
