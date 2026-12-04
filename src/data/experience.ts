import { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: 1,
    period: "Jul 2026 — Oct 2026",
    company: "Authentik Solutions",
    location: "Karachi, Pakistan",
    role: "Software Quality Assurance (SQA) Intern",
    bullets: [
      "Kaizen Paints – Line Controller: Built a Python TCP simulator (token camera, serial camera with GS1 strings, printer, MySQL token store) enabling end-to-end Line Controller testing without hardware; covered 5 scenarios and exposed GS1 Parser defects during testing.",
      "DRAP Serialization System: Built a custom printer/camera hardware simulator for the Serializer software; used it to validate serialization APIs and batch creation, catching 17+ defects before release.",
      "PSPC (Pakistan Security Printing Corporation): Audited 6 frontend modules and backend database operations across two engagements; profiled 6 frontend modules with DevTools and found 6 redundant API calls re-fetching massive data on every load, documenting fixes expected to cut payload by 40%.",
      "FBR Beverages: Tested 3 core modules, logging 12+ defects pre-release and verifying fixes before sign-off.",
      "Automated regression and integration checks for production releases with Selenium WebDriver and Python (pytest), integrated into a GitHub Actions CI/CD pipeline, cutting manual testing time by 30%.",
    ],
  },
  {
    id: 2,
    period: "Jan 2026 — Feb 2026",
    company: "ThreatCure",
    location: "Karachi, Pakistan",
    role: "Full-Stack Web Developer Intern",
    bullets: [
      "Refactored 5+ backend API modules in a production Next.js application, reducing response latency by 25%.",
      "Implemented JWT + bcrypt RBAC (admin/employee) with server-side middleware on 8 routes so employee tokens cannot reach admin endpoints; verified with Postman responses.",
      "Containerized 4 MongoDB services with Docker Compose, cutting environment setup time by an estimated 70%.",
    ],
  },
  {
    id: 3,
    period: "jan 2023 — Dec-2025",
    company: "Self-Employed / University Projects",
    location: "Karachi, Sindh, Pakistan",
    role: "Full Stack Web Developer",
    bullets: [
      "Developed and deployed multiple full-stack web applications using the MERN stack and Next.js, focusing on scalable architecture, clean code practices, and responsive user interfaces.",
      "Designed and implemented secure authentication and authorization systems using JWT, bcrypt, and cookies, ensuring robust access control and data security.",
      "Built and integrated RESTful APIs and third-party services, enabling real-time data processing, dynamic content updates, and enhanced application functionality.",
      "Managed the complete development lifecycle from requirement analysis and system design to testing and deployment, demonstrating strong problem-solving and independent development skills.",
      "Collaborated on academic and personal projects using Git and structured workflows, while continuously adopting modern tools and best practices to improve performance, scalability, and maintainability."
    ],
    
  },
];