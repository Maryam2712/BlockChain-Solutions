import { NavLink } from "react-router-dom";

export default function Navbar({ title = "Admin Dashboard", onLogout }) {
  return (
    <header className="topbar">
      <div className="left">{title}</div>

      <nav className="center">
        <NavLink to="." end>Home</NavLink>
        <NavLink to="upload">Upload Image</NavLink>
        <NavLink to="assets">Assets</NavLink>
        <NavLink to="history">History</NavLink>
      </nav>

      <div className="right">
        <button className="logout" onClick={onLogout}>Logout</button>
      </div>
    </header>
  );
}
