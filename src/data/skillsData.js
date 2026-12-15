import { FaCheckDouble, FaDatabase, FaLayerGroup, FaServer } from "react-icons/fa";

/** Competências organizadas exatamente como no currículo em PDF. */
export const skillGroups = [
  {
    id: "backend",
    labelKey: "skillBackend",
    icon: FaServer,
    items: [
      "Node.js",
      "TypeScript",
      "Nest.js",
      "Express",
      "Python",
      "FastAPI",
      "APIs REST",
      "JWT",
      "Prisma ORM",
      "SOLID",
    ],
  },
  {
    id: "frontend",
    labelKey: "skillFrontend",
    icon: FaLayerGroup,
    items: [
      "React",
      "Next.js",
      "Vue.js",
      "Chakra UI",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "Figma",
    ],
  },
  {
    id: "data",
    labelKey: "skillData",
    icon: FaDatabase,
    items: [
      "PostgreSQL",
      "MongoDB",
      "SQL",
      "Pandas",
      "Docker",
      "AWS",
      "Git",
      "GitHub",
    ],
  },
  {
    id: "practices",
    labelKey: "skillPractices",
    icon: FaCheckDouble,
    items: [
      "Clean Code",
      "Testes",
      "Code Review",
      "Scrum",
      "Modelagem de Dados",
    ],
  },
];
