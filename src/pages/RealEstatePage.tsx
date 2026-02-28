// src/pages/RealEstatePage.tsx
import React from "react";
import { Header } from "../components/Header";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";

export const RealEstatePage: React.FC = () => {
  return (
    <>
      <Header />
      <main>
        <div style={{ height: 64 }} /> {/* space under fixed header */}

        <section className="section-light">
          <div className="section-inner">
            <h1 style={{ fontSize: 28, fontWeight: 700 }}>
              Real Estate Services
            </h1>
            <p
              style={{
                marginTop: 8,
                fontSize: 14,
                color: "#4b5563",
                maxWidth: 650,
              }}
            >
              Bates Holding provides end-to-end real estate solutions — from
              identifying opportunities to developing, managing, and optimizing
              high-value assets.
            </p>
          </div>
        </section>

        <section className="section-light">
          <div className="section-inner">
            <div
              style={{
                display: "grid",
                gap: 20,
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              }}
            >
              <article
                style={{
                  borderRadius: 18,
                  border: "1px solid #e5e7eb",
                  padding: 16,
                }}
              >
                <h2 style={{ fontSize: 18, fontWeight: 600 }}>
                  Property Acquisition &amp; Advisory
                </h2>
                <p
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  We help clients identify, evaluate, and secure properties that
                  match their financial and strategic goals — whether for
                  residential, commercial, or mixed-use projects.
                </p>
                <ul
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  <li>• Market scanning and opportunity sourcing</li>
                  <li>• Due diligence and risk assessment</li>
                  <li>• Pricing guidance and negotiation support</li>
                </ul>
              </article>

              <article
                style={{
                  borderRadius: 18,
                  border: "1px solid #e5e7eb",
                  padding: 16,
                }}
              >
                <h2 style={{ fontSize: 18, fontWeight: 600 }}>
                  Development &amp; Project Management
                </h2>
                <p
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  From concept to completion, we coordinate the full development
                  cycle to keep projects on time, on budget, and aligned with
                  your vision.
                </p>
                <ul
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  <li>• Concept and feasibility studies</li>
                  <li>• Coordination of design and construction teams</li>
                  <li>• Timeline, budget, and quality oversight</li>
                </ul>
              </article>

              <article
                style={{
                  borderRadius: 18,
                  border: "1px solid #e5e7eb",
                  padding: 16,
                }}
              >
                <h2 style={{ fontSize: 18, fontWeight: 600 }}>
                  Asset &amp; Portfolio Management
                </h2>
                <p
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  We manage properties with a focus on long-term value, cash
                  flow, and tenant satisfaction.
                </p>
                <ul
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  <li>• Rental strategy and pricing</li>
                  <li>• Tenant relations and occupancy optimization</li>
                  <li>• Maintenance planning and vendor coordination</li>
                </ul>
              </article>

              <article
                style={{
                  borderRadius: 18,
                  border: "1px solid #e5e7eb",
                  padding: 16,
                }}
              >
                <h2 style={{ fontSize: 18, fontWeight: 600 }}>
                  Research &amp; Feasibility
                </h2>
                <p
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  Data-driven insights to support smart investment and
                  development decisions.
                </p>
                <ul
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  <li>• Market and location analysis</li>
                  <li>• Demand and revenue projections</li>
                  <li>• Scenario comparison for different project options</li>
                </ul>
              </article>
            </div>

            <div
              style={{
                marginTop: 32,
                fontSize: 14,
                color: "#4b5563",
                maxWidth: 700,
              }}
            >
              <p>
                Whether you are acquiring your first investment property or
                scaling a full portfolio, Bates Holding provides structured,
                transparent support at every step.
              </p>
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </>
  );
};
