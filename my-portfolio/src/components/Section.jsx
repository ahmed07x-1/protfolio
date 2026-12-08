import { useEffect, useRef, useState } from "react";

export const REVEAL_EVENT = "reveal-section";

// Ask a section to appear immediately (used when a nav link is clicked).
export function revealSection(id) {
    window.dispatchEvent(new CustomEvent(REVEAL_EVENT, { detail: id }));
}

// Show a section and scroll so its top sits just below the sticky navbar.
// offsetTop is used (not getBoundingClientRect) so the fade-in slide
// animation does not shift where we land.
export function scrollToSection(id) {
    const el = document.getElementById(id);
    if (!el) return;
    revealSection(id);
    const navHeight = document.querySelector(".navbar")?.offsetHeight ?? 0;
    window.scrollTo({ top: el.offsetTop - navHeight, behavior: "smooth" });
}

// A <section> that fades in the first time it scrolls into view.
export default function Section({ id, className = "", children }) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setVisible(true);
                observer.disconnect();
            }
        });
        observer.observe(ref.current);

        const onReveal = (e) => {
            if (e.detail === id) setVisible(true);
        };
        window.addEventListener(REVEAL_EVENT, onReveal);

        return () => {
            observer.disconnect();
            window.removeEventListener(REVEAL_EVENT, onReveal);
        };
    }, [id]);

    return (
        <section ref={ref} id={id} className={`${className} ${visible ? "show" : "hidden"}`}>
            {children}
        </section>
    );
}
