// src/pages/FashionPage.tsx
import React from "react";
import { Header } from "../components/Header";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";

export const FashionPage: React.FC = () => {
  return (
    <>
      <Header />
      <main>
        <div style={{ height: 64 }} /> {/* space under fixed header */}

        {/* Hero */}
        <section className="section-light">
          <div className="section-inner">
            <h1 style={{ fontSize: 28, fontWeight: 700 }}>
              Fashion & Collections
            </h1>
            <p
              style={{
                marginTop: 8,
                fontSize: 14,
                color: "#4b5563",
                maxWidth: 650,
              }}
            >
              Bates Fashion offers premium yet accessible African-inspired
              apparel, collections, and accessories — crafted to celebrate
              identity while fitting comfortably into everyday life.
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
              {/* Apparel Collections */}
              <article
                style={{
                  borderRadius: 18,
                  border: "1px solid #e5e7eb",
                  padding: 16,
                }}
              >
                <h2 style={{ fontSize: 18, fontWeight: 600 }}>
                  Apparel Collections
                </h2>
                <p
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  Curated collections that blend contemporary silhouettes with
                  African fabrics, motifs, and colour stories.
                </p>
                <ul
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  <li>• Seasonal and capsule collections</li>
                  <li>• Ready-to-wear pieces for work and occasions</li>
                  <li>• Limited-edition drops highlighting specific themes</li>
                </ul>
              </article>

              {/* Custom & Occasion Wear */}
              <article
                style={{
                  borderRadius: 18,
                  border: "1px solid #e5e7eb",
                  padding: 16,
                }}
              >
                <h2 style={{ fontSize: 18, fontWeight: 600 }}>
                  Custom & Occasion Wear
                </h2>
                <p
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  Made-to-measure looks for special events that feel premium but
                  remain thoughtfully priced.
                </p>
                <ul
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  <li>• Weddings, celebrations, and formal events</li>
                  <li>• Group looks for bridal trains and families</li>
                  <li>• Styling guidance and fabric selection support</li>
                </ul>
              </article>

              {/* Accessories */}
              <article
                style={{
                  borderRadius: 18,
                  border: "1px solid #e5e7eb",
                  padding: 16,
                }}
              >
                <h2 style={{ fontSize: 18, fontWeight: 600 }}>
                  Accessories & Finishing Touches
                </h2>
                <p
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  Pieces that complete the look — from subtle accents to bold
                  statement items.
                </p>
                <ul
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  <li>• Bags, scarves, and headpieces</li>
                  <li>• Coordinated accessories for collections</li>
                  <li>• Africa-inspired details for everyday styling</li>
                </ul>
              </article>

              {/* Brand & Collaborations */}
              <article
                style={{
                  borderRadius: 18,
                  border: "1px solid #e5e7eb",
                  padding: 16,
                }}
              >
                <h2 style={{ fontSize: 18, fontWeight: 600 }}>
                  Brand Collaborations
                </h2>
                <p
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  Partnerships with brands and creators who want African
                  aesthetics woven into their collections or campaigns.
                </p>
                <ul
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  <li>• Co-branded capsules and limited editions</li>
                  <li>• Uniforms and staff looks with character</li>
                  <li>• Styled looks for shoots and media features</li>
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
                The goal is simple: premium feeling, story-rich pieces that are
                still accessible — so more people can wear and enjoy
                Africa-inspired design every day.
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
