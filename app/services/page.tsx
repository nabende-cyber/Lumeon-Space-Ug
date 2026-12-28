import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "../components/site-footer";
import SiteHeader from "../components/site-header";

export const metadata: Metadata = {
  title: "Our Services | LUMEO SERVICES (U) LIMITED",
  description: "Explore cleaning, property care, pest control and courier services from LUMEO SERVICES in Kampala.",
};

const serviceCategories = [
  {
    title: "Core Cleaning",
    description: "Thoughtful cleaning for homes, workplaces and commercial properties.",
    items: [
      ["Residential Cleaning", "/services/residential-cleaning"],
      ["Office Cleaning", "/services/office-commercial-cleaning"],
      ["Commercial & Industrial Cleaning", "/services/industrial-cleaning"],
      ["Deep Cleaning", "/services/deep-cleaning"],
      ["Post-Construction Cleaning", "/services/post-construction-cleaning"],
      ["Carpet, Sofa & Upholstery Cleaning", "/services/carpet-upholstery-cleaning"],
      ["Move-In / Move-Out Cleaning", "/services/move-in-move-out-cleaning"],
    ],
  },
  {
    title: "Facility & Property Care",
    description: "Reliable support to keep properties and outdoor spaces in top shape.",
    items: [
      ["Compound Maintenance", "/services/facility-property-maintenance"],
      ["Lawn & Garden Maintenance", "/services/landscaping-gardening"],
      ["Facility Maintenance", "/services/facility-property-maintenance"],
      ["Property Care Services", "/services/facility-property-maintenance"],
    ],
  },
  {
    title: "Specialized Services",
    description: "Focused solutions for health, hygiene and responsible upkeep.",
    items: [
      ["Fumigation", "/services/pest-control"],
      ["Pest Control", "/services/pest-control"],
      ["Sanitization & Disinfection", "/services/deep-cleaning"],
      ["Waste Management Support", "/services/waste-management"],
    ],
  },
  {
    title: "Logistics & Support",
    description: "Convenient local support for your day-to-day needs.",
    items: [
      ["Courier Services", "/services/courier-delivery"],
      ["Delivery Services", "/services/courier-delivery"],
      ["Errand Services", "/services/courier-delivery"],
    ],
  },
  {
    title: "Future-Proof Additions",
    description: "A flexible portfolio designed to grow with clients’ changing needs.",
    items: [
      ["Cleaning Materials & Equipment", "/quote"],
      ["Facility Management", "/services/facility-property-maintenance"],
      ["Property Management Support", "/services/facility-property-maintenance"],
      ["Laundry Services", "/quote"],
      ["Car Interior Detailing", "/quote"],
      ["Landscaping & Gardening", "/services/landscaping-gardening"],
      ["General Maintenance", "/services/facility-property-maintenance"],
    ],
  },
];

export default function ServicesPage() {
  return (
    <main>
      <SiteHeader />
      <section className="section-space">
        <div className="container-shell">
          <div className="section-heading">
            <div>
              <div className="section-kicker">What we do</div>
              <h1 className="section-title">Complete care, all under one roof.</h1>
            </div>
            <p>Explore our integrated services for homes, workplaces, institutions and properties across Uganda.</p>
          </div>
          <div className="service-category-grid">
            {serviceCategories.map((category, index) => (
              <article className="service-category-card" key={category.title}>
                <div className="service-category-top">
                  <span className="service-category-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="service-category-accent" />
                </div>
                <h2>{category.title}</h2>
                <p>{category.description}</p>
                <ul>
                  {category.items.map(([name, href]) => (
                    <li key={name}>
                      <Link href={href}>{name}<span aria-hidden="true">→</span></Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
