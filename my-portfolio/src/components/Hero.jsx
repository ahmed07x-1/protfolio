import { profile } from "../data/portfolio";
import useTypingEffect from "../hooks/useTypingEffect";
import Section, { scrollToSection } from "./Section";

export default function Hero() {
    const role = useTypingEffect(profile.roles);

    const viewProjects = (e) => {
        e.preventDefault();
        scrollToSection("projects");
    };

    return (
        <Section id="home" className="hero">
            <div className="hero-text">
                <h3>Hello, I'm</h3>
                <h1>{profile.name}</h1>
                <h2>{role || " "}</h2>
                <p>{profile.heroText}</p>

                <div className="hero-buttons">
                    <a href="#projects" className="btn" onClick={viewProjects}>
                        View Projects
                    </a>
                    <a href={profile.resume} target="_blank" rel="noopener" className="btn-outline">
                        <i className="fa-solid fa-file-arrow-down"></i> Download Resume
                    </a>
                    <a href={profile.github} target="_blank" rel="noopener" className="btn-outline">
                        GitHub
                    </a>
                    <a href={profile.linkedin} target="_blank" rel="noopener" className="btn-outline">
                        LinkedIn
                    </a>
                </div>
            </div>

            <div className="hero-image">
                <div className="profile-circle">
                    <img src={profile.photo} alt={profile.name} />
                </div>
            </div>
        </Section>
    );
}
