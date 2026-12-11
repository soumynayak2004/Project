
import React, { useEffect, useState } from "react";
import {
  Recycle,
  Leaf,
  Users,
  TrendingUp,
} from "lucide-react";

import StatCard from "../components/statcard";
import VideoBackground from "../components/videobackground";
import { getCurrentUser } from "../services/api";

function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      try {
        const response = await getCurrentUser();
        const currentUser = response.user || response;

        setUser(currentUser);
        localStorage.setItem("user", JSON.stringify(currentUser));
      } catch (err) {
        setError(err.message || "Unable to load dashboard");
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  const activities = [
    {
      title: "Paper Recycling",
      description: "Recycle old newspapers, books and cardboard.",
      icon: "📄",
    },
    {
      title: "Plastic Waste",
      description: "Separate and recycle plastic materials.",
      icon: "♻️",
    },
    {
      title: "E-Waste Disposal",
      description: "Dispose of old electronic items safely.",
      icon: "🔋",
    },
  ];

  return (
    <div className="video-page dashboard-page">
      <VideoBackground />

      <div className="video-page-content dashboard-content">
        <div className="welcome">
          <div>
            <p className="eyebrow">WELCOME TO KABBAD</p>

            <h1>
              Make Waste
              <br />
              Worth More.
            </h1>

            <p>
              Make a difference today. Every small recycling action
              helps create a cleaner planet.
            </p>

            {!loading && user && (
              <p className="dashboard-user">
                Welcome, {user.name || "Kabbad Member"}!
              </p>
            )}

            {loading && <p>Loading your account...</p>}
            {error && <p>{error}</p>}
          </div>

        </div>

        <h2 className="section-heading">Your Impact at a Glance</h2>

        <div className="stats-grid">
          <StatCard
            title="Total Waste Recycled"
            value="20"
            icon={<Recycle size={24} />}
          />

          <StatCard
            title="Eco Points Earned"
            value="900"
            icon={<Leaf size={24} />}
          />

          <StatCard
            title="Available Collectors"
            value="10"
            icon={<Users size={24} />}
          />

          <StatCard
            title="Environmental Progress"
            value="100"
            icon={<TrendingUp size={24} />}
          />
        </div>

        <h2 className="section-heading">Explore Recycling Activities</h2>

        <div className="explore-grid dashboard-activities">
          {activities.map((activity) => (
            <div className="explore-card" key={activity.title}>
              <span className="activity-icon">{activity.icon}</span>
              <div>
                <strong>{activity.title}</strong>
                <p>{activity.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="content-grid">
          <section className="panel">
            <h2>Your Green Journey 🌍</h2>
            <p>
              Keep recycling, discover nearby collectors and learn
              how to dispose of waste responsibly.
            </p>

            <div className="journey-item">
              <span>🎯</span>
              <div>
                <strong>Monthly Recycling Goal</strong>
                <p>Tracking will appear here.</p>
              </div>
            </div>

            <div className="journey-progress">
              <div />
            </div>
          </section>

          <section className="panel">
            <h2>Keep Going!</h2>
            <p>
              Every item you recycle helps reduce waste and protect
              our environment.
            </p>

            <div className="journey-item">
              <span>🌱</span>
              <div>
                <strong>Small Actions, Big Impact</strong>
                <p>Continue your journey towards a greener planet.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
