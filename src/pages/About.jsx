import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { createPortal } from "react-dom";
import ScrollReveal from "../components/ScrollReveal";
import me from "../assets/me.png";
import "./About.css";

export default function About() {
  const [open, setOpen] = useState(false);

  return (
    <section className="about">
      {/* Photo & Info */}
      <ScrollReveal variant="slideRight" className="container aboutTop glass">
        {/* LEFT: Round glow photo */}
        <div className="aboutPhotoCol">
          <button
            type="button"
            className="photoRingBtn"
            onClick={() => setOpen(true)}
            aria-label="Open profile photo"
          >
            <div className="profileRing sm">
              <img className="profileImg" src={me} alt="Kavindu Gayantha" />
            </div>
          </button>
          <div className="photoHint">Click to view full photo</div>
        </div>

        {/* RIGHT: Text */}
        <div className="aboutInfo">
          <div className="kicker">ABOUT ME</div>
          <h1 className="title">I'm Kavindu Gayantha</h1>
          <div className="subtitle">
            Video Editor | AI-Assisted Software Developer | Photographer | Graphic Designer
          </div>
          <div className="divider" />

          <p className="desc">
            I combine AI-assisted software development, AI video creation, photography, video editing,
             and visual storytelling to build high-quality creative and technical solutions. 
             I use AI to learn, create, and implement faster—while applying professional 
             judgment to validate, refine, and deliver polished results.

          </p>

          <div className="aboutActions">
            <a className="btn primary" href="https://drive.google.com/file/d/1wv4i5P3vXJdtpdomxQOY1OSDWYWqf1iu/view?usp=sharing" target="_blank" rel="noreferrer">
              Download CV
            </a>
            <Link className="btn" to="/#contact">
              Contact Me
            </Link>
          </div>
        </div>
      </ScrollReveal>

      {/* Timeline */}
      <div className="container timeline glass">
        <ScrollReveal variant="fadeUp3D">
          <h2 className="sectionTitle">Timeline</h2>
        </ScrollReveal>

        <ScrollReveal variant="slideRight" delay={0.1} className="timelineItem">
          <div className="year">2024</div>
          <div className="line" />
          <div className="content">
            <h3>Living Art Studio</h3>
            <p className="muted">Photographer (2 years)</p>
            <p>Photo Shooting and Post-Processing</p>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="slideRight" delay={0.2} className="timelineItem">
          <div className="year">2019+</div>
          <div className="line" />
          <div className="content">
            <h3>Freelancer</h3>
            <p className="muted">1+ years</p>
            <p>Photography, design and development projects with premium delivery.</p>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="slideRight" delay={0.3} className="timelineItem">
          <div className="year">2022</div>
          <div className="line" />
          <div className="content">
            <h3>The Open University of Sri Lanka</h3>
            <p className="muted">BSE (UG)</p>
            <p>Software Engineering pathway with modern full-stack interests.</p>
          </div>
        </ScrollReveal>
      </div>

      {/* Skills */}
      <div className="container skillGrid">
        <ScrollReveal variant="fadeUp3D" delay={0.1} className="glass skillCard">
          <h3>Creative</h3>
          <p>Photography, Color Grading, editing, storytelling.</p>
          <div className="chips">
            <span className="chip">After Effects</span>
            <span className="chip">Premiere Pro</span>
            <span className="chip">DaVinci Resolve</span>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="fadeUp3D" delay={0.2} className="glass skillCard">
          <h3>Development</h3>
          <p>Front-end + backend-ready apps with clean architecture.</p>
          <div className="chips">
            <span className="chip">React</span>
            <span className="chip">Java</span>
            <span className="chip">Spring Boot</span>
            <span className="chip">SQL</span>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="fadeUp3D" delay={0.3} className="glass skillCard">
          <h3>AI Workflow</h3>
          <p>Rapid prototyping + debugging with AI, then refining manually.</p>
          <div className="chips">
            <span className="chip">Prompting</span>
            <span className="chip">Validation</span>
            <span className="chip">Refactor</span>
            <span className="chip">AI Video Generation</span>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="fadeUp3D" delay={0.3} className="glass skillCard">
          <h3>AI Video</h3>
          <p>AI Video Creating.</p>
          <div className="chips">
            <span className="chip">Prompting</span>
            <span className="chip">Generating</span>
            <span className="chip">Editing</span>
       
          </div>
        </ScrollReveal>
      </div>

      {/* CTA */}
      <ScrollReveal variant="fadeUp3D" className="container cta glass">
        <h2>Have a project in mind?</h2>
        <p className="muted">Let’s collaborate to turn your idea into a high-quality result.</p>
        <Link className="btn primary" to="/#contact">Contact Me</Link>
      </ScrollReveal>

      {/* ✅ Modal rendered to document.body (Portal) */}
      {open && (
        <PhotoModal
          src={me}
          alt="Kavindu Gayantha"
          onClose={() => setOpen(false)}
        />
      )}
    </section>
  );
}

function PhotoModal({ src, alt, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    // prevent background scroll
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return createPortal(
    <div className="modalOverlay" onMouseDown={onClose} role="dialog" aria-modal="true">
      <div className="modalCard" onMouseDown={(e) => e.stopPropagation()}>
        <button className="modalClose" onClick={onClose} aria-label="Close">
          ✕
        </button>
        <img className="modalImg" src={src} alt={alt} />
      </div>
    </div>,
    document.body
  );
}
