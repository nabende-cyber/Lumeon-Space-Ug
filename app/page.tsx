import Link from "next/link";
import SiteFooter from "./components/site-footer";
import SiteHeader from "./components/site-header";

export default function Home() {
  return (
    <main>
      <SiteHeader />

      <section id="home" className="hero">
        <div className="hero-shade" />
        <div className="container-shell relative z-10 grid min-h-[680px] items-center py-32 lg:grid-cols-[1.12fr_.88fr]">
          <div className="max-w-[680px] text-white">
            <div className="eyebrow">KAMPALA&apos;S TRUSTED CLEANING &amp; FACILITIES PARTNER</div>
            <h1 className="mt-6 text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-[78px]">
              A cleaner space.<br /><em>A better standard.</em>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-white/82">
              Professional cleaning and facilities management for homes, offices and commercial properties across Kampala.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/quote" className="button-cta">Get a Free Quote</Link>
              <Link href="/services" className="button-outline">Explore Services</Link>
            </div>
          </div>
          <div className="hero-card hidden lg:block">
            <span>Trusted quality</span>
            <strong>Every</strong>
            <strong>Space.</strong>
            <small>Professionally cared for.</small>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container-shell grid grid-cols-2 gap-6 md:grid-cols-4">
          {[["12+", "Professional Services"], ["100%", "Client Commitment"], ["Uganda", "Local Expertise"], ["24/7", "WhatsApp Support"]].map(([value, label]) => (
            <div className="trust-item" key={label}><strong>{value}</strong><span>{label}</span></div>
          ))}
        </div>
      </section>

      <SiteFooter />

      <a className="whatsapp-float" href="https://wa.me/256750015053" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.4-4.7A8.5 8.5 0 1 1 20.5 11.6Z" stroke="currentColor" strokeWidth="1.8" /><path d="M8.3 7.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.8 1.9c.1.3.1.5-.1.7l-.6.7c-.2.2-.1.4.1.7.6.9 1.3 1.6 2.2 2.1.3.2.5.2.7 0l.8-1c.2-.2.4-.3.7-.1l1.8.9c.3.1.4.3.4.5 0 .5-.2 1.2-.7 1.6-.5.5-1.3.7-2 .5-1.1-.2-2.4-.8-3.8-2.1-1.2-1.1-2.1-2.4-2.5-3.5-.4-1-.1-2.3.5-3Z" fill="currentColor" /></svg>
      </a>
    </main>
  );
}
