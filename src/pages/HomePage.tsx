 // src/pages/HomePage.tsx
import React from "react";
import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { VisionMissionSection } from "../components/VisionMissionSection";
import { Testimonials } from "../components/Testimonials";
import { Portfolio } from "../components/Portfolio";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";

export const HomePage: React.FC = () => {
  return (
    <>
      <Header />
      <main style={{ paddingTop: 64 }}>
        <Hero />
        <VisionMissionSection />
        <section className="section-light">
          <div className="section-inner">
            <h2 style={{ fontSize: 22, fontWeight: 600 }}>What we do</h2>
            <p
              style={{
                marginTop: 8,
                fontSize: 14,
                color: "#4b5563",
                maxWidth: 620,
              }}
            >
              Bates Holding operates across real estate, research & academic
              writing, technology, fashion, and logistics — with one standard of
              excellence across every service.
            </p>
          </div>
        </section>
        <Testimonials />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </>
  );
};
