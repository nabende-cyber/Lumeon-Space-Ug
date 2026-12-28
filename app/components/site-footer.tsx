import Image from "next/image";
import Link from "next/link";

function SocialIcon({ name }: { name: string }) {
  switch (name) {
    case "WhatsApp":
      return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.4-4.7A8.5 8.5 0 1 1 20.5 11.6Z" /><path d="M8.3 7.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.8 1.9c.1.3.1.5-.1.7l-.6.7c-.2.2-.1.4.1.7.6.9 1.3 1.6 2.2 2.1.3.2.5.2.7 0l.8-1c.2-.2.4-.3.7-.1l1.8.9c.3.1.4.3.4.5 0 .5-.2 1.2-.7 1.6-.5.5-1.3.7-2 .5-1.1-.2-2.4-.8-3.8-2.1-1.2-1.1-2.1-2.4-2.5-3.5-.4-1-.1-2.3.5-3Z" className="social-fill" /></svg>;
    case "Facebook":
      return <svg viewBox="0 0 24 24" aria-hidden="true"><path className="social-fill" d="M14 21v-8h2.7l.4-3H14V8.1c0-.9.3-1.5 1.6-1.5h1.7V4a22 22 0 0 0-2.5-.1c-2.5 0-4.2 1.5-4.2 4.3V10H8v3h2.6v8H14Z" /></svg>;
    case "Instagram":
      return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle className="social-fill" cx="17.7" cy="6.6" r="1.1" /></svg>;
    case "TikTok":
      return <svg viewBox="0 0 24 24" aria-hidden="true"><path className="social-fill" d="M15 3h3.2c.2 2 1.4 3.5 3.3 4.2v3.2a9 9 0 0 1-3.3-1.2v6.3a6.4 6.4 0 1 1-6.4-6.4c.4 0 .8 0 1.2.1v3.5a3 3 0 1 0 1.9 2.8V3Z" /></svg>;
    case "LinkedIn":
      return <svg viewBox="0 0 24 24" aria-hidden="true"><path className="social-fill" d="M5.2 8.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM3.7 10h3v10h-3zm5 0h2.9v1.4h.1a3.2 3.2 0 0 1 2.9-1.6c3.1 0 3.7 2 3.7 4.5V20h-3v-5c0-1.2 0-2.7-1.7-2.7s-2 1.3-2 2.6V20h-3V10Z" /></svg>;
    case "YouTube":
      return <svg viewBox="0 0 24 24" aria-hidden="true"><path className="social-fill" d="M23 7.2a3 3 0 0 0-2.1-2.1C19.1 4.6 12 4.6 12 4.6s-7.1 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.8.5 8.9.5 8.9.5s7.1 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8Z" /><path d="m9.7 15.5 5.9-3.5-5.9-3.5v7Z" className="social-play" /></svg>;
    default:
      return <svg viewBox="0 0 24 24" aria-hidden="true"><path className="social-fill" d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.9 5.8 22H2.6l7.3-8.4L1.8 2h6.5l4.5 6.7L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" /></svg>;
  }
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export default function SiteFooter() {
  const socials = [
    ["WhatsApp", "https://wa.me/256750015053"],
    ["Facebook", ""],
    ["Instagram", ""],
    ["TikTok", ""],
    ["LinkedIn", ""],
    ["YouTube", ""],
    ["X", ""],
  ];

  return (
    <footer className="site-footer">
      <div className="container-shell footer-main">
        <div className="footer-brand">
          <Image className="footer-logo" src="/lumeo-services-logo.png" alt="LUMEO SERVICES (U) LIMITED" width={768} height={768} />
        </div>

        <section className="footer-contact">
          <h2 className="footer-heading">Contact Us</h2>
          <div className="footer-address">
            <PinIcon />
            <span>KIKAAYA A, 225387 Kampala GPO, Uganda</span>
          </div>
          <a className="footer-contact-link" href="tel:+256750015053">Phone: +256 750 015 053</a>
          <a className="footer-contact-link" href="https://wa.me/256750015053" target="_blank" rel="noreferrer">WhatsApp: +256 750 015 053</a>
        </section>
        <section className="footer-quick">
          <h2 className="footer-heading">Quick Links</h2>
          <nav className="footer-quick-links" aria-label="Footer quick links">
            <Link href="/">Home</Link>
            <Link href="/about">About Us</Link>
            <Link href="/services">Our Services</Link>
            <Link href="/quote">Request a Quote</Link>
            <Link href="/contact">Contact Us</Link>
            <Link href="/privacy">Privacy Policy</Link>
          </nav>
        </section>
        <section className="footer-follow">
          <h2 className="footer-heading">Follow Us</h2>
          <div className="footer-socials">
            {socials.map(([name, href]) => (
              href ? (
                <a key={name} className={`social-icon social-${name.toLowerCase()}`} href={href} target="_blank" rel="noreferrer" aria-label={`Chat with Lumeo on ${name}`} title={name}>
                  <SocialIcon name={name} />
                </a>
              ) : (
                <span key={name} className={`social-icon social-${name.toLowerCase()} social-unlinked`} aria-label={`${name} official account link not provided`} title={`${name}: official account link not provided`}>
                  <SocialIcon name={name} />
                </span>
              )
            ))}
          </div>
        </section>
      </div>

      <div className="container-shell footer-bottom">
        <span>© 2026 LUMEO SERVICES (U) LIMITED. All Rights Reserved.</span>
        <span>Cleaning Excellence | Professional Service | Customer Satisfaction</span>
      </div>
    </footer>
  );
}
