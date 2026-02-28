// src/components/Portfolio.tsx
import React from "react";

const projects = [
  {
    tag: "Real Estate",
    title: "Skyline Residences",
    blurb:
      "Mixed-use residential tower with smart energy features and community retail.",
  },
  {
    tag: "Technology",
    title: "Atlas Data Platform",
    blurb: "Cloud-native analytics platform powering real-time dashboards.",
  },
  {
    tag: "Fashion",
    title: "Signature Capsule 01",
    blurb: "Limited-run collection featuring soft pastels and African prints.",
  },
  {
    tag: "Logistics",
    title: "NorthStar Fulfilment",
    blurb: "Multi-city warehousing and last-mile delivery network rollout.",
  },
];

export const Portfolio: React.FC = () => {
  return (
    <section className="section-light">
      <div className="section-inner">
        <h2 style={{ fontSize: 22, fontWeight: 600 }}>Selected work</h2>
        <p
          style={{
            marginTop: 8,
            fontSize: 14,
            color: "#4b5563",
            maxWidth: 620,
          }}
        >
          A snapshot of initiatives that reflect how we think about execution
          and impact across our different service lines.
        </p>

        <div className="portfolio-grid">
          {projects.map((p) => (
            <article key={p.title} className="portfolio-card">
              <p className="portfolio-tag">{p.tag}</p>
              <h3 className="portfolio-title">{p.title}</h3>
              <p className="portfolio-text">{p.blurb}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
