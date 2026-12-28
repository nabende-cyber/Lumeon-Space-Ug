import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/app/service-data";

export type ServiceDetailsProps = {
  params: Promise<{ slug: string }>;
};

export default async function ServiceDetails({ params }: ServiceDetailsProps) {
  const { slug } = await params;

  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const whatsappMessage = encodeURIComponent(
    `Hello LUMEO SERVICES (U) LIMITED, I would like a quote for ${service.name}.`,
  );

  return (
    <>
      <section className="service-detail-hero">
        <div className="container-shell service-detail-grid">
          <div className="service-detail-copy">
            <Link className="service-back-link" href="/services">← All services</Link>
            <div className="section-kicker">LUMEO SERVICES (U) LIMITED</div>
            <h1>{service.name}</h1>
            <p>{service.description}</p>
            <Link className="button-cta" href={`/quote?service=${service.slug}`}>Get a Free Quote</Link>
          </div>
          <Image
            className="service-detail-image"
            src={service.image}
            alt={`${service.name} by LUMEO SERVICES (U) LIMITED`}
            width={1400}
            height={900}
            sizes="(max-width: 767px) 100vw, 50vw"
            unoptimized
            priority
          />
        </div>
      </section>
      <section className="section-space">
        <div className="container-shell service-detail-body">
          <div>
            <div className="section-kicker">The Lumeo approach</div>
            <h2 className="section-title">Service shaped around your space.</h2>
            <p className="body-copy">{service.description} Contact our Kampala team to discuss the right scope and schedule for your property.</p>
          </div>
          <div className="service-benefits">
            <h2>How we can help</h2>
            <ul>
              {service.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
            </ul>
          </div>
        </div>
      </section>
      <section className="service-detail-cta">
        <div className="container-shell service-cta-inner">
          <div>
            <div className="section-kicker">Kampala, Uganda</div>
            <h2>Let&apos;s talk about your {service.name.toLowerCase()} needs.</h2>
          </div>
          <div className="service-cta-actions">
            <Link className="button-cta" href={`/quote?service=${service.slug}`}>Request a Quote</Link>
            <a className="button-outline" href={`https://wa.me/256750015053?text=${whatsappMessage}`} target="_blank" rel="noreferrer">WhatsApp Us</a>
          </div>
        </div>
      </section>
      <a className="whatsapp-float" href={`https://wa.me/256750015053?text=${whatsappMessage}`} target="_blank" rel="noreferrer" aria-label={`Chat with Lumeo about ${service.name}`}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.4-4.7A8.5 8.5 0 1 1 20.5 11.6Z" stroke="currentColor" strokeWidth="1.8" /><path d="M8.3 7.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.8 1.9c.1.3.1.5-.1.7l-.6.7c-.2.2-.1.4.1.7.6.9 1.3 1.6 2.2 2.1.3.2.5.2.7 0l.8-1c.2-.2.4-.3.7-.1l1.8.9c.3.1.4.3.4.5 0 .5-.2 1.2-.7 1.6-.5.5-1.3.7-2 .5-1.1-.2-2.4-.8-3.8-2.1-1.2-1.1-2.1-2.4-2.5-3.5-.4-1-.1-2.3.5-3z" fill="currentColor" /></svg>
      </a>
    </>
  );
}
