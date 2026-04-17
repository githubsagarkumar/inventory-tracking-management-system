import React from "react";
import { NavLink } from "react-router-dom";

function Navbar({ onLogout }) {
  const navItems = [
    { to: "/dashboard", label: "Inventory Dashboard" },
    { to: "/low-stock", label: "Low Stock Alert" },
    { to: "/delete-product", label: "Delete Product By ID" },
    { to: "/inventory", label: "View Inventory" },
  ];

  return (
    <>
      <nav className="navbar navbar-expand-lg app-navbar px-3 py-2">
        <div className="container-fluid px-0">
          <NavLink to="/home" className="navbar-brand text-white fw-bold brand-link">
            Inventory Management
          </NavLink>
          <button className="btn btn-outline-light btn-sm ms-auto" onClick={onLogout}>
            Logout
          </button>
        </div>
      </nav>

      <nav className="navbar navbar-expand-lg sub-navbar px-3 py-2">
        <div className="container-fluid px-0">
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#inventorySubNavbar"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse show" id="inventorySubNavbar">
            <div className="navbar-nav gap-2 mx-auto">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `nav-link nav-pill ${isActive ? "active-nav-pill" : ""}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;