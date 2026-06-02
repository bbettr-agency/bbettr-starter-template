import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

type CTAProps = {
  title?: string;
  description?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

export function CTA({
  title = "Ready to build something better?",
  description = "Tell us about your project and we'll show you how a faster, smarter website can move your business forward.",
  primaryCta = { label: "Start a project", href: "/contact" },
  secondaryCta = { label: "View services", href: "/services" },
}: CTAProps) {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-brand-600 px-6 py-14 text-center sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background:
                "radial-gradient(40rem 20rem at 50% -20%, rgba(255,255,255,0.25), transparent 60%)",
            }}
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-brand-50">
              {description}
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              {primaryCta && (
                <Button
                  href={primaryCta.href}
                  size="lg"
                  variant="secondary"
                  className="bg-white text-brand-700 hover:bg-brand-50"
                >
                  {primaryCta.label}
                </Button>
              )}
              {secondaryCta && (
                <Button
                  href={secondaryCta.href}
                  size="lg"
                  variant="ghost"
                  className="bg-white/10 text-white hover:bg-white/20"
                >
                  {secondaryCta.label}
                </Button>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
