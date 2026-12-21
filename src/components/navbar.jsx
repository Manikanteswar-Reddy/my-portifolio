import { NavLink } from "react-router-dom";
import profilePic from "../assets/profile.jpg";
import "../styles/navbar.css";

function Navbar() {
  return (
    <header>
      <div className="top-header">
        <div className="header-left">
          <h1>R Manikanteswar Reddy</h1>
          <p>Python Backend Developer</p>
        </div>

        <div className="header-right">
          <img
            src={profilePic}
            alt="Profile"
            className="profile-pic"
          />
        </div>
      </div>

      <nav className="navbar">
        <ul>
          <li>
            <NavLink to="/profile">Profile</NavLink>
          </li>

          <li>
            <NavLink to="/projects">Projects</NavLink>
          </li>

          <li>
            <NavLink to="/contact">Contact</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;