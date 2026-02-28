// src/components/ServicesOverview.tsx
import React from "react";
import { Link } from "react-router-dom";

type ServiceItem =
  | {
      type: "route";
      to: string;
      title: string;
      desc: string;
      tag: string;
    }
  | {
      type: "anchor";
      href: string;
      title: string;
      desc: string;
      tag: string;
    };

const services: ServiceItem[] = [
  {
    type: "route",
    to: "/real-estate",
    title: "Real Estate",
    desc:
      "Acquisition, development, and asset management for high-value properties.",
    tag: "Investment & Development",
  },
  {
    type: "route", // ⬅️ now a full page
    to: "/research-writing",
    title: "Research & Academic Writing",
    desc:
      "Academic research, assessments, dissertations, theses, and strategic studies.",
    tag: "Research & Strategy",
  },
  {
    type: "anchor",
    href: "#technology",
    title: "Technology",
    desc:
      "Contract-based delivery of mobile apps, websites, and custom software.",
    tag: "Digital Products",
  },
  {
    type: "route", // ⬅️ now a full page
    to: "/fashion",
    title: "Fashion",
    desc:
      "Premium and affordable African apparel, collections, and accessories.",
    tag: "Apparel & Identity",
  },
  {
    type: "route",          // 👈 change this from "anchor" to "route"
    to: "/technology",      // 👈 new route
    title: "Technology",
    desc:
      "Contract-based delivery of mobile apps, websites, and custom software.",
    tag: "Digital Products",
  },
  {
    type: "route",
    to: "/logistics",
    title: "Logistics",
    desc:
      "Car rentals, pick-up & drop-off, supply chain management, freight and delivery solutions.",
    tag: "Mobility & Supply Chain",
  },
];

export const ServicesOverview: React.FC = () => {
  return (
    <section className="section-dark">
      <div className="section-inner">
        <h2 style={{ fontSize: 22, fontWeight: 600 }}>
          Service Pillars at Bates Holding
        </h2>

        <p
          style={{
            marginTop: 8,
            fontSize: 14,
            color: "#e5e7eb",
            maxWidth: 620,
          }}
        >
          Each pillar is led with a clear strategy, structured delivery, and the
          same commitment to integrity and excellence.
        </p>

        <div className="services-card-grid" style={{ marginTop: 24 }}>
          {services.map((service) => {
            const card = (
              <article className="service-card">
                <p className="service-card-tag">{service.tag}</p>
                <h3 className="service-card-title">{service.title}</h3>
                <p className="service-card-text">{service.desc}</p>
              </article>
            );

            if (service.type === "route") {
              return (
                <Link
                  key={service.title}
                  to={service.to}
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  {card}
                </Link>
              );
            }

            return (
              <a
                key={service.title}
                href={service.href}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                {card}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
