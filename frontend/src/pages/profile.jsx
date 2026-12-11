
import React, { useEffect, useState } from "react";
import { UserCircle, Save } from "lucide-react";
import VideoBackground from "../components/videobackground";
import "./auth.css";

function Profile() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          throw new Error("Please login again.");
        }

        const response = await fetch(
          "https://kabbad-backend.onrender.com/api/auth/me",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load profile");
        }

        const user = data.user;

        setProfile({
          name: user.name || "",
          email: user.email || "",
          phone: user.phone || "",
          location: user.location || "",
        });

        localStorage.setItem("user", JSON.stringify(user));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");
    setSaving(true);

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Please login again.");
      }

      const response = await fetch(
        "https://kabbad-backend.onrender.com/api/auth/me",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(profile),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Profile update failed");
      }

      setProfile({
        name: data.user.name || "",
        email: data.user.email || "",
        phone: data.user.phone || "",
        location: data.user.location || "",
      });

      localStorage.setItem("user", JSON.stringify(data.user));

      setMessage("Profile updated successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="video-page">
      <VideoBackground />

      <div className="video-page-content page-content">
        {loading ? (
          <p style={{ color: "white" }}>Loading your profile...</p>
        ) : (
          <>
            <div className="page-header">
              <h1>My Profile</h1>
              <p>View and update your account information.</p>
            </div>

            <div
              className="profile-card"
              style={{
                maxWidth: "650px",
                padding: "25px",
                borderRadius: "12px",
                border: "1px solid #e5e7eb",
                marginTop: "20px",
              }}
            >
              <div style={{ textAlign: "center", marginBottom: "25px" }}>
                <UserCircle size={75} color="#16834a" />
                <h2>{profile.name}</h2>
                <p>Kabbad Member</p>
              </div>

              <form onSubmit={handleSubmit}>
                <label>Full Name</label>
                <input
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  required
                  style={inputStyle}
                />

                <label>Email Address</label>
                <input
                  name="email"
                  type="email"
                  value={profile.email}
                  onChange={handleChange}
                  required
                  style={inputStyle}
                />

                <label>Phone Number</label>
                <input
                  name="phone"
                  value={profile.phone}
                  onChange={handleChange}
                  required
                  placeholder="Enter phone number"
                  style={inputStyle}
                />

                <label>Location</label>
                <input
                  name="location"
                  value={profile.location}
                  onChange={handleChange}
                  placeholder="Enter your location"
                  style={inputStyle}
                />

                {error && (
                  <p style={{ color: "red", marginBottom: "15px" }}>
                    {error}
                  </p>
                )}

                {message && (
                  <p style={{ color: "green", marginBottom: "15px" }}>
                    {message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={saving}
                  style={{
                    ...buttonStyle,
                    opacity: saving ? 0.7 : 1,
                    cursor: saving ? "not-allowed" : "pointer",
                  }}
                >
                  <Save size={18} />
                  {saving ? "Saving..." : "Save Profile"}
                </button>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const inputStyle = {
  display: "block",
  width: "100%",
  padding: "12px",
  margin: "8px 0 18px",
  border: "1px solid #ddd",
  borderRadius: "8px",
  boxSizing: "border-box",
};

const buttonStyle = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  padding: "12px 20px",
  background: "#16834a",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

export default Profile;
