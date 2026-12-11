
import React, { useState } from "react";
import { Recycle, Search } from "lucide-react";

function ScrapPrices() {
  const [search, setSearch] = useState("");

  const prices = [
    { material: "Newspaper", price: 12, unit: "kg", category: "Paper" },
    { material: "Cardboard", price: 8, unit: "kg", category: "Paper" },
    { material: "Plastic", price: 10, unit: "kg", category: "Plastic" },
    { material: "Iron Scrap", price: 28, unit: "kg", category: "Metal" },
    { material: "Aluminium", price: 100, unit: "kg", category: "Metal" },
    { material: "Copper", price: 450, unit: "kg", category: "Metal" },
    { material: "Glass Bottles", price: 3, unit: "kg", category: "Glass" },
  ];

  const filtered = prices.filter((item) =>
    `${item.material} ${item.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Scrap Price Discovery</h1>
        <p>Explore indicative prices of recyclable materials.</p>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "10px", maxWidth: "450px", margin: "20px 0" }}>
        <Search size={20} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search scrap material..."
          style={{ ...inputStyle, margin: 0 }}
        />
      </div>

      <div style={gridStyle}>
        {filtered.map((item, index) => (
          <div key={index} style={cardStyle}>
            <Recycle size={28} color="#16834a" />
            <h3>{item.material}</h3>
            <p>{item.category}</p>
            <h2 style={{ color: "#000000" }}>₹{item.price} / {item.unit}</h2>
          </div>
        ))}
      </div>

      {filtered.length === 0 && <p>No materials found.</p>}

      <p style={{ marginTop: "22px", color: "white", fontSize: "13px" }}>
        Note: These are demonstration prices only, not live market rates.
        Actual scrap prices vary by location, quality and buyer.
      </p>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  border: "1px solid #ddd",
  borderRadius: "8px",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "18px",
};

const cardStyle = {
  background: "#fff",
  color: "#000000",
  padding: "22px",
  border: "1px solid #e5e7eb",
  borderRadius: "12px",
};
export default ScrapPrices;
