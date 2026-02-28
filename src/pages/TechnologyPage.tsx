// src/pages/TechnologyPage.tsx
import React from "react";
import { Header } from "../components/Header";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";

export const TechnologyPage: React.FC = () => {
  return (
    <>
      <Header />
      <main>
        <div style={{ height: 64 }} /> {/* space under fixed header */}

        {/* Hero */}
        <section className="section-light">
          <div className="section-inner">
            <h1 style={{ fontSize: 28, fontWeight: 700 }}>
              Technology & Digital Solutions
            </h1>
            <p
              style={{
                marginTop: 8,
                fontSize: 14,
                color: "#4b5563",
                maxWidth: 650,
              }}
            >
              Bates Holding delivers contract-based technology projects — from
              mobile apps and websites to tailored internal tools and
              integrations — with a focus on clean execution and long-term
              usability.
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
              {/* Mobile Apps */}
              <article
                style={{
                  borderRadius: 18,
                  border: "1px solid #e5e7eb",
                  padding: 16,
                }}
              >
                <h2 style={{ fontSize: 18, fontWeight: 600 }}>
                  Mobile App Development
                </h2>
                <p
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  Contract-based mobile apps designed around clear user journeys
                  and business goals.
                </p>
                <ul
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  <li>• Android and iOS app development</li>
                  <li>• MVPs for new products and startups</li>
                  <li>• Internal apps for teams and operations</li>
                </ul>
              </article>

              {/* Websites */}
              <article
                style={{
                  borderRadius: 18,
                  border: "1px solid #e5e7eb",
                  padding: 16,
                }}
              >
                <h2 style={{ fontSize: 18, fontWeight: 600 }}>
                  Web & Corporate Sites
                </h2>
                <p
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  Websites that communicate clearly, load fast, and represent
                  your brand well.
                </p>
                <ul
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  <li>• Corporate and portfolio websites</li>
                  <li>• Landing pages for campaigns and launches</li>
                  <li>• Basic dashboards and client portals</li>
                </ul>
              </article>

              {/* Custom Software */}
              <article
                style={{
                  borderRadius: 18,
                  border: "1px solid #e5e7eb",
                  padding: 16,
                }}
              >
                <h2 style={{ fontSize: 18, fontWeight: 600 }}>
                  Custom Software & Integrations
                </h2>
                <p
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  Tools and workflows tailored to how your team actually works.
                </p>
                <ul
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  <li>• Internal tools and admin dashboards</li>
                  <li>• API integrations between systems</li>
                  <li>• Simple automations for repetitive tasks</li>
                </ul>
              </article>

              {/* Support & Consulting */}
              <article
                style={{
                  borderRadius: 18,
                  border: "1px solid #e5e7eb",
                  padding: 16,
                }}
              >
                <h2 style={{ fontSize: 18, fontWeight: 600 }}>
                  Ongoing Support & Technical Consulting
                </h2>
                <p
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  Continued support so your digital products remain secure,
                  usable, and aligned with your growth.
                </p>
                <ul
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  <li>• Maintenance and light feature updates</li>
                  <li>• Technical review of ideas and scopes</li>
                  <li>• Roadmapping for future development phases</li>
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
                Every technology engagement is scoped and delivered as a
                contract-based project — with clear timelines, deliverables, and
                communication so you always know what&apos;s happening and
                what&apos;s next.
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
