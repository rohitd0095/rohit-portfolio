import { useInView } from "../hooks";
import { profile } from "../data/profile";
import "./About.css";

export default function About() {
  const [ref, inView] = useInView();

  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div ref={ref} className={`about-grid fade-up ${inView ? "visible" : ""}`}>

          <div className="about-image-col">
            <div className="about-img-wrap">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500&h=600&fit=crop"
                alt="Civil engineering site work"
                className="about-img"
              />
              <div className="about-img-overlay" />
              <div className="exp-badge">
                <span className="exp-num">4+</span>
                <span className="exp-label">Years of<br />Experience</span>
              </div>
            </div>
          </div>

          <div className="about-text-col">
            <p className="section-label">About Me</p>
            <h2 className="section-title">Precision-Driven Civil Engineering Professional</h2>
            <p className="about-desc">{profile.about}</p>

            <div className="about-highlights">
              <div className="highlight-item">
                <div className="highlight-icon">🏛️</div>
                <div>
                  <h4>PGDM — Project Management</h4>
                  <p>MIT School of Distance Education</p>
                </div>
              </div>
              <div className="highlight-item">
                <div className="highlight-icon">🎓</div>
                <div>
                  <h4>B.E. Civil Engineering</h4>
                  <p>Trinity Academy of Engineering (2014–2019)</p>
                </div>
              </div>
              <div className="highlight-item">
                <div className="highlight-icon">📍</div>
                <div>
                  <h4>Currently Based In</h4>
                  <p>Pune, Maharashtra, India</p>
                </div>
              </div>
            </div>

            <div className="about-actions">
              <a href="mailto:coolrohitdhekale@gmail.com" className="btn-primary">
                Let's Collaborate
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-link">
                View LinkedIn →
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
