import Home from "./Home";
import About from "./About";
import Projects from "./Projects";
import Contact from "./Contact";

export default function MainPage() {
    return (
        <div className="main-page">
            <div id="home">
                <Home />
            </div>
            <div id="about">
                <About />
            </div>
            <div id="projects">
                <Projects />
            </div>
            <div id="contact">
                <Contact />
            </div>
        </div>
    );
}
