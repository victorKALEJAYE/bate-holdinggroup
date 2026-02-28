// src/pages/PortfolioPage.tsx
import React from "react";
import { Header } from "../components/Header";
import { Portfolio } from "../components/Portfolio";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";

export const PortfolioPage: React.FC = () => {
  return (
    <>
      <Header />
      <main>
        <div style={{ height: 64 }} />
        <section
          style={{
            padding: "32px 16px",
            backgroundColor: "#ffffff",
          }}
        >
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <h1
              style={{
                fontSize: 26,
                fontWeight: 600,
              }}
            >
              Portfolio
            </h1>
            <p
              style={{
                marginTop: 8,
                fontSize: 14,
                color: "#4b5563",
                maxWidth: 600,
              }}
            >
              A snapshot of projects and initiatives that reflect our approach and
              execution across multiple sectors.
            </p>
          </div>
        </section>
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </>
  );
};
