import { useInView } from "../hooks";
import { profile } from "../data/profile";
import "./Contact.css";

export default function Contact() {
  const [ref, inView] = useInView();

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div ref={ref} className={`contact-inner fade-up ${inView ? "visible" : ""}`}>

          <div className="contact-text">
            <p className="section-label">Get In Touch</p>
            <h2 className="section-title">Let's Work Together</h2>
            <p className="section-desc">
              Whether you need a detailed BOQ, full project estimation, or on-site supervision — I'm available for freelance engagements across construction and infrastructure sectors.
            </p>

            <div className="contact-cards">
              <a href={`mailto:${profile.email}`} className="contact-card">
                <div className="cc-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--gold)">
                    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                  </svg>
                </div>
                <div>
                  <div className="cc-label">Email</div>
                  <div className="cc-value">{profile.email}</div>
                </div>
              </a>

              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="contact-card">
                <div className="cc-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--gold)">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </div>
                <div>
                  <div className="cc-label">LinkedIn</div>
                  <div className="cc-value">rohitbdhekale</div>
                </div>
              </a>

              <div className="contact-card no-link">
                <div className="cc-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--gold)">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                </div>
                <div>
                  <div className="cc-label">Location</div>
                  <div className="cc-value">Pune, Maharashtra, India</div>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-visual">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=700&fit=crop"
              alt="Professional workspace"
              className="contact-img"
            />
            <div className="contact-img-card">
              <div className="cic-header">
                <div className="cic-avatar">RD</div>
                <div>
                  <p className="cic-name">Rohit Dhekale</p>
                  <p className="cic-role">Senior Civil Engineer</p>
                </div>
              </div>
              <div className="cic-availability">
                <span className="avail-dot" />
                Open for Freelance
              </div>
              <p className="cic-response">Typical response within 24 hours</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
