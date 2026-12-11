
import "./app.css";
import { useState } from "react";

import {
  Routes,
  Route,
  Navigate,
  NavLink,
  Outlet,
  useNavigate,
} from "react-router-dom";

import {
  LayoutDashboard,
  Recycle,
  Calculator,
  MapPin,
  ScanLine,
  BookOpen,
  ShieldCheck,
  Leaf,
  UserCircle,
  LogOut,
  Menu,
  X,
} from "lucide-react";

import kabbadLogo from "./assets/kabbad-logo.webp";

// Pages
import Dashboard from "./pages/dashboard";
import DisposalGuide from "./pages/disposalguide";
import EcoTracker from "./pages/ecotracker";
import Home from "./pages/home";
import Login from "./pages/login";
import Profile from "./pages/profile";
import RecyclingCenters from "./pages/recyclingcenters";
import Register from "./pages/register";
import ScrapPrices from "./pages/scrapprices";
import UpcyclingGuides from "./pages/upcyclingguides";
import ValueEstimator from "./pages/valueestimator";
import WasteScanner from "./pages/wastescanner";

// Sidebar navigation
const navigation = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Scrap Price Discovery", path: "/prices", icon: Recycle },
  { name: "Value Estimator", path: "/estimator", icon: Calculator },
  { name: "Recycling Centers", path: "/centers", icon: MapPin },
  { name: "AI Waste Scanner", path: "/scanner", icon: ScanLine },
  { name: "Upcycling Guides", path: "/guides", icon: BookOpen },
  { name: "Safe Disposal", path: "/disposal", icon: ShieldCheck },
  { name: "My Eco Impact", path: "/eco-impact", icon: Leaf },
  { name: "My Profile", path: "/profile", icon: UserCircle },
];

function getSavedUser() {
  try {
    return JSON.parse(localStorage.getItem("user") || "{}");
  } catch {
    return {};
  }
}

function RequireAuth() {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

function CustomerLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigate = useNavigate();
  const user = getSavedUser();

  const initial = user.name
    ? user.name.charAt(0).toUpperCase()
    : "U";

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setMenuOpen(false);
    setSidebarOpen(false);

    navigate("/login", { replace: true });
  }

  function closeSidebar() {
    setSidebarOpen(false);
  }

  return (
    <div className="app-layout">

      {/* Desktop sidebar reveal trigger */}
      <button
        type="button"
        className="sidebar-edge-trigger"
        aria-label="Show navigation menu"
        onMouseEnter={() => setSidebarOpen(true)}
        onFocus={() => setSidebarOpen(true)}
        onClick={() => setSidebarOpen((open) => !open)}
      />

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <button
          type="button"
          className="mobile-sidebar-overlay"
          aria-label="Close navigation menu"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={"sidebar " + (sidebarOpen ? "sidebar-open" : "")}
        onMouseEnter={() => {
          if (window.innerWidth > 768) {
            setSidebarOpen(true);
          }
        }}
        onMouseLeave={() => {
          if (window.innerWidth > 768) {
            setSidebarOpen(false);
          }
        }}
      >
        <div className="brand">
          <div className="brand-icon">
            <img src={kabbadLogo} alt="Kabbad Logo" />
          </div>

          <div>
            <h2>Kabbad</h2>
            <small>Smart Recycling Platform</small>
          </div>
        </div>

        <p className="nav-label">MAIN MENU</p>

        <nav>
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                to={item.path}
                key={item.path}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}

          <button
            type="button"
            onClick={handleLogout}
            className="nav-link"
            style={{
              width: "100%",
              border: "none",
              background: "transparent",
              cursor: "pointer",
              textAlign: "left",
              font: "inherit",
            }}
          >
            <LogOut size={19} />
            <span>Logout</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <Leaf size={20} />
          <p>Make every action count for a greener planet.</p>
        </div>
      </aside>

      {/* Main content */}
      <main className="main-area">
        <header className="topbar">
          <div>
            <span className="mobile-brand">Kabbad</span>
            <p>Environmental Awareness & Recycling</p>
          </div>

          <div className="topbar-actions">

            {/* Mobile hamburger menu */}
            <button
              type="button"
              className="mobile-menu-button"
              aria-label={sidebarOpen ? "Close menu" : "Open menu"}
              aria-expanded={sidebarOpen}
              onClick={() => setSidebarOpen((open) => !open)}
            >
              {sidebarOpen ? <X size={25} /> : <Menu size={25} />}
            </button>

            {/* Profile dropdown */}
            <div style={{ position: "relative" }}>
              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-label="Open profile menu"
                aria-expanded={menuOpen}
                style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "50%",
                  border: "none",
                  background: "#f5e8d5",
                  color: "#a00020",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                {initial}
              </button>

              {menuOpen && (
                <div
                  style={{
                    position: "absolute",
                    right: 0,
                    top: "50px",
                    width: "180px",
                    background: "white",
                    borderRadius: "8px",
                    padding: "10px",
                    boxShadow: "0 5px 20px rgba(0,0,0,0.2)",
                    zIndex: 1300,
                  }}
                >
                  <p
                    style={{
                      padding: "5px 10px",
                      fontSize: "13px",
                    }}
                  >
                    {user.name || "User"}
                  </p>

                  <NavLink
                    to="/profile"
                    onClick={() => setMenuOpen(false)}
                    style={menuItemStyle}
                  >
                    <UserCircle size={17} />
                    My Profile
                  </NavLink>

                  <button
                    type="button"
                    onClick={handleLogout}
                    style={{
                      ...menuItemStyle,
                      width: "100%",
                      border: "none",
                      background: "white",
                      cursor: "pointer",
                    }}
                  >
                    <LogOut size={17} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

const menuItemStyle = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  padding: "10px",
  textDecoration: "none",
  color: "#333",
  fontSize: "14px",
};

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<RequireAuth />}>
        <Route element={<CustomerLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/home" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/centers" element={<RecyclingCenters />} />
          <Route path="/prices" element={<ScrapPrices />} />
          <Route path="/estimator" element={<ValueEstimator />} />
          <Route path="/scanner" element={<WasteScanner />} />
          <Route path="/guides" element={<UpcyclingGuides />} />
          <Route path="/disposal" element={<DisposalGuide />} />
          <Route path="/eco-impact" element={<EcoTracker />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
