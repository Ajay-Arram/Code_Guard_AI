import React from "react";
import "../styles/Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <ul className="sidebar-menu">
        <li>Dashboard</li>
        <li>Code Analysis</li>
        <li>Analysis History</li>
        <li>Settings</li>
      </ul>
    </aside>
  );
}

export default Sidebar;