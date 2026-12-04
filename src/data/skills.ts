import { SkillGroup } from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    icon: "🖥",
    iconBg: "bg-blue-50",
    barColor: "bg-blue-600",
    skills: [
      { name: "React", percentage: 95 },
      { name: "React Native (Expo)", percentage: 85 },
      { name: "Next.js", percentage: 90 },
      { name: "Tailwind CSS", percentage: 90 },
      { name: "Redux Toolkit", percentage: 80 },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    icon: "⚙️",
    iconBg: "bg-orange-50",
    barColor: "bg-[#c8622a]",
    skills: [
      { name: "Node.js / Express", percentage: 93 },
      { name: "REST API Design", percentage: 90 },
      { name: "JWT / bcrypt", percentage: 88 },
      { name: "RBAC", percentage: 85 },
    ],
  },
  {
    id: "database",
    label: "Data & Caching",
    icon: "🗄",
    iconBg: "bg-green-50",
    barColor: "bg-green-600",
    skills: [
      { name: "PostgreSQL", percentage: 90 },
      { name: "Prisma ORM", percentage: 90 },
      { name: "MongoDB / Mongoose", percentage: 90 },
      { name: "Redis (Upstash)", percentage: 86 },
      { name: "Database Migrations", percentage: 85 },
    ],
  },
  {
    id: "devops",
    label: "DevOps & Testing",
    icon: "☁️",
    iconBg: "bg-purple-50",
    barColor: "bg-purple-600",
    skills: [
      { name: "Docker", percentage: 80 },
      { name: "Git / GitHub Actions (CI/CD)", percentage: 85 },
      { name: "Vercel", percentage: 80 },
      { name: "Postman", percentage: 85 },
      { name: "Selenium WebDriver", percentage: 85 },
      { name: "pytest", percentage: 80 },
    ],
  },
  {
    id: "languages",
    label: "Languages",
    icon: "🧠",
    iconBg: "bg-pink-50",
    barColor: "bg-pink-600",
    skills: [
      { name: "JavaScript", percentage: 95 },
      { name: "TypeScript", percentage: 88 },
      { name: "Python", percentage: 80 },
      { name: "SQL", percentage: 85 },
    ],
  },
];