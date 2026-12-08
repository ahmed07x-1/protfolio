import { useEffect, useState } from "react";

// Returns the id of the section currently at the top of the screen,
// so the navbar can highlight the matching link.
export default function useActiveSection(ids, offset = 200) {
    const [active, setActive] = useState(ids[0]);

    useEffect(() => {
        const onScroll = () => {
            let current = ids[0];
            ids.forEach((id) => {
                const el = document.getElementById(id);
                if (el && window.scrollY >= el.offsetTop - offset) {
                    current = id;
                }
            });
            setActive(current);
        };

        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, [ids, offset]);

    return active;
}
