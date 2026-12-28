export type Service = {
  slug: string;
  name: string;
  icon: string;
  text: string;
  description: string;
  image: string;
  benefits: string[];
};

export const services: Service[] = [
  {
    slug: "residential-cleaning",
    name: "Residential Cleaning",
    icon: "home",
    text: "Reliable home cleaning tailored to your routine and living space.",
    description: "Keep your home fresh, comfortable and welcoming with reliable cleaning tailored to your household, schedule and priorities.",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1400&q=85",
    benefits: ["Regular or one-off visits", "Kitchen, bathroom and living-area care", "A cleaning plan shaped around your home"],
  },
  {
    slug: "office-commercial-cleaning",
    name: "Office & Commercial",
    icon: "building",
    text: "Professional, consistent cleaning for productive work environments.",
    description: "Create a cleaner, more welcoming workplace for employees, customers and visitors with dependable office and commercial cleaning.",
    image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=1400&q=85",
    benefits: ["Scheduled cleaning to suit business hours", "Shared spaces and touchpoint cleaning", "Flexible service plans for commercial premises"],
  },
  {
    slug: "industrial-cleaning",
    name: "Industrial Cleaning",
    icon: "factory",
    text: "Safe, thorough cleaning for warehouses and industrial facilities.",
    description: "Practical cleaning support for industrial spaces, warehouses and operational facilities, planned with your site and work routines in mind.",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1400&q=85",
    benefits: ["Facility-specific cleaning plans", "Support for operational and shared areas", "Reliable scheduling around site needs"],
  },
  {
    slug: "deep-cleaning",
    name: "Deep Cleaning",
    icon: "sparkles",
    text: "Detailed top-to-bottom cleaning that restores every corner.",
    description: "Give your property a thorough refresh with detailed cleaning of areas that need more than routine upkeep.",
    image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=1400&q=85",
    benefits: ["Detailed cleaning of hard-to-reach areas", "A tailored scope for your property", "Ideal for seasonal or occasional refreshes"],
  },
  {
    slug: "post-construction-cleaning",
    name: "Post-Construction",
    icon: "hardhat",
    text: "Complete dust and debris removal after building or renovation.",
    description: "Prepare a newly built or renovated property for handover with careful removal of construction dust and cleanup of finished spaces.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=85",
    benefits: ["Cleanup after building or renovation", "Attention to dust across interior surfaces", "A site-specific handover cleaning plan"],
  },
  {
    slug: "carpet-upholstery-cleaning",
    name: "Carpet & Upholstery",
    icon: "carpet",
    text: "Careful extraction and stain removal for fresher interiors.",
    description: "Refresh carpets and upholstered furniture with attentive cleaning suited to the fabric, usage and condition of each item.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
    benefits: ["Cleaning for carpets and upholstered furnishings", "Targeted attention to visible stains", "Suitable care recommendations for your space"],
  },
  {
    slug: "move-in-move-out-cleaning",
    name: "Move-In / Move-Out",
    icon: "key",
    text: "Smooth move preparation with a spotless property handover.",
    description: "Make moving easier with a focused clean before settling in or after moving out, readying the property for its next chapter.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
    benefits: ["Cleaning before move-in or after move-out", "Kitchen, bathroom and living-area focus", "Flexible timing around your move"],
  },
  {
    slug: "facility-property-maintenance",
    name: "Facility Maintenance",
    icon: "tools",
    text: "Dependable property and maintenance support for all facilities.",
    description: "Coordinate routine property and facility upkeep with a responsive service partner focused on keeping your spaces cared for.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85",
    benefits: ["Routine property-care support", "Maintenance needs coordinated to your facility", "A practical plan for your premises"],
  },
  {
    slug: "landscaping-gardening",
    name: "Landscaping & Gardening",
    icon: "leaf",
    text: "Well-kept outdoor areas that improve your property's appeal.",
    description: "Maintain inviting outdoor spaces with landscaping and gardening support for homes, offices and commercial properties.",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1400&q=85",
    benefits: ["Care for gardens and landscaped areas", "Regular or one-off outdoor upkeep", "Service plans shaped around your property"],
  },
  {
    slug: "waste-management",
    name: "Waste Management",
    icon: "recycle",
    text: "Responsible waste collection and cleanup support.",
    description: "Keep premises orderly with waste-management support and collection arrangements tailored to your property and needs.",
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1400&q=85",
    benefits: ["Waste collection support", "Cleanup for residential or business premises", "A schedule aligned with your needs"],
  },
  {
    slug: "pest-control",
    name: "Pest Control",
    icon: "shield",
    text: "Effective, safe pest prevention and treatment solutions.",
    description: "Address pest concerns with professional support, clear communication and an approach considered for your property.",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1400&q=85",
    benefits: ["Support for residential and business premises", "Treatment plans based on your concern", "Practical prevention guidance"],
  },
  {
    slug: "courier-delivery",
    name: "Courier & Delivery",
    icon: "truck",
    text: "Convenient, timely courier support for local deliveries.",
    description: "Arrange convenient courier and local delivery assistance for everyday business or personal delivery needs.",
    image: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&w=1400&q=85",
    benefits: ["Local courier and delivery assistance", "Support for personal or business needs", "Convenient arrangements for your delivery"],
  },
];
