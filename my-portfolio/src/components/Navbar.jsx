import { useState } from "react";
import { navLinks, profile } from "../data/portfolio";
import useActiveSection from "../hooks/useActiveSection";
import { scrollToSection } from "./Section";

const sectionIds = navLinks.map((link) => link.id);

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const active = useActiveSection(sectionIds);

    const goTo = (e, id) => {
        e.preventDefault();
        scrollToSection(id);
        history.replaceState(null, "", `#${id}`);
        setMenuOpen(false);
    };

    return (
        <nav className="navbar">
            <h2 className="logo">{profile.logo}</h2>

            <button
                className="menu-toggle"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((open) => !open)}
            >
                <i className={menuOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars"}></i>
            </button>

            <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
                {navLinks.map((link) => (
                    <li key={link.id}>
                        <a
                            href={`#${link.id}`}
                            className={active === link.id ? "active" : ""}
                            onClick={(e) => goTo(e, link.id)}
                        >
                            {link.label}
                        </a>
                    </li>
                ))}
                <li>
                    <a
                        href={profile.resume}
                        target="_blank"
                        rel="noopener"
                        className="nav-resume"
                        onClick={() => setMenuOpen(false)}
                    >
                        <i className="fa-solid fa-file-arrow-down"></i> Resume
                    </a>
                </li>
            </ul>
        </nav>
    );
}
