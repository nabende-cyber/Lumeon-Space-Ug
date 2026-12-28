import type { Metadata } from "next";
import { Suspense } from "react";
import SiteFooter from "@/app/components/site-footer";
import SiteHeader from "@/app/components/site-header";
import { services } from "@/app/service-data";
import ServiceDetails, { type ServiceDetailsProps } from "./service-details";

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ServiceDetailsProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return { title: "Service not found | LUMEO SERVICES (U) LIMITED" };
  }

  return {
    title: `${service.name} | LUMEO SERVICES (U) LIMITED`,
    description: service.description,
  };
}

function ServiceDetailsFallback() {
  return (
    <>
      <section className="service-detail-hero" aria-busy="true">
        <div className="container-shell service-detail-grid">
          <div className="service-detail-copy">
            <span className="service-back-link">← All services</span>
            <div className="section-kicker">LUMEO SERVICES (U) LIMITED</div>
            <h1>Loading service details...</h1>
            <p>Loading service information...</p>
          </div>
          <div className="service-detail-image" aria-hidden="true" />
        </div>
      </section>
      <section className="section-space" aria-busy="true">
        <div className="container-shell service-detail-body">
          <div>
            <div className="section-kicker">The Lumeo approach</div>
            <h2 className="section-title">Service shaped around your space.</h2>
            <p className="body-copy">Loading service information...</p>
          </div>
          <div className="service-benefits">
            <h2>How we can help</h2>
            <p className="body-copy">Loading service benefits...</p>
          </div>
        </div>
      </section>
      <section className="service-detail-cta" aria-busy="true">
        <div className="container-shell service-cta-inner">
          <div>
            <div className="section-kicker">Kampala, Uganda</div>
            <h2>Let&apos;s talk about your service needs.</h2>
          </div>
          <div className="service-cta-actions">
            <span className="button-cta">Request a Quote</span>
          </div>
        </div>
      </section>
    </>
  );
}

export default function ServicePage({ params }: ServiceDetailsProps) {
  return (
    <main className="service-page">
      <SiteHeader />
      <Suspense fallback={<ServiceDetailsFallback />}>
        <ServiceDetails params={params} />
      </Suspense>
      <SiteFooter />
    </main>
  );
}
