import { useInView } from "../hooks";
import { profile } from "../data/profile";
import "./Experience.css";

export default function Experience() {
  const [ref, inView] = useInView();

  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        <div ref={ref} className={`fade-up ${inView ? "visible" : ""}`}>
          <p className="section-label">Career</p>
          <h2 className="section-title">Work Experience</h2>
          <p className="section-desc">
            A track record of delivering complex civil and infrastructure projects on time and within budget.
          </p>
        </div>

        <div className="experience-layout">
          <div className="timeline">
            {profile.experience_list.map((exp, i) => (
              <ExperienceItem key={i} exp={exp} index={i} />
            ))}
          </div>

          <div className="experience-side">
            <div className="edu-card">
              <p className="section-label" style={{ marginBottom: '24px' }}>Education</p>
              {profile.education.map((edu, i) => (
                <div key={i} className="edu-item">
                  <div className="edu-dot" />
                  <div>
                    <h4>{edu.degree}</h4>
                    <p>{edu.institution}</p>
                    {edu.period && <span className="edu-period">{edu.period}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceItem({ exp, index }) {
  const [ref, inView] = useInView();

  return (
    <div
      ref={ref}
      className={`timeline-item fade-up ${inView ? "visible" : ""}`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div className="timeline-dot" />
      <div className="timeline-card">
        <div className="tc-header">
          <div>
            <h3>{exp.role}</h3>
            <p className="tc-company">{exp.company}</p>
          </div>
          <div className="tc-meta">
            <span className="tc-period">{exp.period}</span>
            <span className="tc-location">📍 {exp.location}</span>
          </div>
        </div>
        <ul className="tc-points">
          {exp.points.map((pt, i) => (
            <li key={i}>{pt}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
