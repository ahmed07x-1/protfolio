import { skillGroups } from "../data/portfolio";
import Section from "./Section";

export default function Skills() {
    return (
        <Section id="skills" className="skills">
            <h2 className="section-title">My Skills</h2>

            <div className="skills-container">
                {skillGroups.map((group) => (
                    <div className="skill-card" key={group.title}>
                        <i className={group.icon}></i>
                        <h3>{group.title}</h3>
                        <div className="skill-tags">
                            {group.skills.map((skill) => (
                                <span key={skill}>{skill}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
}
