import ScrollReveal from "../components/ScrollReveal";
import me from "../assets/me.png";
import "./Contact.css";

export default function Contact() {
  return (
    <section className="contact">
      <div className="container contactGrid">
        {/* Left: Profile + details */}
        <ScrollReveal variant="slideRight" className="glass profileCard">
          <div className="profileRing sm">
            <img className="profileImg" src={me} alt="Ashinshana Kawshal" />
          </div>

          <h1 className="title">Contact</h1>
          <p className="muted">
            Feel free to reach out for collaborations, freelance work, or any creative/technical project.
          </p>

          <div className="info">
            <div><span>Email:</span> kavindu0516@gmail.com</div>
            <div><span>Phone:</span> 076 0175 141</div>
            <div><span>WhatsApp:</span> 076 0175 141</div>
          
          </div>

          <div className="social">
            <a className="btn primary" href="mailto:kavindu0516@gmail.com">Email Me</a>

            <a
              className="btn"
              href="https://wa.me/94760175141"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>

            

          
            
          </div>
        </ScrollReveal>

        {/* Right: CTA block */}
        <ScrollReveal variant="slideLeft" className="glass contactCta">
          <h2>Let’s build something premium.</h2>
          <p className="muted">
            I work across 3D animation, AI-assisted software development, and photography.
            If you have a project idea, message me and we’ll plan the best approach.
          </p>

          <div className="ctaBtns">
            <a className="btn primary" href="mailto:kawshals258@gmail.com">
              Send Email
            </a>
            <a
              className="btn"
              href="https://wa.me/94740532502"
              target="_blank"
              rel="noreferrer"
            >
              Message on WhatsApp
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
