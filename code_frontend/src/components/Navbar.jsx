 import React from "react";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">CodeGuard AI</div>

      <div className="navbar-menu">
        <a href="#">Dashboard</a>
        <a href="#">Help</a>
      </div>

      <div className="navbar-profile">A</div>
    </nav>
  );
}

export default Navbar;