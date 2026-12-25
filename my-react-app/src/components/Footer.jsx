import { Link } from "react-router-dom";
import { HeartPulse } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="site-footer" id="contact">
      <div className="footer-container">
        <div className="footer-brand">
          <Link to="/" className="brand">
            <span className="brand-icon"><HeartPulse size={24} /></span>
            <span className="brand-name">
              ANA<span>Hospital</span>
              <small>YOUR HEALTH, OUR PRIORITY</small>
            </span>
          </Link>
          <p>
            Professional healthcare services with a more organised
            and convenient hospital experience.
          </p>
        </div>

        <div className="footer-column">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <a href="/#services">Services</a>
          <a href="/#departments">Departments</a>
        </div>

        <div className="footer-column">
          <h4>Patient Services</h4>
          <Link to="/login">Login</Link>
          <Link to="/register">Registration</Link>
          <a href="/#contact">Contact</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} ANA Hospital. All rights reserved.</p>
        <p>{t("hero.tag")}</p>
      </div>
    </footer>
  );
}