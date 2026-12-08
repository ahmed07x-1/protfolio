import { profile } from "../data/portfolio";
import Section from "./Section";

const contacts = [
    {
        title: "Email",
        icon: "fa-solid fa-envelope",
        text: profile.email,
        href: `mailto:${profile.email}`,
        textClass: "contact-email",
    },
    {
        title: "Phone",
        icon: "fa-solid fa-phone",
        text: profile.phone,
        href: `tel:${profile.phone.replace(/\s/g, "")}`,
    },
    {
        title: "GitHub",
        icon: "fa-brands fa-github",
        text: "Visit GitHub",
        href: profile.github,
        external: true,
    },
    {
        title: "LinkedIn",
        icon: "fa-brands fa-linkedin",
        text: "Visit Profile",
        href: profile.linkedin,
        external: true,
    },
];

export default function Contact() {
    return (
        <Section id="contact" className="contact">
            <h2>Contact Me</h2>

            <div className="contact-container">
                {contacts.map((c) => (
                    <a
                        key={c.title}
                        className="contact-card"
                        href={c.href}
                        {...(c.external ? { target: "_blank", rel: "noopener" } : {})}
                    >
                        <i className={c.icon}></i>
                        <h3>{c.title}</h3>
                        <p className={c.textClass}>{c.text}</p>
                    </a>
                ))}
            </div>
        </Section>
    );
}
