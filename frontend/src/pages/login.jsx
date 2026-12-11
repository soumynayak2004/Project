import kabbadLogo from "../assets/kabbad-logo.webp";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Lock, Mail, Leaf, Recycle, ArrowRight } from "lucide-react";
import VideoBackground from "../components/videobackground";
import "./auth.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("https://kabbad-backend.onrender.com/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      if (!data.token) {
        throw new Error("Login response did not contain an authentication token.");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user || {}));

      navigate("/dashboard", { replace: true });
    } catch (err) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setError(err.message || "Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="video-page auth-page">
      <VideoBackground />

      <div className="video-page-content auth-page">
        <div className="auth-card login-card">
          <div className="auth-brand-panel">
            <div className="auth-brand">
              <div className="auth-logo">
               <img src={kabbadLogo}  />
              </div>
              <span>Kabbad</span>
            </div>

            <div className="auth-brand-content">
              <span className="auth-tagline">A GREENER TOMORROW STARTS TODAY</span>
              <h1>Make Waste<br />Worth More.</h1>
              <p>
                Give your waste a second life. Join us in building a cleaner,
                greener and more sustainable world.
              </p>
            </div>

            <div className="auth-brand-footer">
              <Leaf size={18} />
              Small actions. Big impact.
            </div>
          </div>

          <div className="auth-form-panel">
            <div className="auth-mobile-logo">
             <img src={kabbadLogo}  />
              <span>KabbadSeva</span>
            </div>

            <div className="auth-heading">
              <span className="auth-small-heading">WELCOME BACK</span>
              <h2>Login to your account</h2>
              <p>Continue your journey towards a cleaner planet.</p>
            </div>

            <form onSubmit={handleSubmit} className="auth-form">
              <label htmlFor="login-email">Email Address</label>
              <div className="auth-input-wrap">
                <Mail size={19} />
                <input
                  id="login-email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>

              <label htmlFor="login-password">Password</label>
              <div className="auth-input-wrap">
                <Lock size={19} />
                <input
                  id="login-password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />
              </div>

              {error && <div className="auth-error">{error}</div>}

              <button type="submit" className="auth-submit" disabled={loading}>
                {loading ? "Logging in..." : "Login to Account"}
                {!loading && <ArrowRight size={19} />}
              </button>
            </form>

            <div className="auth-switch">
              Don't have an account?
              <Link to="/register"> Create Account</Link>
            </div>

            <div className="auth-secure">
              <Lock size={14} />
              Your account and information are protected.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
