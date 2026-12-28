import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteFooter from "../components/site-footer";
import SiteHeader from "../components/site-header";

export const metadata: Metadata = {
  title: "Gallery | LUMEO SERVICES (U) LIMITED",
  description: "See examples of the spaces cared for by LUMEO SERVICES in Kampala.",
};

const gallery = [
  { src: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=85", alt: "Professional cleaning service" },
  { src: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=900&q=85", alt: "Office cleaning team" },
  { src: "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=900&q=85", alt: "Modern clean kitchen" },
  { src: "https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?auto=format&fit=crop&w=900&q=85", alt: "Fresh and clean living space" },
];

export default function GalleryPage() {
  return (
    <main>
      <SiteHeader />
      <section className="section-space bg-[#f7f8f5]">
        <div className="container-shell">
          <div className="section-heading">
            <div>
              <div className="section-kicker">Our work</div>
              <h1 className="section-title">Spaces transformed</h1>
            </div>
            <Link href="/quote" className="text-link">Plan your project <span>→</span></Link>
          </div>
          <div className="gallery-grid">
            {gallery.map((image, index) => (
              <Image key={image.src} className={index === 0 ? "gallery-feature" : ""} src={image.src} alt={image.alt} width={900} height={700} sizes="(max-width: 767px) 100vw, 33vw" unoptimized />
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
