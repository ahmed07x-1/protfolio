import { useEffect, useState } from "react";

// Types each word letter by letter, pauses, deletes it, then moves to the next word.
export default function useTypingEffect(words, { typeSpeed = 100, deleteSpeed = 50, pause = 1200 } = {}) {
    const [text, setText] = useState("");
    const [wordIndex, setWordIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const word = words[wordIndex];
        let delay = isDeleting ? deleteSpeed : typeSpeed;

        if (!isDeleting && text === word) {
            delay = pause;
        }

        const timer = setTimeout(() => {
            if (!isDeleting && text === word) {
                setIsDeleting(true);
            } else if (isDeleting && text === "") {
                setIsDeleting(false);
                setWordIndex((i) => (i + 1) % words.length);
            } else {
                setText(word.substring(0, text.length + (isDeleting ? -1 : 1)));
            }
        }, delay);

        return () => clearTimeout(timer);
    }, [text, isDeleting, wordIndex, words, typeSpeed, deleteSpeed, pause]);

    return text;
}
