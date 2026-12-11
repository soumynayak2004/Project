
import React from "react";
import { Link } from "react-router-dom";
import {
  Recycle,
  Leaf,
  Users,
  MapPin,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

function Home() {
  const features = [
    {
      icon: <Recycle size={28} />,
      title: "Scrap Price Discovery",
      description: "Explore scrap materials and their estimated values.",
    },
    {
      icon: <Users size={28} />,
      title: "Collector Directory",
      description: "Find waste collectors and recycling services.",
    },
    {
      icon: <MapPin size={28} />,
      title: "Recycling Centers",
      description: "Discover recycling facilities in your area.",
    },
    {
      icon: <ShieldCheck size={28} />,
      title: "Safe Disposal",
      description: "Learn responsible ways to dispose of waste.",
    },
  ];

  return (
    <div className="page-content">
      <section
        style={{
          padding: "45px 30px",
          background: "#e8f5e9",
          borderRadius: "16px",
          textAlign: "center",
        }}
      >
        <Leaf size={45} color="#16834a" />

        <h1>Welcome to Kabbad 🌍</h1>

        <p>
          Transform waste into value and take a step towards
          a cleaner, greener and sustainable future.
        </p>

        <Link
          to="/dashboard"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            marginTop: "18px",
            padding: "12px 22px",
            background: "#16834a",
            color: "#fff",
            textDecoration: "none",
            borderRadius: "8px",
          }}
        >
          Explore Dashboard <ArrowRight size={18} />
        </Link>
      </section>

      <section style={{ marginTop: "35px" }}>
        <h2>What Kabbad Offers</h2>

        <p>
          Everything you need to manage waste responsibly and
          support recycling.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "18px",
            marginTop: "20px",
          }}
        >
          {features.map((feature, index) => (
            <div
              key={index}
              style={{
                background: "#fff",
                padding: "22px",
                borderRadius: "12px",
                border: "1px solid #e5e7eb",
              }}
            >
              <div style={{ color: "#16834a" }}>
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        style={{
          marginTop: "30px",
          padding: "25px",
          background: "#f0fdf4",
          borderRadius: "12px",
        }}
      >
        <h2>Join the Green Movement!</h2>

        <p>
          Reduce, reuse and recycle. Your small actions can make
          a big difference to our planet.
        </p>
      </section>
    </div>
  );
}

export default Home;
