// All portfolio content lives here.
// To update the site (new project, new skill, etc.), edit this file only.

export const profile = {
    name: "Mohd Younus Ahmed",
    logo: "YOUNUS PROFILE",
    photo: "/assets/PROFILE.png",
    resume: "/assets/Mohd-Younus-Ahmed-Resume.pdf",
    email: "mohdyounus2004@gmail.com",
    phone: "+91 9704218893",
    github: "https://github.com/ahmed07x-1",
    linkedin: "https://www.linkedin.com/in/mohd-younus-ahmed-5746b9239",
    location: "Hyderabad, India",
    heroText:
        "Full Stack Developer (Java, Spring Boot, React.js, MySQL) and Certified Ethical Hacker (CEH v13). I build secure Spring Boot REST APIs, responsive React + TypeScript interfaces, and ship them with Docker to the cloud.",
    // Titles cycled by the typing effect in the hero section
    roles: [
        "Full Stack Java Developer",
        "Web Developer",
        "Problem Solver",
        "Spring Boot & React Developer",
        "Certified Ethical Hacker (CEH v13)",
    ],
};

export const navLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "education", label: "Education" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
];

export const about = {
    paragraphs: [
        "a Full Stack Developer trained through the NIIT Full Stack Development with GenAI Honours Program, with Certified Ethical Hacker (CEH v13) training and a security-first mindset.",
        "I build and ship complete applications: React + TypeScript front ends, Spring Boot REST APIs secured with JWT and role-based access control, relational database design, API testing with Postman, and Docker deployment to Render and Vercel. My flagship project, MediReach, is a live four-role medicine donation platform.",
    ],
    cards: [
        { title: "Projects", text: "3 live deployed apps" },
        { title: "Certification", text: "CEH v13" },
        { title: "Education", text: "B.E CSE (2021 - 2025)" },
        { title: "Location", text: "Hyderabad, India" },
    ],
};

export const education = [
    {
        title: "Bachelor of Engineering (B.E), Computer Science and Engineering",
        place: "Nawab Shah Alam Khan College of Engineering and Technology",
        period: "2021 - 2025",
    },
    {
        title: "Intermediate (TSBIE)",
        place: "MS Junior College",
        period: "2019 - 2021",
        score: "Percentage: 72%",
    },
    {
        title: "SSC",
        place: "Huda High School",
        period: "2019",
        score: "Percentage: 78%",
    },
];

export const skillGroups = [
    {
        title: "Languages",
        icon: "fa-solid fa-code",
        skills: ["Java (OOP, Collections)", "JavaScript (ES6)", "TypeScript", "SQL", "HTML5", "CSS3"],
    },
    {
        title: "Back-End",
        icon: "fa-solid fa-server",
        skills: [
            "Spring Boot",
            "Spring MVC",
            "Spring Security",
            "JWT Auth",
            "Spring Data JPA / Hibernate",
            "Spring Cloud Gateway",
            "REST API Design",
            "Role-Based Access Control",
            "Spring Mail",
            "OCR API Integration",
            "Maven",
        ],
    },
    {
        title: "Front-End",
        icon: "fa-brands fa-react",
        skills: [
            "React.js",
            "Hooks",
            "Context API",
            "React Router",
            "Axios / Fetch",
            "Responsive Design",
            "Recharts / Chart.js",
            "Vite",
        ],
    },
    {
        title: "Databases",
        icon: "fa-solid fa-database",
        skills: [
            "MySQL",
            "TiDB Cloud",
            "Schema Design",
            "Normalization",
            "ER Diagrams",
            "JOINs & Aggregates",
            "MongoDB",
        ],
    },
    {
        title: "DevOps & Tools",
        icon: "fa-brands fa-docker",
        skills: [
            "Docker",
            "Render",
            "Vercel",
            "Netlify",
            "Git / GitHub",
            "CI/CD via GitHub",
            "Postman",
            "VS Code",
            "Eclipse",
            "MySQL Workbench",
            "Linux Basics",
            "JUnit (learning)",
        ],
    },
    {
        title: "Security",
        icon: "fa-solid fa-shield-halved",
        skills: [
            "CEH v13",
            "JWT Authentication",
            "Authorization Checks",
            "Secret Management",
            "OTP Attempt Limiting",
        ],
    },
];

export const projects = [
    {
        title: "💊 MediReach",
        featured: true,
        badge: "Featured · Full Stack",
        description:
            "Medicine donation platform with four roles (Donor, Verifier, NGO/Clinic, Admin). Donations move through verification, acceptance, collection and distribution. JWT + Spring Security with ownership checks and OTP limits, OCR.space scanning to auto-fill donations, Spring Mail OTP password reset. React on Vercel, Spring Boot API + Gateway in Docker on Render, TiDB database.",
        tech: [
            "React",
            "TypeScript",
            "Spring Boot",
            "Spring Security",
            "JWT",
            "JPA / Hibernate",
            "Cloud Gateway",
            "MySQL / TiDB",
            "Docker",
            "OCR API",
        ],
        demo: "https://medireach-frontend.vercel.app/",
    },
    {
        title: "💰 SpendSense",
        description:
            "Responsive expense tracker built with React Hooks and Context API, with Recharts visualizations of spending by category. Data persisted in localStorage; auto-deployed on Vercel from GitHub.",
        tech: ["React", "Context API", "Recharts", "CSS3", "Vercel"],
        demo: "https://spendsense-expense-tracker.vercel.app/",
    },
    {
        title: "🍔 TastyKart",
        description:
            "Food ordering app with dynamic menu rendering, cart management and order placement, fetching data from a JSON Server REST backend via Axios. Front end on Netlify, backend on Render.",
        tech: ["HTML", "CSS", "JavaScript", "Axios", "JSON Server"],
        demo: "https://tastykart.netlify.app/",
    },
    {
        title: "🍲 Recipe Management System",
        description:
            "Normalized relational schema for users, recipes and ingredients with PK/FK constraints; SQL with JOIN, GROUP BY, ORDER BY and aggregates, full CRUD, validated with an ER diagram.",
        tech: ["MySQL", "SQL", "ER Diagram"],
    },
    {
        title: "🌾 Farm Connect",
        description:
            "Console-based Java application applying core OOP principles: classes, inheritance, polymorphism and encapsulation, with a modular code structure.",
        tech: ["Java", "OOP", "Eclipse"],
    },
];

export const experience = [
    {
        title: "Full Stack Development with GenAI Honours Program",
        place: "NIIT",
        period: "2026 - Present",
        points: [
            "Building and deploying end-to-end apps with React / TypeScript and Java Spring Boot REST APIs",
            "Spring Security, JWT, role-based access control, JPA / Hibernate and Spring Cloud Gateway",
            "MySQL module: schema design, normalization, JOIN, GROUP BY and aggregates; TiDB cloud MySQL",
            "API testing with Postman; Docker and cloud deployment on Render, Vercel and Netlify",
            "Shipped three live projects: MediReach, SpendSense and TastyKart",
        ],
    },
    {
        title: "Academic Instructor – Analytical & Problem Solving",
        place: "Ahmed's Institute, Hyderabad",
        points: [
            "Ran structured problem-solving sessions, breaking complex concepts into clear steps",
            "Tracked individual student performance and adapted teaching to different learning styles",
            "Strengthened communication and troubleshooting skills",
        ],
    },
];

export const certifications = [
    { title: "Certified Ethical Hacker (CEH v13)", icon: "fa-solid fa-shield-halved" },
    {
        title: "Full Stack Development with GenAI Training",
        icon: "fa-solid fa-graduation-cap",
        place: "NIIT",
        period: "In Progress",
    },
];
