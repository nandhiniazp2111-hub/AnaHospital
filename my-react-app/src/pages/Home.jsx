import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  HeartPulse,
  CalendarDays,
  Clock3,
  Users,
  Stethoscope,
  Activity,
  Bone,
  Baby,
  ArrowRight,
  ShieldCheck,
  BellRing,
  ClipboardCheck,
} from "lucide-react";

const departments = [
  {
    icon: Stethoscope,
    name: "General Medicine",
    description: "General health consultations and medical care.",
  },
  {
    icon: HeartPulse,
    name: "Cardiology",
    description: "Heart-related consultation and healthcare.",
  },
  {
    icon: Baby,
    name: "Paediatrics",
    description: "Healthcare services focused on children.",
  },
  {
    icon: Bone,
    name: "Orthopaedics",
    description: "Bone, joint and mobility-related care.",
  },
];

export default function Home() {
  const { t } = useTranslation();

  return (
    <>
      <section className="hero-section" id="home">
        <div className="hero-container">
          <div className="hero-content">
            <span className="hero-label">
              <HeartPulse size={15} /> {t("hero.tag")}
            </span>

            <h1>
              Healthcare that puts <span>you first.</span>
            </h1>

            <p className="hero-description">
              {t("hero.description")}
            </p>

            <div className="hero-actions">
              <Link to="/register" className="primary-button">
                Book Your Visit <ArrowRight size={17} />
              </Link>
              <a href="#how-it-works" className="secondary-button">
                How It Works
              </a>
            </div>

            <div className="hero-assurance">
              <ShieldCheck size={20} />
              <span>Organised visits. Clearer queue updates.</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-card">
              <span className="image-tag">PATIENT-CENTRED CARE</span>

              <div className="hospital-art">
                <div className="hospital-art-icon">
                  <HeartPulse size={65} />
                </div>
                <h3>ANA Hospital</h3>
                <p>Your health, our priority.</p>
              </div>

              <div className="hero-image-caption">
                <CalendarDays size={22} />
                <div>
                  <strong>Organised appointments</strong>
                  <small>Plan your hospital visit</small>
                </div>
              </div>
            </div>

            <div className="floating-card">
              <BellRing size={20} />
              <span>
                <strong>Queue updates</strong>
                <small>Stay informed about your turn</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="assurance-strip">
        <div className="assurance-strip-container">
          <span><CalendarDays /> Appointment management</span>
          <span><Clock3 /> Token tracking</span>
          <span><Users /> Visitor support</span>
          <span><ShieldCheck /> Secure access</span>
        </div>
      </section>

      <section className="section" id="services">
        <div className="section-heading">
          <span className="section-eyebrow">OUR SERVICES</span>
          <h2>Healthcare, made more organised.</h2>
          <p>Digital services designed to make your hospital visit easier.</p>
        </div>

        <div className="service-grid">
          <article className="service-card">
            <CalendarDays size={30} />
            <h3>Appointment Management</h3>
            <p>Register and organise your hospital visit.</p>
          </article>

          <article className="service-card">
            <Activity size={30} />
            <h3>Smart Token Queue</h3>
            <p>Follow token status and queue position.</p>
          </article>

          <article className="service-card">
            <Users size={30} />
            <h3>Visitor Information</h3>
            <p>Access hospital information and visit details.</p>
          </article>
        </div>
      </section>

      <section className="section departments-section" id="departments">
        <div className="section-heading">
          <span className="section-eyebrow">OUR DEPARTMENTS</span>
          <h2>Care across departments.</h2>
          <p>Explore some of our hospital specialities.</p>
        </div>

        <div className="department-grid">
          {departments.map((department) => {
            const Icon = department.icon;
            return (
              <article className="department-card" key={department.name}>
                <div className="department-icon"><Icon size={27} /></div>
                <h3>{department.name}</h3>
                <p>{department.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section queue-section" id="how-it-works">
        <div className="queue-container">
          <div>
            <span className="section-eyebrow">SMART TOKEN SYSTEM</span>
            <h2>Know what happens next, not just your token number.</h2>
            <p>
              Track your visit through clear status updates and understand
              when you should prepare for your consultation.
            </p>
            <ul className="queue-benefits">
              <li><ClipboardCheck /> View your token status.</li>
              <li><Clock3 /> Follow your queue position.</li>
              <li><BellRing /> Receive turn notifications.</li>
            </ul>
          </div>

          <div className="queue-card">
            <h3>Your visit journey</h3>
            {[
              "Registered",
              "Waiting",
              "Called",
              "In Consultation",
              "Completed",
            ].map((status, index) => (
              <div className="journey-step" key={status}>
                <span>{index + 1}</span>
                <strong>{status}</strong>
              </div>
            ))}
            <small>Actual queue updates will be connected to the hospital system.</small>
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div>
          <span>A MORE CONNECTED EXPERIENCE</span>
          <h2>Your health journey deserves clarity.</h2>
          <p>Create your visitor account to access hospital services.</p>
          <Link to="/register" className="cta-button">
            Register as Visitor <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}