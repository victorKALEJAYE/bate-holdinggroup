// src/pages/LogisticsPage.tsx
import React from "react";
import { Header } from "../components/Header";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";

export const LogisticsPage: React.FC = () => {
  return (
    <>
      <Header />
      <main>
        <div style={{ height: 64 }} /> {/* space under fixed header */}

        {/* Hero */}
        <section className="section-light">
          <div className="section-inner">
            <h1 style={{ fontSize: 28, fontWeight: 700 }}>
              Logistics & Mobility Services
            </h1>
            <p
              style={{
                marginTop: 8,
                fontSize: 14,
                color: "#4b5563",
                maxWidth: 650,
              }}
            >
              Bates Holding provides end-to-end logistics and mobility support —
              from fleet and car rental services to structured supply chain
              management, freight, and last-mile delivery solutions.
            </p>
          </div>
        </section>

        {/* Services grid */}
        <section className="section-light">
          <div className="section-inner">
            <div
              style={{
                display: "grid",
                gap: 20,
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              }}
            >
              {/* Car rentals */}
              <article
                style={{
                  borderRadius: 18,
                  border: "1px solid #e5e7eb",
                  padding: 16,
                }}
              >
                <h2 style={{ fontSize: 18, fontWeight: 600 }}>
                  Car Rentals & Chauffeur Services
                </h2>
                <p
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  Flexible, reliable vehicles for business travel, events, and
                  day-to-day mobility.
                </p>
                <ul
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  <li>• Short-term and long-term car rentals</li>
                  <li>• Chauffeur-driven options for executives and guests</li>
                  <li>• Custom fleet arrangements for projects and teams</li>
                </ul>
              </article>

              {/* Pick-up & drop-off */}
              <article
                style={{
                  borderRadius: 18,
                  border: "1px solid #e5e7eb",
                  padding: 16,
                }}
              >
                <h2 style={{ fontSize: 18, fontWeight: 600 }}>
                  Pick-Up & Drop-Off Services
                </h2>
                <p
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  Coordinated pick-up and drop-off for people and packages
                  across city routes.
                </p>
                <ul
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  <li>• Airport transfers and hotel pick-ups</li>
                  <li>• Staff shuttles and commuter routes</li>
                  <li>• Scheduled pick-up/drop-off for parcels and documents</li>
                </ul>
              </article>

              {/* Supply chain management */}
              <article
                style={{
                  borderRadius: 18,
                  border: "1px solid #e5e7eb",
                  padding: 16,
                }}
              >
                <h2 style={{ fontSize: 18, fontWeight: 600 }}>
                  Supply Chain Management
                </h2>
                <p
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  Structured movement of goods from supplier to customer with
                  clear oversight.
                </p>
                <ul
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  <li>• Planning and coordination of inbound and outbound flows</li>
                  <li>• Vendor and warehouse coordination</li>
                  <li>• Inventory visibility and performance tracking</li>
                </ul>
              </article>

              {/* Freight & delivery */}
              <article
                style={{
                  borderRadius: 18,
                  border: "1px solid #e5e7eb",
                  padding: 16,
                }}
              >
                <h2 style={{ fontSize: 18, fontWeight: 600 }}>
                  Freight & Delivery Solutions
                </h2>
                <p
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  End-to-end handling of goods movement with attention to time,
                  cost, and reliability.
                </p>
                <ul
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  <li>• Domestic freight coordination</li>
                  <li>• Route design and delivery scheduling</li>
                  <li>• Last-mile delivery and status updates</li>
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
                Whether you need support for a single event, ongoing project, or
                full supply chain, Bates Holding designs logistics solutions
                that keep people and goods moving smoothly — with clear
                communication at every step.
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
