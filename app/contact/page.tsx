import type { Metadata } from "next";
import SiteFooter from "../components/site-footer";
import SiteHeader from "../components/site-header";

export const metadata: Metadata = {
  title: "Contact Us | LUMEO SERVICES (U) LIMITED",
  description: "Contact LUMEO SERVICES for cleaning and facilities support in Kampala, Uganda.",
};

export default function ContactPage() {
  return (
    <main>
      <SiteHeader />
      <section className="section-space">
        <div className="container-shell">
          <div className="section-kicker">We&apos;re here to help</div>
          <h1 className="section-title">Contact LUMEO SERVICES</h1>
          <p className="body-copy">Get in touch to discuss cleaning, property care or facilities support in Kampala.</p>
          <div className="contact-strip mt-12 rounded-2xl">
            <div className="grid gap-8 md:grid-cols-3">
              <div><small>Call Us</small><a href="tel:+256750015053">0750015053</a></div>
              <div><small>Location</small><strong>Kampala, Uganda</strong></div>
              <div><small>WhatsApp</small><a href="https://wa.me/256750015053" target="_blank" rel="noreferrer">Chat with us</a></div>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
