import kabbadLogo from "../assets/kabbad-logo.webp";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  Lock,
  Recycle,
  Leaf,
  ArrowRight,
} from "lucide-react";
import VideoBackground from "../components/videobackground";
import "./auth.css";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("https://kabbad-backend.onrender.com/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          password: form.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      alert("Registration successful! Please login.");
      navigate("/login");
    } catch (err) {
      setError(err.message || "Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="video-page auth-page">
      <VideoBackground />

      <div className="video-page-content auth-page">
        <div className="auth-card register-card">
          <div className="auth-brand-panel">
            <div className="auth-brand">
              <div className="auth-logo">
               <img src={kabbadLogo}  /> 
              </div>
              <span>Kabbad</span>
            </div>

            <div className="auth-brand-content">
              <span className="auth-tagline">JOIN THE GREEN MOVEMENT</span>
              <h1>Be the Change.<br />Keep Earth Green.</h1>
              <p>
                Become part of a community that turns recyclable waste into
                valuable resources and makes sustainability a daily habit.
              </p>
            </div>

            <div className="auth-brand-footer">
              <Leaf size={18} />
              Together for a better planet.
            </div>
          </div>

          <div className="auth-form-panel register-form-panel">
            <div className="auth-mobile-logo">
              <Recycle size={24} />
              <span>KabbadSeva</span>
            </div>

            <div className="auth-heading">
              <span className="auth-small-heading">GET STARTED</span>
              <h2>Create your account</h2>
              <p>Join KabbadSeva and start making a difference.</p>
            </div>

            <form onSubmit={handleSubmit} className="auth-form">
              <label htmlFor="register-name">Full Name</label>
              <div className="auth-input-wrap">
                <User size={19} />
                <input
                  id="register-name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                />
              </div>

              <label htmlFor="register-email">Email Address</label>
              <div className="auth-input-wrap">
                <Mail size={19} />
                <input
                  id="register-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                />
              </div>

              <label htmlFor="register-phone">Phone Number</label>
              <div className="auth-input-wrap">
                <Phone size={19} />
                <input
                  id="register-phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  autoComplete="tel"
                  required
                />
              </div>

              <label htmlFor="register-password">Password</label>
              <div className="auth-input-wrap">
                <Lock size={19} />
                <input
                  id="register-password"
                  name="password"
                  type="password"
                  minLength="6"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  autoComplete="new-password"
                  required
                />
              </div>

              <label htmlFor="register-confirm-password">Confirm Password</label>
              <div className="auth-input-wrap">
                <Lock size={19} />
                <input
                  id="register-confirm-password"
                  name="confirmPassword"
                  type="password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  autoComplete="new-password"
                  required
                />
              </div>

              {error && <div className="auth-error">{error}</div>}

              <button type="submit" className="auth-submit" disabled={loading}>
                {loading ? "Creating Account..." : "Create Account"}
                {!loading && <ArrowRight size={19} />}
              </button>
            </form>

            <div className="auth-switch">
              Already have an account?
              <Link to="/login"> Login</Link>
            </div>

            <div className="auth-secure">
              <Lock size={14} />
              Your information is kept secure.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
