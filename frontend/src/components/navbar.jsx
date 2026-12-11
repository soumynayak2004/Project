
import React from "react";
import { UserCircle, Bell } from "lucide-react";

function Navbar() {
  return (
    <header className="topbar">
      <div>
        <span className="mobile-brand">
          KabbadSeva
        </span>

        <p>
          Environmental Awareness & Recycling
        </p>
      </div>

      <div className="navbar-actions">
        <button className="notification-btn" aria-label="Notifications">
          <Bell size={20} />
        </button>

        <div className="user-avatar">
          <UserCircle size={22} />
        </div>
      </div>
    </header>
  );
}

export default Navbar;
