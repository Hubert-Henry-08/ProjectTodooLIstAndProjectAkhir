// Pintu gerbang aplikasi — memasang sistem navigasi (router) 
// supaya bisa berpindah halaman tanpa refresh browser
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Logo from "./pages/Logo";
import Profile from "./pages/Profile";
import Project from "./pages/Project";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        {/* Menu navigasi, selalu tampil di atas */}
        <Navbar />

        {/* Pengatur halaman: URL "/" = Home, URL "/about" = About */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/Logo" element={<Logo />} />
          <Route path="/Profile" element={<Profile />} />
          <Route path="/Project" element={<Project />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
