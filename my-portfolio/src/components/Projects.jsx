import { projects } from "../data/portfolio";
import Section from "./Section";

export default function Projects() {
    return (
        <Section id="projects" className="projects">
            <h2>Projects</h2>

            <div className="project-container">
                {projects.map((project) => (
                    <div className={`project-card ${project.featured ? "featured" : ""}`} key={project.title}>
                        <div>
                            {project.badge && <span className="project-badge">{project.badge}</span>}
                            <h3>{project.title}</h3>
                            <p>{project.description}</p>

                            <div className="project-tech">
                                {project.tech.map((tech) => (
                                    <span key={tech}>{tech}</span>
                                ))}
                            </div>
                        </div>

                        {project.demo && (
                            <a href={project.demo} target="_blank" rel="noopener" className="btn">
                                Live Demo
                            </a>
                        )}
                    </div>
                ))}
            </div>
        </Section>
    );
}
