
import React, { useState } from "react";
import { ScanLine, Recycle, Leaf, AlertTriangle } from "lucide-react";

function WasteScanner() {
  const [material, setMaterial] = useState("");
  const [result, setResult] = useState(null);

  const wasteInfo = {
    Plastic: {
      category: "Dry Recyclable Waste",
      disposal: "Clean and dry the plastic before sending it to an appropriate recycling facility.",
      tip: "Reuse containers where safe and possible.",
    },
    Paper: {
      category: "Dry Recyclable Waste",
      disposal: "Keep paper clean and dry, then send it for paper recycling.",
      tip: "Reuse paper before recycling.",
    },
    Metal: {
      category: "Recyclable Metal Waste",
      disposal: "Separate metal items and take them to an appropriate scrap collection center.",
      tip: "Keep sharp metal edges safely contained.",
    },
    Glass: {
      category: "Recyclable Glass Waste",
      disposal: "Separate glass carefully and use an appropriate glass collection facility.",
      tip: "Never handle broken glass without suitable protection.",
    },
    E_Waste: {
      category: "Electronic Waste",
      disposal: "Take electronic items to an authorized e-waste collection facility.",
      tip: "Do not place batteries or electronics in regular waste bins.",
    },
    Organic: {
      category: "Biodegradable Waste",
      disposal: "Separate food and garden waste for suitable composting.",
      tip: "Keep organic waste separate from dry recyclables.",
    },
  };

  const handleScan = (e) => {
    e.preventDefault();

    if (!material) {
      alert("Please select a waste material.");
      return;
    }

    setResult(wasteInfo[material]);
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>AI Waste Scanner</h1>
        <p>Identify a waste category and learn how to dispose of it.</p>
      </div>
<div style={{
  maxWidth: "600px",
  background: "#fff",
  color: "#000000",
  padding: "25px",
  borderRadius: "12px",
  border: "1px solid #e5e7eb",
  marginTop: "25px"
}}>
<ScanLine size={40} color="#16834a" />

        <h2>Waste Material Identification</h2>
        <p>Select a material to see its suggested waste category and disposal guidance.</p>

        <form onSubmit={handleScan}>
          <label>Select Waste Material</label>

          <select
            value={material}
            onChange={(e) => {
              setMaterial(e.target.value);
              setResult(null);
            }}
            style={inputStyle}
          >
            <option value="">Choose a material</option>
            <option value="Plastic">Plastic</option>
            <option value="Paper">Paper</option>
            <option value="Metal">Metal</option>
            <option value="Glass">Glass</option>
            <option value="E_Waste">Electronic Waste</option>
            <option value="Organic">Organic Waste</option>
          </select>

          <button type="submit" style={buttonStyle}>
            Identify Waste
          </button>
        </form>

        {result && (
         <div style={{
  marginTop: "25px",
  padding: "20px",
  background: "#e8f5e9",
  color: "#000000",
  borderRadius: "10px"
}}>
            <Leaf size={28} color="#16834a" />
            <h2>Identification Result</h2>
            <p><strong>Category:</strong> {result.category}</p>
            <p><strong>Disposal Guidance:</strong> {result.disposal}</p>
            <p><strong>Eco Tip:</strong> {result.tip}</p>
          </div>
        )}

        <div style={{ marginTop: "20px", display: "flex", gap: "10px", alignItems: "center" }}>
          <AlertTriangle size={20} color="#d97706" />
          <p style={{ fontSize: "13px" }}>
            This is a rule-based demonstration, not actual AI image recognition.
            Always follow local waste disposal guidance.
          </p>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  display: "block",
  width: "100%",
  padding: "12px",
  margin: "10px 0 18px",
  border: "1px solid #ddd",
  borderRadius: "8px",
};

const buttonStyle = {
  padding: "12px 20px",
  background: "#16834a",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

export default WasteScanner;
