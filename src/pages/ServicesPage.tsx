// src/pages/ServicesPage.tsx
import React from "react";
import { Header } from "../components/Header";
import { ServicesOverview } from "../components/ServicesOverview";
import { DetailedServices } from "../components/ServicesDetails";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";

export const ServicesPage: React.FC = () => {
  return (
    <>
      <Header />
      <main>
        {/* Hero banner */}
        <section
          className="services-hero"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1600&auto=format&fit=crop')",
          }}
        >
          <div className="services-hero-overlay" />
          <div className="services-hero-inner">
            <div>
              <p className="services-hero-kicker">Our Services</p>
              <h1 className="services-hero-title">
                Integrated Expertise Across Diverse Sectors
              </h1>
              <p className="services-hero-text">
                From real estate to research, technology, fashion, and logistics,
                Bates Holding delivers structured, high-touch services designed
                for lasting impact.
              </p>
            </div>
          </div>
        </section>

        {/* Pillars grid */}
        <ServicesOverview />

        {/* Detailed blocks with images */}
        <DetailedServices />

        <Contact />
      </main>
      <Footer />
    </>
  );
};
