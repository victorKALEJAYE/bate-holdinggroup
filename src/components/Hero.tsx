// src/components/Hero.tsx
import React from "react";

const sectionStyle: React.CSSProperties = {
  paddingTop: 80 + 48, // header 64px + extra
  paddingBottom: 80,
  paddingLeft: 16,
  paddingRight: 16,
  background: "linear-gradient(to bottom, #ecfdf5, #ffffff)",
};

const innerStyle: React.CSSProperties = {
  maxWidth: 1100,
  margin: "0 auto",
  display: "grid",
  gridTemplateColumns: "1.2fr 1fr",
  gap: 40,
  alignItems: "center",
};

const h1Style: React.CSSProperties = {
  fontSize: 36,
  fontWeight: 600,
  lineHeight: 1.15,
};

const highlightStyle: React.CSSProperties = {
  color: "#047857",
};

const pStyle: React.CSSProperties = {
  marginTop: 16,
  fontSize: 15,
  color: "#555",
};

const buttonRowStyle: React.CSSProperties = {
  marginTop: 24,
  display: "flex",
  gap: 12,
  flexWrap: "wrap",
};

const primaryBtn: React.CSSProperties = {
  backgroundColor: "#047857",
  color: "#fff",
  borderRadius: 999,
  padding: "10px 20px",
  border: "none",
  fontSize: 14,
  cursor: "pointer",
  textDecoration: "none",
};

const secondaryBtn: React.CSSProperties = {
  borderRadius: 999,
  padding: "10px 20px",
  border: "1px solid #ddd",
  fontSize: 14,
  cursor: "pointer",
  textDecoration: "none",
  color: "#444",
  backgroundColor: "#fff",
};

const imageBox: React.CSSProperties = {
  width: "100%",
  borderRadius: 24,
  border: "1px solid #e5e7eb",
  overflow: "hidden",
  height: 260,
  display: "flex",
};

const leftImg: React.CSSProperties = {
  flex: 1,
  backgroundImage:
    "url('https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=1200&auto=format&fit=crop')",
  backgroundSize: "cover",
  backgroundPosition: "center",
};

const rightColumn: React.CSSProperties = {
  flex: 1,
  display: "flex",
  flexDirection: "column",
};

const topImg: React.CSSProperties = {
  flex: 1,
  backgroundImage:
    "url('https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?q=80&w=1200&auto=format&fit=crop')",
  backgroundSize: "cover",
  backgroundPosition: "center",
};

const bottomImg: React.CSSProperties = {
  flex: 1,
  backgroundImage:
    "url('https://images.unsplash.com/photo-1520975922284-9bcd70d4b5c5?q=80&w=1200&auto=format&fit=crop')",
  backgroundSize: "cover",
  backgroundPosition: "center",
};

export const Hero: React.FC = () => {
  return (
    <section id="home" style={sectionStyle}>
      <div style={innerStyle}>
        <div>
          <h1 style={h1Style}>
            Building the Future{" "}
            <span style={highlightStyle}>Across Industries</span>
          </h1>
          <p style={pStyle}>
            Bates Holding blends strategy, creativity, and technology to deliver
            results in real estate, research &amp; academic writing, technology,
            fashion, and logistics.
          </p>
          <div style={buttonRowStyle}>
            <a href="#services" style={primaryBtn}>Explore Services</a>
            <a href="#about" style={secondaryBtn}>About Us</a>
          </div>
        </div>

        <div>
          <div style={imageBox}>
            <div style={leftImg} />
            <div style={rightColumn}>
              <div style={topImg} />
              <div style={bottomImg} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
