import { useContext, useState } from "react";
import { ThemeContext } from "../context/ThemeContext";
import "./Navbar.css";

const Navbar = () => {
     const { theme, toggleTheme } = useContext(ThemeContext);
     const [menuOpen, setMenuOpen] = useState(false);

     const navLinks = [
          "Home",
          "About",
          "Skills",
          "Projects",
          "Contact"
     ];

     return (
          <>
               <nav className="navbar">

                    <div className="logo">
                         HG<span>.</span>
                    </div>

                    <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
                         {navLinks.map((link) => (
                              <li key={link}>
                                   <a
                                        href={`#${link.toLowerCase()}`}
                                        onClick={() => setMenuOpen(false)}
                                   >
                                        {link}
                                   </a>
                              </li>
                         ))}
                    </ul>

                    <div className="nav-actions">

                         <button className="theme-btn" onClick={toggleTheme}>
                              {theme === "dark" ? "☀️" : "🌙"}
                         </button>

                         <a
                              href="#contact"
                              className="hire-btn"
                              onClick={() => setMenuOpen(false)}
                         >
                              Hire Me
                         </a>

                         <button
                              className="menu-btn"
                              onClick={() => setMenuOpen(!menuOpen)}
                         >
                              {menuOpen ? "✕" : "☰"}
                         </button>

                    </div>

               </nav>

               {menuOpen && (
                    <div
                         className="menu-overlay"
                         onClick={() => setMenuOpen(false)}
                    />
               )}
          </>
     );
};

export default Navbar;
