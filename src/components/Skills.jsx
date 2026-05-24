import { useInView } from "../hooks";
import { profile } from "../data/profile";
import "./Skills.css";

const TOOL_IMAGES = [
  {
    name: "AutoCAD",
    url: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=120&h=120&fit=crop",
  },
  {
    name: "Site Planning",
    url: "https://images.unsplash.com/photo-1524234107056-1c1f48f64ab8?w=120&h=120&fit=crop",
  },
  {
    name: "MS Excel",
    url: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=120&h=120&fit=crop",
  },
];

export default function Skills() {
  const [ref, inView] = useInView();

  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <div ref={ref} className={`fade-up ${inView ? "visible" : ""}`}>
          <p className="section-label">Expertise</p>
          <h2 className="section-title">Skills & Tools</h2>
          <p className="section-desc">
            A comprehensive toolkit built over 4+ years of real-world construction and infrastructure projects.
          </p>
        </div>

        <div className="skills-layout">
          <div className="skills-tags-col">
            <div className="skills-grid">
              {profile.skills.map((skill, i) => (
                <SkillTag key={i} skill={skill} delay={i * 50} />
              ))}
            </div>
          </div>

          <div className="skills-visual-col">
            <div className="tool-images">
              {TOOL_IMAGES.map((t, i) => (
                <div key={i} className="tool-img-card">
                  <img src={t.url} alt={t.name} />
                  <div className="tool-overlay">
                    <span>{t.name}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="expertise-list">
              {[
                { label: "Quantity Surveying", pct: 95 },
                { label: "Cost Estimation", pct: 90 },
                { label: "Project Planning", pct: 85 },
                { label: "AutoCAD", pct: 80 },
                { label: "Primavera P6", pct: 75 },
              ].map((item, i) => (
                <ExpertiseBar key={i} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillTag({ skill, delay }) {
  const [ref, inView] = useInView(0.1);
  return (
    <span
      ref={ref}
      className={`skill-tag fade-up ${inView ? "visible" : ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {skill}
    </span>
  );
}

function ExpertiseBar({ item }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className="exp-bar-row">
      <div className="exp-bar-header">
        <span>{item.label}</span>
        <span>{item.pct}%</span>
      </div>
      <div className="exp-bar-track">
        <div
          className="exp-bar-fill"
          style={{ width: inView ? `${item.pct}%` : "0%" }}
        />
      </div>
    </div>
  );
}
