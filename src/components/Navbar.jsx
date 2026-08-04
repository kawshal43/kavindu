import { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Navbar.css";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });

  const location = useLocation();
  const navigate = useNavigate();
  const navLinksRef = useRef([]);

  // Close menu when route changes
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Handle ESC key
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Update Highlight Pill Position
  useEffect(() => {
    // If we are not on the main page, hide pill or default to home?
    // Let's hide it if not on main page (e.g. Project Details)
    if (location.pathname !== "/") {
      setPillStyle({ left: 0, width: 0, opacity: 0 });
      return;
    }

    const index = NAV_ITEMS.findIndex((item) => item.id === activeId);
    if (index === -1 || !navLinksRef.current[index]) {
      setPillStyle((p) => ({ ...p, opacity: 0 }));
      return;
    }

    const el = navLinksRef.current[index];
    setPillStyle({
      left: el.offsetLeft,
      width: el.offsetWidth,
      opacity: 1,
    });
  }, [activeId, location.pathname]);

  // Scroll Spy Logic
  useEffect(() => {
    if (location.pathname !== "/") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-45% 0px -45% 0px", // Trigger when element is in middle of screen
        threshold: 0,
      }
    );

    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    if (location.pathname !== "/") {
      navigate("/");
      // wait a bit for render
      setTimeout(() => window.lenis?.scrollTo(`#${id}`), 100);
    } else {
      window.lenis?.scrollTo(`#${id}`);
    }
  };

  return (
    <>
      <header className="nav-wrap">
        <div className="nav container glass">
          <div className="brand">
            <span className="brand-dot" />
            <span className="brand-name">Kavindu</span>
          </div>

          {/* Desktop links */}
          <nav className="links">
            <div
              className="nav-highlight"
              style={{
                left: pillStyle.left,
                width: pillStyle.width,
                opacity: pillStyle.opacity,
              }}
            />
            {NAV_ITEMS.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                ref={(el) => (navLinksRef.current[index] = el)}
                className={activeId === item.id && location.pathname === "/" ? "active" : ""}
                onClick={(e) => handleNavClick(e, item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="right">
            {/* Icons */}
            

            {/* Mobile menu button */}
            <button
              type="button"
              className={`menuBtn ${open ? "open" : ""}`}
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      {open && (
        <div className="mobilePanel" role="dialog" aria-modal="true">
          <div className="mobileBackdrop" onMouseDown={() => setOpen(false)} />

          <div className="mobileMenu glass" onMouseDown={(e) => e.stopPropagation()}>
            <div className="mobileTop">
              <div className="mobileTitle">Menu</div>
              <button
                className="mobileClose"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
              >
                ✕
              </button>
            </div>

            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeId === item.id ? "mitem active" : "mitem"}
                onClick={(e) => {
                  handleNavClick(e, item.id);
                  setOpen(false);
                }}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
