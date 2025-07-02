import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar(props) {
  return (
    <div className={props.dabba ? "dark-navbar" : "Navbar"}>
      <div className="logo">
        <h1 className="logoh1">
          P<span>ortfolio</span>
        </h1>
      </div>
      <div className="listItems">
        <Link to="/" className="list">Home</Link>
        <Link to="/about" className="list">About</Link>
        <Link to="/projects" className="list">Projects</Link>
        <Link to="/contact" className="list">Contact Me</Link> 
      </div>

      {/* ✅ Background change only on "Change" button */}
      <button className="theme-toggle" onClick={props.changeTheme}>Change</button>
    </div>
  );
}

export default Navbar;
