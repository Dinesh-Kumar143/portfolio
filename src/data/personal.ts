import { PersonalInfo } from "../types";

export const personalInfo: PersonalInfo = {
    name: "Dinesh Kumar",
    displayName: "Dinesh.Kumar",
    initials: "DK",
    title: "Full-Stack Developer",
    location: "Karachi, Pakistan",
    remoteLabel: "Remote OK",
    bio: "Full-stack developer with experience building and hardening production APIs. I've designed and shipped a full-stack expense-tracking platform (React Native + React + Node.js/Express) with a Redis cache-aside layer, parallel Prisma/raw-SQL analytics queries, and ownership-scoped queries to prevent IDOR — backed by hands-on QA automation experience (Selenium, pytest) that shapes how I test and secure what I build.",
    tagline: "reliable, secure products.",
    email: "Dineshnarwani175@gmail.com",
    phone: "+92 336-3802440",
    company: "Seeking backend-focused / full-stack roles",
    education: "B.S. Computer Science (GPA 3.14), University of Karachi",
    focus: "Backend-Focused Full Stack Engineering",
    availableFrom: "Available",
    imageSrc: "/profile.png",
    CVPath: "/resume.pdf",
    stats: [
        { num: "1+", label: "Years Experience" },
    ],
    socials: [
        { label: "GitHub", href: "https://github.com/Dinesh-Kumar143", shortLabel: "Gh" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/dinesh-kumar17/", shortLabel: "Li" },
    ],
    facts: [
    ],
    aboutParagraphs: [
        "I'm a <strong>full-stack developer</strong> based in Karachi who enjoys building and hardening production APIs — from designing secure backend systems and REST APIs to building responsive React and React Native frontends.",

        "My flagship project is a full-stack expense-tracking platform spanning React Native, React and Node.js/Express, with a Redis cache-aside layer, parallel Prisma/raw-SQL analytics queries, and ownership-scoped queries to prevent IDOR. I also bring hands-on QA automation experience — Selenium WebDriver and pytest integrated into CI/CD pipelines — which directly shapes how carefully I test and secure what I build.",

        "I've worked across SQA and full-stack internships, refactoring production Next.js APIs, implementing JWT + bcrypt RBAC systems, containerizing services with Docker, and automating regression testing. I'm always looking to deepen my backend expertise and contribute to impactful, secure software."
        ,
    ],
};