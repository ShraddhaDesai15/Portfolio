// Navbar.jsx — Single-page smooth scroll navigation
import { Link as ScrollLink } from "react-scroll";
import { FaMoon, FaSun } from "react-icons/fa";
import "./Navbar.css";

function Navbar({ darkMode, toggleTheme }) {
  return (
    <nav className={`navbar ${darkMode ? "dark" : ""}`}>
      <div className="navbar-left">
        <h1 className="logo">Shraddha</h1>
      </div>

      <div className="navbar-center">
        <ScrollLink to="home" smooth={true} duration={500} className="nav-link">Home</ScrollLink>
        <ScrollLink to="about" smooth={true} duration={500} className="nav-link">About</ScrollLink>
        <ScrollLink to="projects" smooth={true} duration={500} className="nav-link">Projects</ScrollLink>
        <ScrollLink to="contact" smooth={true} duration={500} className="nav-link">Contact</ScrollLink>
      </div>

      <div className="navbar-right">
        <a href="/Shraddha_Desai__Resume.pdf" className="resume-btn" download>Resume</a>
        <button className="theme-toggle" onClick={toggleTheme}>
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
