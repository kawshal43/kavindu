import { Link } from "react-router-dom";
import ScrollReveal from "../components/ScrollReveal";
import ProjectMarquee from "../components/ProjectMarquee";
import { projects } from "../data/projects";
import me from "../assets/me.png";

// ✅ NEW thumbnails from src/assets/homeThub/
import animThumb from "../assets/homeThub/3DAnimation.jpg";
import devThumb from "../assets/homeThub/development.jpg";
import photoThumb from "../assets/homeThub/photography.jpg";
import fallbackThumb from "../assets/me.png";

import "./Home.css";

export default function Home() {
  return (
    <section className="home">
      <div className="container homeGrid">
        {/* Profile */}
        <div className="homeLeft">
          <div className="profileRing pop" aria-label="Profile photo">
            <div className="profileInner">
              <img className="profileImg" src={me} alt="Kavindu Gayantha" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="homeRight">
          <h1 className="homeName">KAVINDU GAYANTHA</h1>
          <div className="homeTitle">
            Video Editor | AI-Assisted Software Developer | Photographer | Graphic Designer
          </div>

          <p className="homeTagline">
            Creating compelling visual content through video editing, AI-assisted development, Photography,
            and creative technology.
          </p>

          <div className="homeActions">
            <Link className="btn primary" to="/#projects">View Projects</Link>
            <a className="btn" href="https://drive.google.com/file/d/1wv4i5P3vXJdtpdomxQOY1OSDWYWqf1iu/view?usp=sharing" target="_blank" rel="noreferrer">Download CV</a>
          </div>

          {/* Skill cards */}
          <div className="skillGrid">
            

            <div className="skillCard glass" style={{ backgroundImage: `url(${devThumb})` }}>
              <div className="skillShade" />
              <div className="skillBody">
                <h3>AI-Assisted Development</h3>
                <p>
                  Building web & software solutions using AI assistance, rapidly prototyping
                  in React, Java and Spring.
                </p>
                <div className="skillChips">
                  <span className="chip">React</span>
                  <span className="chip">Java</span>
                  <span className="chip">Spring</span>
                </div>
              </div>
            </div>

            <div className="skillCard glass" style={{ backgroundImage: `url(${photoThumb})` }}>
              <div className="skillShade" />
              <div className="skillBody">
                <h3>Photography & Editing</h3>
                <p>
                  Specializing in color grading, high-end retouching, and visual enhancement
                  for professional quality.
                </p>
                <div className="skillChips">
                  <span className="chip">Photoshop</span>
                  <span className="chip">Lightroom</span>
                </div>
              </div>
            </div>
          </div>

          {/* All Projects Grid REMOVED as per user request */}

        </div>
      </div>

      {/* Slideshow at Bottom */}
      <div style={{ marginTop: 60, marginBottom: 20 }}>
        <h2 className="sectionTitle" style={{ textAlign: "center", marginBottom: 20 }}>Project Gallery</h2>
        <ProjectMarquee />
      </div>
    </section>
  );
}
