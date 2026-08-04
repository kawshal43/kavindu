import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { categories, projects } from "../data/projects";
import ScrollReveal from "../components/ScrollReveal";
import "./Projects.css";

import fallbackThumb from "../assets/me.png";

export default function Projects() {
  const [active, setActive] = useState("All");
  const navigate = useNavigate();

  const list = useMemo(() => {
    if (active === "All") return projects;
    return projects.filter((p) => p.category === active);
  }, [active]);

  return (
    <section className="projects">
      <div className="container">
        <ScrollReveal variant="fadeUp3D" className="projectsHeader glass">
          <div>
            <div className="kicker">PROJECTS</div>
            <h1 className="projectsTitle">Projects</h1>
          </div>

          <div className="filters">
            {categories.map((f) => (
              <button
                key={f}
                className={`filter ${active === f ? "active" : ""}`}
                onClick={() => setActive(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <div className="projectsGrid">
          {list.map((p, i) => {
            const thumb = (p.gallery && p.gallery[0]) || p.thumbnail || fallbackThumb;
            // Stagger delay based on index
            const delay = (i % 3) * 0.1;

            return (
              <ScrollReveal
                key={p.id}
                variant="fadeUp3D"
                delay={delay}
                className="projectCard glass"
                role="button"
                tabIndex={0}
                onClick={() => navigate(`/projects/${p.id}`)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    navigate(`/projects/${p.id}`);
                  }
                }}
              // using 'article' tag inside specialized components might need 'as' prop but ScrollReveal renders 'div'
              // so we can just use className on ScrollReveal.
              >
                {/* ✅ TOP MEDIA AREA */}
                <div className="projectThumb">
                  {p.type === "video" && p.youtubeId ? (
                    <div
                      className="thumbImage"
                      style={{
                        backgroundImage: `url(${p.thumbnail || `https://img.youtube.com/vi/${p.youtubeId}/maxresdefault.jpg`})`
                      }}
                    >
                      <div className="projectShade" />
                      <span className="playBadge" aria-hidden="true">▶</span>
                    </div>
                  ) : (
                    <div
                      className="thumbImage"
                      style={{ backgroundImage: `url(${thumb})` }}
                    >
                      <div className="projectShade" />
                    </div>
                  )}

                  <div className="projectTopRow">
                    <span className="badge">{p.category}</span>
                    <div className="miniTags">
                      {(p.tags || []).slice(0, 2).map((t) => (
                        <span key={t} className="miniTag">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="projectBody">
                  <h3 className="projectName">{p.title}</h3>
                  <p className="muted">{p.description}</p>

                  <div className="tags">
                    {(p.tags || []).slice(0, 3).map((t) => (
                      <span key={t} className="chip">{t}</span>
                    ))}
                  </div>

                  <div className="projectActions">
                    <Link className="btn primary" to={`/projects/${p.id}`}>
                      {p.type === "video" ? "Watch" : "View"}
                    </Link>
                    <Link className="btn" to={`/projects/${p.id}`}>
                      View Details
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal variant="fadeUp3D" className="projectsCta glass">
          <h2>Need a creative expert for your next project?</h2>
          <p className="muted">Let’s collaborate to bring your ideas to life.</p>
          <Link className="btn primary" to="/#contact">Contact Me</Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
