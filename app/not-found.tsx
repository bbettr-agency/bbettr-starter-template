import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="text-sm font-semibold text-brand-600">404</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-ink-900 sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-ink-600">
        Sorry, we couldn&apos;t find the page you&apos;re looking for. It may
        have moved or no longer exists.
      </p>
      <div className="mt-8">
        <Button href="/" size="lg">
          Back to home
        </Button>
      </div>
    </Container>
  );
}
