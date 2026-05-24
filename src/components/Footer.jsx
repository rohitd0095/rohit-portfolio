import { profile } from "../data/profile";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="brand-initials">RD</span>
          <div>
            <p className="footer-name">Rohit Dhekale</p>
            <p className="footer-role">Civil Engineer & Quantity Surveyor</p>
          </div>
        </div>

        <nav className="footer-nav">
          {["about", "services", "experience", "skills", "contact"].map((id) => (
            <button
              key={id}
              className="footer-nav-btn"
              onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })}
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </button>
          ))}
        </nav>

        <div className="footer-copy">
          <p>© 2025 Rohit Dhekale · Pune, Maharashtra, India</p>
          <a href={`mailto:${profile.email}`} className="footer-email">{profile.email}</a>
        </div>
      </div>
    </footer>
  );
}
