// Menu navigasi atas. Tampil terus di semua halaman.
import { NavLink } from "react-router-dom";
import logo from "../assets/Logo.png";

export default function Navbar() {
  return (
    <nav className="navbar">
      {/* Logo aplikasi, klik untuk pulang ke halaman utama */}
      <NavLink to="/" className="brand-logo">
        <img src={logo} alt="Logo Website" className="brand-logo-image" />
        PROJECT AKHIR
      </NavLink>

      {/* Tombol navigasi. Kalau sedang aktif, tampilannya akan menyala (active) */}
      <div className="nav-links">
         <NavLink to="/Logo" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
          Logo
        </NavLink>
        <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
          Tugas
        </NavLink>
        <NavLink to="/Project" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
          Project
        </NavLink>
        <NavLink to="/Profile" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
          Profile
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
          About
        </NavLink>

      </div>
    </nav>
  );
}
