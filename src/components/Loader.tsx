import React, { useEffect, useRef } from "react";

const overlayStyle: React.CSSProperties = {
  position: "fixed",
  inset: 0,
  backgroundColor: "#020617",
  color: "#f9fafb",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 9999,
};

const subtitleStyle: React.CSSProperties = {
  marginTop: 18,
  fontSize: 13,
  color: "#9ca3af",
};

const letterBaseStyle: React.CSSProperties = {
  backgroundImage: "linear-gradient(135deg, #facc15, #22c55e)",
  WebkitBackgroundClip: "text",
  color: "transparent",
  textShadow: "0 0 16px rgba(250, 204, 21, 0.35)",
};

export const Loader: React.FC = () => {
  const letters = ["B", "A", "T", "E", "S"];
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.4;
      audioRef.current.play().catch(() => {});
    }
  }, []);

  return (
    <div style={overlayStyle}>
      <div className="bates-logo-loader">
        {letters.map((ch, index) => (
          <span
            key={ch + index}
            className={`bates-hd-letter bates-hd-letter-${index}`}
            style={letterBaseStyle}
          >
            {ch}
          </span>
        ))}
      </div>
      <div className="bates-loader-bar" />
      <div style={subtitleStyle}>Preparing your Bates Holding experience…</div>
      <audio ref={audioRef} src="/sounds/bates-whoosh.mp3" />
    </div>
  );
};
