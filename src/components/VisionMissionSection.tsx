import React from "react";

export const VisionMissionSection: React.FC = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-inner">
        <div
          className="about-banner"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop')",
          }}
        >
          <div className="about-banner-overlay" />
        </div>

        <h1 className="about-title">
          Building the Future,
          <br />
          Today
        </h1>

        <div style={{ marginBottom: 28 }}>
          <h2 className="about-block-title">Our Vision</h2>
          <p className="about-text">
            To be the global benchmark in diversified services, pioneering
            solutions that foster sustainable growth and create lasting value
            for our clients, partners, and communities.
          </p>
        </div>

        <div style={{ marginBottom: 28 }}>
          <h2 className="about-block-title">Our Mission</h2>
          <p className="about-text">
            To deliver excellence and innovation across all sectors by
            leveraging strategic insight, technology, and an unwavering
            commitment to integrity and client success.
          </p>
        </div>

        <div>
          <h2 className="about-block-title">Core Values</h2>
          <div className="about-values">
            <div className="about-value-item">
              <span className="about-value-icon">💡</span>
              <p className="about-value-text">
                <strong>Innovation</strong> — creating smarter, more effective
                solutions for a complex world.
              </p>
            </div>
            <div className="about-value-item">
              <span className="about-value-icon">🛡️</span>
              <p className="about-value-text">
                <strong>Integrity</strong> — upholding the highest ethical
                standards in every action.
              </p>
            </div>
            <div className="about-value-item">
              <span className="about-value-icon">📈</span>
              <p className="about-value-text">
                <strong>Impact</strong> — measuring success by the positive,
                lasting change we create.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
