import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteFooter from "../components/site-footer";
import SiteHeader from "../components/site-header";

export const metadata: Metadata = {
  title: "About Us | LUMEO SERVICES (U) LIMITED",
  description: "Learn about LUMEO SERVICES (U) LIMITED and our cleaning, maintenance and facilities services in Kampala.",
};

export default function AboutPage() {
  return (
    <main>
      <SiteHeader />
      <section className="section-space bg-[#f7f8f5]">
        <div className="container-shell grid items-center gap-12 lg:grid-cols-2">
          <div className="about-image">
            <Image src="https://images.unsplash.com/photo-1584824486509-112e4181ff6b?auto=format&fit=crop&w=1000&q=85" alt="Cleaning professional at work" width={1000} height={800} sizes="(max-width: 767px) 100vw, 50vw" unoptimized />
            <div className="experience-badge"><strong>Our Logo</strong><Image src="/lumeo-services-logo.png" alt="LUMEO SERVICES (U) LIMITED brand mark" width={768} height={768} /></div>
          </div>
          <div>
            <div className="section-kicker">About LUMEO SERVICES (U) LIMITED</div>
            <h1 className="section-title">Your trusted partner in cleaning, maintenance &amp; facility services.</h1>
            <p className="body-copy">Based in Kampala, Uganda, we provide professional cleaning, property care and maintenance services to residential, commercial and institutional clients. Our integrated support also serves office and industrial environments, with a wide range of property care and logistics solutions.</p>
            <p className="body-copy mt-4">Our team delivers luminous results and reliable support that enhance health, productivity and comfort—while helping every space feel its best.</p>
            <div className="company-principles">
              <article className="principle-card">
                <span>01</span>
                <h2>Our Mission</h2>
                <p>Deliver luminous results and reliable support that enhance health, productivity and comfort.</p>
              </article>
              <article className="principle-card">
                <span>02</span>
                <h2>Our Vision</h2>
                <p>To be Uganda&apos;s most trusted provider of integrated cleaning and facility support services.</p>
              </article>
              <article className="principle-card principle-values">
                <span>03</span>
                <h2>Our Values</h2>
                <p>Reliability · Sustainability · Professionalism · Customer-centricity</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="why-choose-section">
        <div className="container-shell why-choose-layout">
          <div className="why-choose-copy">
            <div className="section-kicker">The Lumeo difference</div>
            <h2 className="section-title">A better standard of care, built around you.</h2>
            <p>One trusted partner for dependable property support, with service that can scale as your needs change.</p>
            <Link href="/quote" className="button-cta">Book a Service</Link>
          </div>
          <div className="why-choose-grid">
            {[
              ["01", "Eco-friendly methods", "Cleaning approaches selected with care for people and the spaces they use."],
              ["02", "Trained professionals", "A professional team focused on reliable service and attention to detail."],
              ["03", "Transparent service", "Clear communication, transparent pricing and a commitment to satisfaction."],
              ["04", "Integrated support", "Cleaning, maintenance and property services coordinated under one company."],
            ].map(([number, title, text]) => (
              <article className="why-choose-card" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <p className="why-choose-note">Our scalable service model is designed to grow with clients and support future needs.</p>
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell">
          <div className="testimonial-grid">
            <div className="testimonial-copy">
              <div className="section-kicker">Client confidence</div>
              <h2 className="section-title">Service that speaks for itself.</h2>
            </div>
            <blockquote>
              <div className="quote-mark">“</div>
              <p>Lumeo delivered a spotless, well-organised office environment. Their team was punctual, professional and attentive to every detail.</p>
              <footer><strong>Commercial Client</strong><span>Kampala, Uganda</span></footer>
            </blockquote>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
