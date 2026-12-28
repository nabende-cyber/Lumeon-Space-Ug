"use client";

import { useState, type FormEvent } from "react";
import { services } from "../service-data";

type QuoteFormProps = {
  initialService: string;
};

export default function QuoteForm({ initialService }: QuoteFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [selectedService, setSelectedService] = useState(
    services.some((service) => service.slug === initialService) ? initialService : "",
  );

  function submitQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = [
      "Hello LUMEO SERVICES (U) LIMITED,",
      "",
      `Name: ${form.get("name")}`,
      `Phone: ${form.get("phone")}`,
      `Email: ${form.get("email")}`,
      `Service: ${services.find((service) => service.slug === form.get("service"))?.name ?? "Not specified"}`,
      `Location: ${form.get("location")}`,
      `Preferred date: ${form.get("date")}`,
      `Requirements: ${form.get("requirements") || "Not specified"}`,
    ].join("\n");
    setSubmitted(true);
    window.open(`https://wa.me/256750015053?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="quote-form" onSubmit={submitQuote}>
      {submitted && <div className="success-message">Your quote request is ready in WhatsApp. Please send the pre-filled message.</div>}
      <div className="form-grid">
        <label>Full name<input required name="name" placeholder="Enter your full name" /></label>
        <label>Phone number<input required name="phone" type="tel" placeholder="+256..." /></label>
        <label>Email address<input name="email" type="email" placeholder="you@example.com" /></label>
        <label>Service type<select required name="service" value={selectedService} onChange={(event) => setSelectedService(event.target.value)}><option value="" disabled>Select a service</option>{services.map((service) => <option key={service.slug} value={service.slug}>{service.name}</option>)}</select></label>
        <label>Property location<input required name="location" placeholder="Area or address" /></label>
        <label>Preferred date<input name="date" type="date" /></label>
        <label className="sm-col-span-2">Additional requirements<textarea name="requirements" rows={4} placeholder="Tell us about the property, size or special needs" /></label>
      </div>
      <button type="submit" className="button-cta w-full sm:w-auto">Send Quote Request <span>→</span></button>
    </form>
  );
}
