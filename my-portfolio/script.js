const roles = [
    "Full Stack Java Developer",
    "Web Developer",
    "Problem Solver",
    "Spring Boot & React Developer",
    "Certified Ethical Hacker (CEH v13)"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

const roleElement = document.querySelector(".hero-text h2");

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (!isDeleting) {

        roleElement.textContent =
            currentRole.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentRole.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1200);

            return;
        }

    } else {

        roleElement.textContent =
            currentRole.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            isDeleting = false;

            roleIndex =
                (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeEffect,
        isDeleting ? 50 : 100);
}

typeEffect();

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

});

sections.forEach((section) => {
    section.classList.add("hidden");
    observer.observe(section);
});

const navLinks = document.querySelectorAll("nav ul li a");
const menuToggle = document.querySelector(".menu-toggle");
const navList = document.querySelector(".nav-links");

function setMenu(open) {
    navList.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", open);
    menuToggle.innerHTML = open
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
}

menuToggle.addEventListener("click", () => {
    setMenu(!navList.classList.contains("open"));
});

// Scroll to the section and reveal it straight away, then close the mobile menu
navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
        const href = link.getAttribute("href");
        if (!href.startsWith("#")) {
            // External file (e.g. the resume PDF): let the browser open it
            setMenu(false);
            return;
        }
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        target.classList.add("show");
        target.scrollIntoView({ behavior: "smooth" });
        history.replaceState(null, "", link.getAttribute("href"));
        setMenu(false);
    });
});

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + current
        ) {
            link.classList.add("active");
        }
    });
});
