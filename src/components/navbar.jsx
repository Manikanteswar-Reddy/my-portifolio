import { NavLink } from "react-router-dom";
import { Code2, BriefcaseBusiness } from "lucide-react";
import profilePic from "../assets/profile.jpg";
import "../styles/navbar.css";

function Navbar() {
  return (
    <header className="site-header">
      <div className="nav-shell">
        <NavLink className="brand" to="/profile" aria-label="Go to profile">
          <img src={profilePic} alt="R Manikanteswar Reddy" />
          <div>
            <strong>Manikanteswar Reddy</strong>
            <span>Full-Stack · AI · Cloud</span>
          </div>
        </NavLink>

        <nav className="navbar" aria-label="Main navigation">
          <NavLink to="/profile">Profile</NavLink>
          <NavLink to="/projects">Experience</NavLink>
          <NavLink to="/skills">Skills</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>

        <div className="nav-socials">
          <a
            href="https://github.com/Manikanteswar-Reddy"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Code2 size={18} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <BriefcaseBusiness size={18} />
          </a>
        </div>
      </div>
    </header>
  );
}

export default Navbar;