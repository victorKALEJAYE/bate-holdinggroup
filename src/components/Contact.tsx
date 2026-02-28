// src/components/Contact.tsx
import React, { useState } from "react";

type BookingFormState = {
  firstName: string;
  lastName: string;
  email: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  budget: string;
  details: string;
};

export const Contact: React.FC = () => {
  const [form, setForm] = useState<BookingFormState>({
    firstName: "",
    lastName: "",
    email: "",
    service: "",
    preferredDate: "",
    preferredTime: "",
    budget: "",
    details: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Booking request:", form);
    alert("Thank you! Your enquiry has been received. We’ll get back to you.");
    setForm({
      firstName: "",
      lastName: "",
      email: "",
      service: "",
      preferredDate: "",
      preferredTime: "",
      budget: "",
      details: "",
    });
  };

  return (
    <section className="section-light" id="contact">
      <div className="section-inner">
        <div className="contact-grid">
          {/* LEFT: Text / Info */}
          <div>
            <h2 style={{ fontSize: 24, fontWeight: 600 }}>
              Contact & Booking
            </h2>
            <p style={{ marginTop: 8, fontSize: 14, color: "#4b5563" }}>
              Tell us what you need support with — real estate, research,
              technology, fashion, or logistics — and we&apos;ll follow up with
              next steps and timelines.
            </p>

            <div style={{ marginTop: 24, fontSize: 14, color: "#374151" }}>
              <p>Email: hello@batesholding.com</p>
              <p style={{ marginTop: 4 }}>Phone: +1 (000) 000-0000</p>
              <p style={{ marginTop: 4 }}>
                Address: 123 Innovation Way, City, Country
              </p>
            </div>

            <div
              style={{
                marginTop: 16,
                fontSize: 12,
                color: "#6b7280",
                maxWidth: 360,
              }}
            >
              <p>
                For urgent matters, please call or send a WhatsApp message so we
                can respond in real time.
              </p>
            </div>
          </div>

          {/* RIGHT: Booking form */}
          <form onSubmit={handleSubmit} className="booking-form">
            <div className="booking-row">
              <div className="booking-field">
                <label>First name</label>
                <input
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="booking-field">
                <label>Last name</label>
                <input
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="booking-field">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="booking-field">
              <label>Service</label>
              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                required
              >
                <option value="">Select a service</option>
                <option value="real-estate">Real Estate</option>
                <option value="research-writing">
                  Research &amp; Academic Writing
                </option>
                <option value="technology">Technology</option>
                <option value="fashion">Fashion</option>
                <option value="logistics">Logistics</option>
                <option value="other">Other / Not sure</option>
              </select>
            </div>

            <div className="booking-row">
              <div className="booking-field">
                <label>Preferred date</label>
                <input
                  type="date"
                  name="preferredDate"
                  value={form.preferredDate}
                  onChange={handleChange}
                />
              </div>
              <div className="booking-field">
                <label>Preferred time</label>
                <input
                  type="time"
                  name="preferredTime"
                  value={form.preferredTime}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="booking-field">
              <label>Budget range (optional)</label>
              <input
                name="budget"
                placeholder="e.g., $500–$2,000 or Not sure yet"
                value={form.budget}
                onChange={handleChange}
              />
            </div>

            <div className="booking-field">
              <label>Tell us more</label>
              <textarea
                name="details"
                placeholder="Briefly describe what you need help with…"
                value={form.details}
                onChange={handleChange}
                rows={4}
              />
            </div>

            <button type="submit" className="booking-submit">
              Submit enquiry
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
