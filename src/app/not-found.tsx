import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/common/container";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-16 text-center sm:py-20">
      <p className="text-xs font-semibold uppercase tracking-[.2em] text-primary">404 · Page not found</p>
      <h1 className="mt-4 max-w-3xl font-heading text-[clamp(2.75rem,8vw,4.5rem)] font-semibold leading-tight">This page is unavailable.</h1>
      <p className="mt-4 max-w-md leading-7 text-muted-foreground">The page or product you are looking for could not be found.</p>
      <Link href="/" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
        <ArrowLeft size={17} aria-hidden="true" /> Return home
      </Link>
    </Container>
  );
}
