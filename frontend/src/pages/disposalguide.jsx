
import React from "react";
import {
  Recycle,
  Battery,
  Smartphone,
  Trash2,
  Leaf,
  AlertTriangle,
} from "lucide-react";

function DisposalGuide() {
  const guides = [
    {
      title: "Plastic Waste",
      icon: <Recycle size={28} />,
      description:
        "Separate plastic bottles, containers and packaging from other waste.",
      steps: [
        "Clean and dry plastic containers.",
        "Separate recyclable plastics.",
        "Send them to an authorized recycling center.",
      ],
    },
    {
      title: "Electronic Waste",
      icon: <Smartphone size={28} />,
      description:
        "Old phones, computers and electronic devices require special disposal.",
      steps: [
        "Remove personal data from devices.",
        "Do not throw electronics into regular bins.",
        "Give them to an authorized e-waste collection center.",
      ],
    },
    {
      title: "Battery Waste",
      icon: <Battery size={28} />,
      description:
        "Batteries may contain harmful chemicals and should be handled carefully.",
      steps: [
        "Keep used batteries separate.",
        "Avoid damaging or opening batteries.",
        "Take them to an approved battery collection point.",
      ],
    },
    {
      title: "Paper Waste",
      icon: <Leaf size={28} />,
      description:
        "Paper and cardboard can often be reused or recycled.",
      steps: [
        "Keep paper clean and dry.",
        "Separate paper from food waste.",
        "Bundle newspapers and cardboard for collection.",
      ],
    },
  ];

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <h1>Safe Waste Disposal Guide</h1>
          <p>
            Learn how to separate, handle and dispose of different
            types of waste responsibly.
          </p>
        </div>
      </div>

      <div
        style={{
          background: "#fff4e5",
          padding: "16px",
          borderRadius: "10px",
          margin: "20px 0",
          display: "flex",
          gap: "12px",
          alignItems: "center",
        }}
      >
        <AlertTriangle color="#d97706" size={26} />
        <p>
          Never mix hazardous waste, batteries or electronic waste
          with regular household garbage.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "20px",
        }}
      >
        {guides.map((guide, index) => (
          <div
            key={index}
            style={{
              background: "#fff",
              padding: "22px",
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
            }}
          >
            <div style={{ color: "#16834a" }}>{guide.icon}</div>

            <h3>{guide.title}</h3>
            <p>{guide.description}</p>

            <h4>Disposal Steps</h4>

            <ul style={{ paddingLeft: "20px" }}>
              {guide.steps.map((step, stepIndex) => (
                <li key={stepIndex} style={{ marginBottom: "8px" }}>
                  {step}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: "25px",
          padding: "20px",
          background: "#e8f5e9",
          borderRadius: "12px",
        }}
      >
        <Trash2 size={25} color="#16834a" />
        <h3>Remember the 3 Rs</h3>
        <p>
          Reduce waste, Reuse useful materials and Recycle whenever
          possible.
        </p>
      </div>
    </div>
  );
}

export default DisposalGuide;
