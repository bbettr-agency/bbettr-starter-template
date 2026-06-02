import Link from "next/link";
import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { services, stats, process, values } from "@/lib/content";
import { Hero } from "@/components/Hero";
import { CTA } from "@/components/CTA";
import { Section, SectionHeading } from "@/components/ui/Section";

export const metadata: Metadata = createMetadata({
  path: "/",
  description:
    "Bbettr Agency builds fast, accessible, SEO-optimized websites with Next.js and TypeScript that help ambitious brands grow.",
});

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow="Web design & development agency"
        title="Websites that work harder for your business."
        description="We design and build fast, accessible, search-optimized websites with Next.js and TypeScript — engineered to convert visitors into customers."
        primaryCta={{ label: "Start a project", href: "/contact" }}
        secondaryCta={{ label: "Explore services", href: "/services" }}
      />

      {/* Stats */}
      <Section className="!py-14">
        <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="text-4xl font-bold tracking-tight text-brand-600 sm:text-5xl">
                {stat.value}
              </dd>
              <p className="mt-2 text-sm text-ink-600">{stat.label}</p>
            </div>
          ))}
        </dl>
      </Section>

      {/* Services preview */}
      <Section className="bg-ink-50">
        <SectionHeading
          eyebrow="What we do"
          title="Everything you need to launch and grow online"
          description="From strategy to launch, we deliver production-ready digital experiences built for performance."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Link
              key={service.slug}
              href="/services"
              className="group flex flex-col rounded-card border border-ink-100 bg-white p-6 transition-shadow hover:shadow-lg"
            >
              <h3 className="text-lg font-semibold text-ink-900 group-hover:text-brand-700">
                {service.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">
                {service.description}
              </p>
              <span className="mt-4 text-sm font-medium text-brand-600">
                Learn more →
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* Process */}
      <Section>
        <SectionHeading
          eyebrow="How we work"
          title="A clear, collaborative process"
          description="No surprises — just a proven path from idea to launch and beyond."
        />
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step, index) => (
            <li key={step.title} className="relative">
              <span className="text-sm font-semibold text-brand-600">
                Step {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-ink-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Values */}
      <Section className="bg-ink-950 text-white">
        <div className="grid gap-12 lg:grid-cols-3">
          {values.map((value) => (
            <div key={value.title}>
              <h3 className="text-xl font-semibold">{value.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-300">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <CTA />
    </>
  );
}
