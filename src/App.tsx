/// src/App.tsx
// src/App.tsx
import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Loader } from "./components/Loader";
import { HomePage } from "./pages/HomePage";
import { ServicesPage } from "./pages/ServicesPage";
import { PortfolioPage } from "./pages/PortfolioPage";
import { RealEstatePage } from "./pages/RealEstatePage"; // 👈 NEW
import { LogisticsPage } from "./pages/LogisticsPage"; // 
import { ResearchWritingPage } from "./pages/ResearchWritingPage"; // 👈 NEW
import { FashionPage } from "./pages/FashionPage";    
import { TechnologyPage } from "./pages/TechnologyPage";


const appStyle: React.CSSProperties = {
  fontFamily:
    "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  color: "#111827",
};

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <div style={appStyle}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/real-estate" element={<RealEstatePage />} /> {/* 👈 NEW */}
          <Route path="/logistics" element={<LogisticsPage />} /> {/* 👈 NEW */}
           <Route path="/research-writing" element={<ResearchWritingPage />} /> {/* NEW */}
  <Route path="/fashion" element={<FashionPage />} />      
<Route path="/technology" element={<TechnologyPage />} />

        </Routes>
      </BrowserRouter>
    </div>
  );
}
