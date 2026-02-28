// src/pages/ResearchWritingPage.tsx
import React from "react";
import { Header } from "../components/Header";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";

export const ResearchWritingPage: React.FC = () => {
  return (
    <>
      <Header />
      <main>
        <div style={{ height: 64 }} /> {/* space under fixed header */}

        {/* Hero */}
        <section className="section-light">
          <div className="section-inner">
            <h1 style={{ fontSize: 28, fontWeight: 700 }}>
              Research & Academic Writing Services
            </h1>
            <p
              style={{
                marginTop: 8,
                fontSize: 14,
                color: "#4b5563",
                maxWidth: 650,
              }}
            >
              Bates Holding supports students, professionals, and organizations
              with clear, structured academic and strategic work — from
              coursework and assessments to dissertations, theses, and full
              strategic studies.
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
              {/* Academic Research & Writing */}
              <article
                style={{
                  borderRadius: 18,
                  border: "1px solid #e5e7eb",
                  padding: 16,
                }}
              >
                <h2 style={{ fontSize: 18, fontWeight: 600 }}>
                  Academic Research & Writing
                </h2>
                <p
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  End-to-end support for academic papers and reports that need
                  to be clear, well-structured, and grounded in credible
                  sources.
                </p>
                <ul
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  <li>• Essays, term papers, and research reports</li>
                  <li>• Policy briefs and technical summaries</li>
                  <li>• Literature reviews and annotated bibliographies</li>
                </ul>
              </article>

              {/* Assessments */}
              <article
                style={{
                  borderRadius: 18,
                  border: "1px solid #e5e7eb",
                  padding: 16,
                }}
              >
                <h2 style={{ fontSize: 18, fontWeight: 600 }}>
                  Assessments & Reviews
                </h2>
                <p
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  Structured feedback to help you strengthen clarity, logic, and
                  presentation before submission.
                </p>
                <ul
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  <li>• Detailed review of drafts and outlines</li>
                  <li>• Comments on argument flow and structure</li>
                  <li>• Clarity, coherence, and formatting checks</li>
                </ul>
              </article>

              {/* Dissertations & Theses */}
              <article
                style={{
                  borderRadius: 18,
                  border: "1px solid #e5e7eb",
                  padding: 16,
                }}
              >
                <h2 style={{ fontSize: 18, fontWeight: 600 }}>
                  Dissertations & Theses Support
                </h2>
                <p
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  Support across the full lifecycle of major academic projects,
                  while you remain the author of the work.
                </p>
                <ul
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  <li>• Topic refinement and research questions</li>
                  <li>• Proposal structure and chapter outline</li>
                  <li>• Draft review, editing, and presentation polish</li>
                </ul>
              </article>

              {/* Strategic Studies & Reports */}
              <article
                style={{
                  borderRadius: 18,
                  border: "1px solid #e5e7eb",
                  padding: 16,
                }}
              >
                <h2 style={{ fontSize: 18, fontWeight: 600 }}>
                  Strategic Studies & Reports
                </h2>
                <p
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  Research-backed documents that support decision-making for
                  organizations and teams.
                </p>
                <ul
                  style={{
                    marginTop: 8,
                    fontSize: 14,
                    color: "#4b5563",
                  }}
                >
                  <li>• Sector and market studies</li>
                  <li>• Strategy documents and white papers</li>
                  <li>• Slide decks and executive-ready summaries</li>
                </ul>
              </article>
            </div>

            <div
              style={{
                marginTop: 32,
                fontSize: 13,
                color: "#6b7280",
                maxWidth: 720,
              }}
            >
              <p>
                We focus on structure, clarity, and research quality. You remain
                responsible for originality, authorship, and compliance with
                your institution&apos;s academic integrity policies.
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
