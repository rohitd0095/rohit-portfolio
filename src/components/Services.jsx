import { useInView } from "../hooks";
import { profile } from "../data/profile";
import "./Services.css";

export default function Services() {
  const [ref, inView] = useInView();

  return (
    <section className="section services-section" id="services">
      <div className="container">
        <div className="section-header" ref={ref}>
          <p className="section-label">What I Offer</p>
          <h2 className="section-title">Freelance Services</h2>
          <p className="section-desc">
            From detailed estimation to on-site execution, I bring 4+ years of expertise directly to your project — fast, precise, and cost-effective.
          </p>
        </div>

        <div className="services-grid">
          {profile.services.map((s, i) => (
            <ServiceCard key={i} service={s} delay={i * 80} inView={inView} />
          ))}
        </div>

        <div className="services-cta-wrap">
          <div className="services-cta-inner">
            <div className="cta-img-wrap">
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=300&fit=crop"
                alt="Construction project"
                className="cta-img"
              />
              <div className="cta-img-overlay" />
            </div>
            <div className="cta-content">
              <h3>Have a project in mind?</h3>
              <p>Let's discuss your requirements and deliver accurate estimates, detailed BOQs, or complete project planning — remotely or on-site.</p>
              <a href="mailto:coolrohitdhekale@gmail.com" className="btn-primary">
                Start a Conversation
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, delay, inView }) {
  const [ref, cardInView] = useInView();

  return (
    <div
      ref={ref}
      className={`service-card fade-up ${cardInView ? "visible" : ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="service-icon">{service.icon}</div>
      <h3>{service.title}</h3>
      <p>{service.desc}</p>
      <div className="service-arrow">→</div>
    </div>
  );
}
