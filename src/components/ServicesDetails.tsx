// src/components/ServicesDetails.tsx
import React from "react";

type DetailProps = {
  id: string;
  label: string;
  title: string;
  text: string;
  points: string[];
  image: string;
  imageAlt: string;
};

const sectionStyle: React.CSSProperties = {
  backgroundColor: "#ffffff",
  padding: "40px 16px 56px 16px",
};

const innerStyle: React.CSSProperties = {
  maxWidth: 1100,
  margin: "0 auto",
  display: "flex",
  flexDirection: "column",
  gap: 32,
};

const labelStyle: React.CSSProperties = {
  fontSize: 12,
  letterSpacing: 2,
  textTransform: "uppercase",
  color: "#9ca3af",
};

const titleStyle: React.CSSProperties = {
  marginTop: 6,
  fontSize: 20,
  fontWeight: 600,
};

const textStyle: React.CSSProperties = {
  marginTop: 8,
  fontSize: 14,
  color: "#4b5563",
  lineHeight: 1.6,
};

const listStyle: React.CSSProperties = {
  marginTop: 10,
  fontSize: 14,
  color: "#374151",
};

const ServiceDetailBlock: React.FC<DetailProps> = ({
  id,
  label,
  title,
  text,
  points,
  image,
  imageAlt,
}) => {
  return (
    <section id={id} className="service-detail">
      <div className="service-detail-content">
        <p style={labelStyle}>{label}</p>
        <h3 style={titleStyle}>{title}</h3>
        <p style={textStyle}>{text}</p>
        <ul style={listStyle}>
          {points.map((p) => (
            <li key={p}>• {p}</li>
          ))}
        </ul>
      </div>
      <div
        className="service-detail-image"
        style={{
          backgroundImage: `url('${image}')`,
        }}
        aria-label={imageAlt}
      />
    </section>
  );
};

export const DetailedServices: React.FC = () => {
  return (
    <div style={sectionStyle}>
      <div style={innerStyle}>
        <ServiceDetailBlock
          id="real-estate"
          label="Real Estate"
          title="Strategic Real Estate for Long-Term Value"
          text="We help clients identify, develop, and manage properties that are both financially sound and operationally efficient — across residential, commercial, and mixed-use assets."
          image="https://images.unsplash.com/photo-1469796466635-455ede028aca?q=80&w=1400&auto=format&fit=crop"
          imageAlt="Modern real estate skyline"
          points={[
            "Market scanning, site identification, and acquisition support",
            "Concept development and feasibility analysis",
            "End-to-end project and development management",
            "Asset and portfolio management for long-term returns",
          ]}
        />

        <ServiceDetailBlock
          id="research"
          label="Research & Academic Writing"
          title="Structured Academic Support & Research Clarity"
          text="We work with students, professionals, and organizations to produce clear, well-structured work that reflects sound thinking and credible research."
          image="https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=1400&auto=format&fit=crop"
          imageAlt="Research and writing workspace"
          points={[
            "Academic writing for essays, reports, and papers",
            "Assessments and reviews with detailed feedback",
            "Dissertation support: structure, clarity, and editing",
            "Thesis guidance from outline to final draft",
          ]}
        />

        <ServiceDetailBlock
          id="technology"
          label="Technology"
          title="Contract-Based Digital Product Development"
          text="We build digital products as scoped, contract-based projects — clean, maintainable, and aligned with your operational needs."
          image="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1400&auto=format&fit=crop"
          imageAlt="Technology team collaboration"
          points={[
            "Mobile app development (Android & iOS)",
            "Corporate and marketing websites",
            "Custom internal tools and dashboards",
            "API integrations and simple automations",
          ]}
        />

        <ServiceDetailBlock
          id="fashion"
          label="Fashion"
          title="Thoughtful Design, Intentional Craft"
          text="Bates Fashion creates pieces that feel contemporary today and timeless tomorrow, with attention to fabric, fit, and finish."
          image="https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1400&auto=format&fit=crop"
          imageAlt="Fashion garments on rack"
          points={[
            "Collection design and creative direction",
            "Production planning and quality control",
            "Limited-run capsules and bespoke pieces",
            "Brand styling and visual identity support",
          ]}
        />

        
<ServiceDetailBlock
  id="logistics"
  label="Logistics"
  title="Reliable Logistics with Clear Communication"
  text="We design and coordinate logistics solutions that keep goods and people moving with clarity and reliability."
  image="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1400&auto=format&fit=crop"
  imageAlt="Logistics and containers"
  points={[
    "Car rentals and chauffeur-driven services",
    "Pick-up and drop-off for people and parcels",
    "Supply chain and route planning",
    "Freight coordination and last-mile delivery",
  ]}
/>

        
      </div>
    </div>
  );
};
