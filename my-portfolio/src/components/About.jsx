import { about, profile } from "../data/portfolio";
import Section from "./Section";

export default function About() {
    const [intro, ...rest] = about.paragraphs;

    return (
        <Section id="about" className="about">
            <div className="about-container">
                <div className="about-image">
                    <img src={profile.photo} alt="About me" />
                </div>

                <div className="about-text">
                    <h2>About Me</h2>

                    <p>
                        I am <span>{profile.name}</span>, {intro}
                    </p>
                    {rest.map((text) => (
                        <p key={text}>{text}</p>
                    ))}

                    <div className="about-info">
                        {about.cards.map((card) => (
                            <div className="info-card" key={card.title}>
                                <h3>{card.title}</h3>
                                <p>{card.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    );
}
