
import React from "react";
import { Leaf, Lightbulb, Recycle } from "lucide-react";

function UpcyclingGuides() {
  const guides = [
    {
      title: "Plastic Bottle Planter",
      material: "Used plastic bottles",
      difficulty: "Easy",
      steps: [
        "Clean an empty plastic bottle.",
        "Cut an opening carefully with adult supervision.",
        "Make drainage holes.",
        "Add soil and plant a small plant.",
      ],
    },
    {
      title: "Newspaper Storage Basket",
      material: "Old newspapers",
      difficulty: "Medium",
      steps: [
        "Cut newspapers into long strips.",
        "Roll the strips tightly.",
        "Weave them into a basket shape.",
        "Secure the ends with glue.",
      ],
    },
    {
      title: "Glass Jar Decoration",
      material: "Empty glass jars",
      difficulty: "Easy",
      steps: [
        "Wash and dry the glass jar.",
        "Decorate the outside with suitable materials.",
        "Add flowers or use it as a storage container.",
        "Avoid sharp or damaged glass.",
      ],
    },
    {
      title: "Cardboard Organizer",
      material: "Old cardboard boxes",
      difficulty: "Easy",
      steps: [
        "Collect clean cardboard.",
        "Cut it into suitable sections.",
        "Join the sections to create compartments.",
        "Decorate and reuse your organizer.",
      ],
    },
  ];

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Upcycling Guides</h1>
        <p>Turn everyday waste materials into useful creative products.</p>
      </div>

      <div style={gridStyle}>
        {guides.map((guide, index) => (
          <div key={index} style={cardStyle}>
            <Lightbulb size={30} color="#16834a" />
            <h2>{guide.title}</h2>
            <p><strong>Materials:</strong> {guide.material}</p>
            <p><strong>Difficulty:</strong> {guide.difficulty}</p>
            <h4>Steps to follow</h4>
            <ol style={{ paddingLeft: "20px" }}>
              {guide.steps.map((step, i) => (
                <li key={i} style={{ marginBottom: "8px" }}>{step}</li>
              ))}
            </ol>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "25px", padding: "22px", background: "#e8f5e9", borderRadius: "12px" }}>
        <Recycle size={28} color="#16834a" />
        <h2>Reuse Before You Throw Away</h2>
        <p>Creative reuse can reduce waste and help protect natural resources.</p>
        <Leaf color="#16834a" />
      </div>
    </div>
  );
}

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "18px",
  marginTop: "20px",
};

const cardStyle = {
  background: "#fff",
  color: "#000000",
  padding: "22px",
  border: "1px solid #e5e7eb",
  borderRadius: "12px",
};
export default UpcyclingGuides;
