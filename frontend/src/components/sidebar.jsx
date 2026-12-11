
import React from "react";
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Recycle,
  Calculator,
  Users,
  MapPin,
  ScanLine,
  BookOpen,
  ShieldCheck,
  Leaf,
  UserCircle,
} from "lucide-react";

import kabbadsevaLogo from "../assests/kabbadseva-logo.webp";

const navigation = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Scrap Price Discovery", path: "/prices", icon: Recycle },
  { name: "Value Estimator", path: "/estimator", icon: Calculator },
  { name: "Collector Directory", path: "/collectors", icon: Users },
  { name: "Recycling Centers", path: "/centers", icon: MapPin },
  { name: "AI Waste Scanner", path: "/scanner", icon: ScanLine },
  { name: "Upcycling Guides", path: "/guides", icon: BookOpen },
  { name: "Safe Disposal", path: "/disposal", icon: ShieldCheck },
  { name: "My Eco Impact", path: "/eco-impact", icon: Leaf },
  { name: "My Profile", path: "/profile", icon: UserCircle },
];

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="brand">
        <div className="brand-icon">
          <img
            src={kabbadsevaLogo}
            alt="KabbadSeva Logo"
          />
        </div>

        <div>
          <h2>KabbadSeva</h2>
          <small>Smart Recycling Platform</small>
        </div>
      </div>

      <p className="nav-label">
        MAIN MENU
      </p>

      <nav>
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              to={item.path}
              key={item.path}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <Leaf size={20} />

        <p>
          Make every action count for a greener planet.
        </p>
      </div>

    </aside>
  );
}

export default Sidebar;
