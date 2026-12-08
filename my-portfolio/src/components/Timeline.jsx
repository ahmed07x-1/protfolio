import Section from "./Section";

// Shared layout for Education, Experience & Training and Certifications.
export default function Timeline({ id, heading, items }) {
    return (
        <Section id={id} className="education">
            <div className="resume-section">
                <h2>{heading}</h2>

                {items.map((item) => (
                    <div className="education-item" key={item.title}>
                        <h3>
                            {item.icon && <i className={item.icon}></i>} {item.title}
                        </h3>

                        {(item.place || item.period) && (
                            <p>
                                {item.place} {item.period && <span>({item.period})</span>}
                                {item.score && <> | {item.score}</>}
                            </p>
                        )}

                        {item.points && (
                            <ul className="item-points">
                                {item.points.map((point) => (
                                    <li key={point}>{point}</li>
                                ))}
                            </ul>
                        )}
                    </div>
                ))}
            </div>
        </Section>
    );
}
