import { Link, Outlet } from "react-router-dom";
import React from "react";

export default function Dashboardlayout() {
  return (
    <div>
      <h1>Dashboard</h1>
      <nav style={{ display: "flex", gap: "20px" }}> 
        <Link to="profile">Profile</Link>
        <Link to="settings">Settings</Link>
      </nav>
      <Outlet/>
    </div>
  );
}
