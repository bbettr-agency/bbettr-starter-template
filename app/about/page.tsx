import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { values, stats, process } from "@/lib/content";
import { Hero } from "@/components/Hero";
import { CTA } from "@/components/CTA";
import { Section, SectionHeading } from "@/components/ui/Section";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = createMetadata({
  title: "About",
  path: "/about",
  description:
    "Meet Bbettr Agency — a team of designers and engineers building fast, accessible, results-driven websites for ambitious brands.",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <Hero
        eyebrow="About us"
        title="A small team obsessed with better outcomes."
        description="Bbettr Agency pairs sharp design with rock-solid engineering. We build websites that load fast, rank well, and turn visitors into customers."
        primaryCta={{ label: "Work with us", href: "/contact" }}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our story"
              title="We started Bbettr to raise the bar"
              description="After years of watching businesses ship slow, bloated websites, we set out to do it better — hence the name. Every project we take on is measured against one question: does this make the business better?"
            />
            <p className="mt-6 leading-relaxed text-ink-600">
              We work as an extension of your team, bringing strategy, design,
              and engineering under one roof. The result is a website that is
              not just beautiful, but fast, accessible, and built to grow with
              you.
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-card border border-ink-100 bg-ink-50 p-6"
              >
                <dt className="text-sm text-ink-600">{stat.label}</dt>
                <dd className="mt-1 text-3xl font-bold text-brand-600">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section className="bg-ink-50">
        <SectionHeading
          eyebrow="What we value"
          title="Principles that guide every project"
        />
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {values.map((value) => (
            <div
              key={value.title}
              className="rounded-card border border-ink-100 bg-white p-8"
            >
              <h3 className="text-xl font-semibold text-ink-900">
                {value.title}
              </h3>
              <p className="mt-3 leading-relaxed text-ink-600">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="How we work"
          title="From first call to launch and beyond"
        />
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step, index) => (
            <li key={step.title}>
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

      <CTA />
    </>
  );
}
