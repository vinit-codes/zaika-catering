"use client";

import { FormEvent, useState } from "react";

const WHATSAPP_NUMBER = "917003961367";

export default function InquiryForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    const name = String(form.get("name") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const eventType = String(form.get("eventType") || "").trim();
    const eventDate = String(form.get("eventDate") || "").trim();
    const guests = String(form.get("guests") || "").trim();
    const message = String(form.get("message") || "").trim();

    const text = [
      "Hello ZAIQA Catering Service, I would like to discuss catering for my event.",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Event: ${eventType}`,
      `Date: ${eventDate || "Not finalised"}`,
      `Expected guests: ${guests || "Not finalised"}`,
      message ? `Requirements: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    setSubmitted(true);
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <form className="inquiry-form" onSubmit={handleSubmit}>
      <div className="field-grid">
        <label>
          Your name
          <input name="name" type="text" placeholder="Full name" required />
        </label>
        <label>
          Phone number
          <input
            name="phone"
            type="tel"
            inputMode="tel"
            placeholder="Your contact number"
            required
          />
        </label>
      </div>

      <div className="field-grid">
        <label>
          Event type
          <select name="eventType" defaultValue="" required>
            <option value="" disabled>
              Select an event
            </option>
            <option>Wedding</option>
            <option>Reception</option>
            <option>Engagement</option>
            <option>Birthday or anniversary</option>
            <option>Corporate event</option>
            <option>Festive gathering</option>
            <option>Other celebration</option>
          </select>
        </label>
        <label>
          Tentative date
          <input name="eventDate" type="date" />
        </label>
      </div>

      <label>
        Expected number of guests
        <input name="guests" type="number" min="10" placeholder="For example, 250" />
      </label>

      <label>
        Tell us what you are planning
        <textarea
          name="message"
          rows={4}
          placeholder="Venue, preferred cuisines, service style, budget range or any special requirements"
        />
      </label>

      <button className="button button-primary form-submit" type="submit">
        Continue on WhatsApp
        <span aria-hidden="true">↗</span>
      </button>

      <p className="form-note" aria-live="polite">
        {submitted
          ? "WhatsApp has been opened with your enquiry details."
          : "No payment is required to send an enquiry."}
      </p>
    </form>
  );
}
