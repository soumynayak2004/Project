
import React, { useState } from "react";
import { MapPin, Recycle, Phone, X, Copy, Check } from "lucide-react";
import VideoBackground from "../components/videobackground";


function RecyclingCenters() {
  const [search, setSearch] = useState("");
  const [selectedCenter, setSelectedCenter] = useState(null);
  const [copied, setCopied] = useState(false);

  const centers = [
    { id: 1, name: "Green Earth Recycling Center", location: "Whitefield, Bengaluru", materials: "Plastic, Paper, Metal", phone: "9876543210" },
    { id: 2, name: "Eco Waste Collection Center", location: "Electronic City, Bengaluru", materials: "Electronic Waste, Batteries", phone: "9876543211" },
    { id: 3, name: "City Scrap Recycling Center", location: "Jayanagar, Bengaluru", materials: "Paper, Cardboard, Plastic", phone: "9876543212" },
    { id: 4, name: "Clean Planet Recycling", location: "Indiranagar, Bengaluru", materials: "Metal, Glass, Plastic", phone: "9876543213" },
    { id: 5, name: "Green Future Waste Center", location: "Koramangala, Bengaluru", materials: "Paper, Plastic, Cardboard", phone: "9876543214" },
    { id: 6, name: "Eco Friendly Recycling Hub", location: "Marathahalli, Bengaluru", materials: "Metal, Plastic, Glass", phone: "9876543215" },
    { id: 7, name: "Bengaluru Scrap Recovery Center", location: "Rajajinagar, Bengaluru", materials: "Iron, Copper, Aluminium", phone: "9876543216" },
    { id: 8, name: "Green City E-Waste Center", location: "HSR Layout, Bengaluru", materials: "Electronic Waste, Batteries", phone: "9876543217" },
    { id: 9, name: "Nature Care Recycling Point", location: "Malleshwaram, Bengaluru", materials: "Paper, Glass, Plastic", phone: "9876543218" },
    { id: 10, name: "Smart Waste Management Center", location: "BTM Layout, Bengaluru", materials: "All Common Recyclables", phone: "9876543219" },
  ];

  const filtered = centers.filter((center) =>
    `${center.name} ${center.location} ${center.materials}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  async function copyNumber() {
    if (!selectedCenter) return;

    try {
      await navigator.clipboard.writeText(selectedCenter.phone);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this phone number:", selectedCenter.phone);
    }
  }

  function openContact(center) {
    setSelectedCenter(center);
    setCopied(false);
  }

  return (
    <div className="video-page">
      <VideoBackground />

      <div className="video-page-content page-content">
        <div className="page-header">
          <h1>Recycling Centers</h1>
          <p>Explore recycling facilities and waste collection locations.</p>
        </div>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by center, location or material..."
          style={inputStyle}
        />

        <p style={{ color: "white", marginBottom: "15px" }}>
          Showing {filtered.length} of {centers.length} centers
        </p>

        <div style={gridStyle}>
          {filtered.map((center) => (
            <div key={center.id} className="center-card" style={cardStyle}>
              <Recycle size={30} color="#16834a" />

              <h3>{center.name}</h3>

              <p>
                <MapPin size={16} /> {center.location}
              </p>

              <p>
                <strong>Materials:</strong> {center.materials}
              </p>

              <p>
                <Phone size={16} /> {center.phone}
              </p>

              <button
                type="button"
                onClick={() => openContact(center)}
                style={linkStyle}
              >
                <Phone size={16} />
                Contact Center
              </button>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p style={{ color: "white" }}>No recycling centers found.</p>
        )}

        {selectedCenter && (
          <div
            style={overlayStyle}
            onClick={() => setSelectedCenter(null)}
          >
            <div
              style={modalStyle}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedCenter(null)}
                style={closeButtonStyle}
                aria-label="Close"
              >
                <X size={22} />
              </button>

              <div style={iconCircleStyle}>
                <Phone size={28} color="#16834a" />
              </div>

              <h2 style={{ marginBottom: "8px" }}>Contact Center</h2>

              <h3 style={{ color: "#16834a", margin: "8px 0" }}>
                {selectedCenter.name}
              </h3>

              <p style={{ color: "#666" }}>
                {selectedCenter.location}
              </p>

              <div style={numberBoxStyle}>
                <Phone size={20} color="#16834a" />
                <strong>{selectedCenter.phone}</strong>
              </div>

              <button
                type="button"
                onClick={copyNumber}
                style={copyButtonStyle}
              >
                {copied ? <Check size={18} /> : <Copy size={18} />}
                {copied ? "Number Copied!" : "Copy Number"}
              </button>

              <button
                type="button"
                onClick={() => setSelectedCenter(null)}
                style={cancelButtonStyle}
              >
                Close
              </button>
            </div>
          </div>
        )}

        <p style={{ color: "#ddd", fontSize: "12px", marginTop: "20px" }}>
          Demo center listings. Verify actual locations and contact details
          before using these listings for real waste deliveries.
        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  maxWidth: "450px",
  padding: "12px",
  margin: "20px 0",
  border: "1px solid #ddd",
  borderRadius: "8px",
  boxSizing: "border-box",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
  gap: "18px",
};

const cardStyle = {
  background: "#fff",
  padding: "22px",
  borderRadius: "12px",
  border: "1px solid #e5e7eb",
};

const linkStyle = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
  padding: "10px 16px",
  background: "#16834a",
  color: "#fff",
  border: "none",
  borderRadius: "7px",
  cursor: "pointer",
  marginTop: "8px",
  fontSize: "14px",
};

const overlayStyle = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.65)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "20px",
  zIndex: 2000,
};

const modalStyle = {
  position: "relative",
  background: "#fff",
  width: "100%",
  maxWidth: "400px",
  padding: "30px",
  borderRadius: "16px",
  textAlign: "center",
  boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
};

const closeButtonStyle = {
  position: "absolute",
  top: "12px",
  right: "12px",
  border: "none",
  background: "transparent",
  cursor: "pointer",
};

const iconCircleStyle = {
  width: "60px",
  height: "60px",
  borderRadius: "50%",
  background: "#e8f5ed",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  margin: "0 auto 15px",
};

const numberBoxStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "12px",
  padding: "15px",
  background: "#f3f8f4",
  borderRadius: "10px",
  margin: "20px 0",
  fontSize: "20px",
};

const copyButtonStyle = {
  width: "100%",
  padding: "12px",
  background: "#16834a",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
  fontSize: "15px",
};

const cancelButtonStyle = {
  width: "100%",
  padding: "11px",
  marginTop: "10px",
  background: "#f1f1f1",
  color: "#333",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

export default RecyclingCenters;
