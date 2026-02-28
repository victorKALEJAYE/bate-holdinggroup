// src/components/Testimonials.tsx
import React from "react";

const testimonials = [
  {
    name: "Amina K.",
    role: "Real Estate Investor",
    quote:
      "Bates Holding helped me structure and manage my first property investment with a level of clarity I didn’t know was possible.",
  },
  {
    name: "Tech Startup Client",
    role: "Technology Services",
    quote:
      "From idea to working MVP, the team shipped our app on time and kept communication honest the entire way.",
  },
  {
    name: "Academic Client",
    role: "Research & Writing Support",
    quote:
      "Their feedback on my thesis structure and clarity made a huge difference in the final version I submitted.",
  },
];

export const Testimonials: React.FC = () => {
  return (
    <section className="section-light">
      <div className="section-inner">
        <h2 style={{ fontSize: 22, fontWeight: 600 }}>What clients say</h2>
        <p
          style={{
            marginTop: 8,
            fontSize: 14,
            color: "#4b5563",
            maxWidth: 620,
          }}
        >
          A few words from people and teams we&apos;ve supported across
          different sectors.
        </p>

        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <article key={t.name} className="testimonial-card">
              <p className="testimonial-quote">“{t.quote}”</p>
              <p className="testimonial-name">{t.name}</p>
              <p className="testimonial-role">{t.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
