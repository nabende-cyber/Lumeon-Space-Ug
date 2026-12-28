import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import QuoteForm from "../components/quote-form";
import SiteFooter from "../components/site-footer";
import SiteHeader from "../components/site-header";

export const metadata: Metadata = {
  title: "Request a Quote | LUMEO SERVICES (U) LIMITED",
  description: "Request a cleaning or facilities service quote from LUMEO SERVICES in Kampala.",
};

type QuotePageProps = {
  searchParams: Promise<{ service?: string | string[] }>;
};

async function QuoteFormWithService({ searchParams }: QuotePageProps) {
  const { service } = await searchParams;
  const selectedService = typeof service === "string" ? service : "";
  return <QuoteForm initialService={selectedService} />;
}

export default function QuotePage({ searchParams }: QuotePageProps) {
  return (
    <main>
      <SiteHeader />
      <section className="quote-section">
        <div className="container-shell grid gap-12 lg:grid-cols-[.72fr_1.28fr]">
          <div className="text-white">
            <div className="section-kicker text-[#D4AF37]">Request a quote</div>
            <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">Tell us what you need.</h1>
            <p className="mt-5 max-w-md leading-7 text-white/72">Share a few details and we’ll prepare a service plan tailored to your property.</p>
            <div className="mt-10 space-y-5">
              <a className="contact-line" href="tel:+256750015053"><span>☎</span><div><small>Call or WhatsApp</small><strong>0750015053</strong></div></a>
              <div className="contact-line"><span>•</span><div><small>Service area</small><strong>Kampala, Uganda</strong></div></div>
              <Link className="inline-block text-white underline underline-offset-4" href="/services">Browse our services</Link>
            </div>
          </div>
          <Suspense fallback={<div className="quote-form" aria-busy="true">Loading quote form...</div>}>
            <QuoteFormWithService searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
