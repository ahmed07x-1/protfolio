import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Timeline from "./components/Timeline";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { certifications, education, experience, profile } from "./data/portfolio";

export default function App() {
    return (
        <>
            {/* Animated background */}
            <div className="blur one"></div>
            <div className="blur two"></div>
            <div className="blur three"></div>

            <Navbar />
            <Hero />
            <About />
            <Timeline id="education" heading="EDUCATION" items={education} />
            <Skills />
            <Projects />
            <Timeline id="experience" heading="EXPERIENCE & TRAINING" items={experience} />
            <Timeline id="certifications" heading="CERTIFICATIONS" items={certifications} />
            <Contact />

            <footer className="footer">
                <p>
                    © {new Date().getFullYear()} {profile.name} | Built with ❤️ using React
                </p>
            </footer>
        </>
    );
}
