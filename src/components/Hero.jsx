import { profile } from "../data/profile";
import "./Hero.css";
import rohitImg from "../images/rohitpic.png"

export default function Hero() {
  return (
    <section className="hero" id="hero">
      {/* background grid */}
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />

      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot" />
            Available for Freelance Projects
          </div>

          <h1 className="hero-name">
            Rohit<br />
            Dhekale
          </h1>

          <p className="hero-role">
            Civil Engineer &nbsp;·&nbsp; Quantity Surveyor &nbsp;·&nbsp; Estimation & Planning
          </p>

          <p className="hero-desc">
            {profile.tagline}
          </p>

          <div className="hero-ctas">
            <a
              href="mailto:coolrohitdhekale@gmail.com"
              className="btn-primary"
            >
              Get in Touch
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              LinkedIn Profile
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <span className="stat-num">4+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            {/* <div className="stat-divider" /> */}
            <div className="stat">
              <span className="stat-num">30+</span>
              <span className="stat-label">Projects Handled</span>
            </div>
             <div className="stat">
              <span className="stat-num">3+</span>
              <span className="stat-label">High Rise Projects Completed</span>
            </div>
            {/* <div className="stat-divider" /> */}
            <div className="stat">
              <span className="stat-num">2</span>
              <span className="stat-label">Companies Served</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="profile-card">
            <div className="profile-img-wrap">
              <img
                src={rohitImg}
                alt="Civil Engineer Professional"
                className="profile-img"
              />
              <div className="profile-img-ring" />
            </div>
            <div className="profile-info">
              <h3>Rohit Dhekale</h3>
              <p>Senior Engineer @ Swarachna Infra</p>
            </div>
            <div className="profile-tags">
              <span className="tag">AutoCAD</span>
              <span className="tag">Primavera P6</span>
              <span className="tag">Microsoft Project</span>
              <span className="tag">MS Excel</span>
            </div>
            <div className="location-badge">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--gold)">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              Pune, Maharashtra, India
            </div>
          </div>

          {/* <div className="floating-card fc1">
            <span className="fc-icon">🏗️</span>
            <div>
              <div className="fc-title">Infrastructure</div>
              <div className="fc-sub">Expert</div>
            </div>
          </div> */}

          {/* <div className="floating-card fc2">
            <span className="fc-icon">📐</span>
            <div>
              <div className="fc-title">BOQ Ready</div>
              <div className="fc-sub">Fast Turnaround</div>
            </div>
          </div> */}
        </div>
      </div>

      <div className="hero-scroll-hint">
        <div className="scroll-line" />
        <span>Scroll to explore</span>
      </div>
    </section>
  );
}
