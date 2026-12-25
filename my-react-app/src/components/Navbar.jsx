import { Link, NavLink, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { HeartPulse, Sun, Moon, LogOut } from "lucide-react";

import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const links = [
    { to: "/", label: t("nav.home") },
    { to: "/#services", label: t("nav.services") },
    { to: "/#departments", label: t("nav.departments") },
  ];

  return (
    <header className="site-header">
      <div className="nav-container">
        <Link to="/" className="brand">
          <span className="brand-icon"><HeartPulse size={25} /></span>
          <span className="brand-name">
            ANA<span>Hospital</span>
            <small>YOUR HEALTH, OUR PRIORITY</small>
          </span>
        </Link>

        <nav className="nav-links">
          {links.map((link) => (
            <NavLink key={link.label} to={link.to}>
              {link.label}
            </NavLink>
          ))}

          {user && (
            <NavLink to={user.role === "admin" ? "/admin" : "/visitor"}>
              {t("nav.dashboard")}
            </NavLink>
          )}
        </nav>

        <div className="nav-actions">
          <select
            className="language-select"
            aria-label="Select language"
            value={i18n.resolvedLanguage || "en"}
            onChange={(event) => {
              i18n.changeLanguage(event.target.value);
              localStorage.setItem("ana-language", event.target.value);
            }}
          >
            <option value="en">EN</option>
            <option value="ta">தமிழ்</option>
            <option value="hi">हिन्दी</option>
          </select>

          <button
            type="button"
            className="icon-button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === "light" ? <Moon size={19} /> : <Sun size={19} />}
          </button>

          {user ? (
            <button className="nav-cta" onClick={handleLogout}>
              <LogOut size={16} /> {t("nav.logout")}
            </button>
          ) : (
            <>
              <Link to="/login" className="login-link">
                {t("nav.login")}
              </Link>
              <Link to="/register" className="nav-cta">
                {t("nav.register")}
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}