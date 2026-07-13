import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: "/", label: "🏠 Home", icon: "🏠" },
    { path: "/books", label: "📚 Books", icon: "📚" },
    { path: "/add-book", label: "➕ Add Book", icon: "➕" },
    { path: "/advanced-search", label: "🔍 Search", icon: "🔍" },
    { path: "/stats", label: "📊 Stats", icon: "📊" },
    { path: "/export", label: "📥 Export", icon: "📥" },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={() => setIsOpen(false)}>
          <span className="logo-icon">📚</span>
          <span className="logo-text">LibraryTracker</span>
        </Link>

        <button 
          className={`mobile-menu-btn ${isOpen ? 'active' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.path} className="nav-item">
              <Link
                to={link.path}
                className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                onClick={() => setIsOpen(false)}
              >
                <span className="nav-link-icon">{link.icon}</span>
                <span className="nav-link-text">{link.label.split(' ')[1]}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <div className="user-info">
            <span className="user-avatar">👤</span>
            <span className="user-name">Admin</span>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;