import PetWalk from "../assets/portfolio/PetWalk.png";
import ideedutec from "../assets/portfolio/ideedutec.jpg";
import guesto from "../assets/portfolio/guesto.jpg";
import { FaBuilding, FaLayerGroup, FaNodeJs, FaReact, FaServer } from "react-icons/fa";
import {
  SiChakraui,
  SiNestjs,
  SiNextdotjs,
  SiPrisma,
  SiTypescript,
} from "react-icons/si";

export const portfolioProjects = [
  {
    id: 1,
    title: "iDEEDUTEC · Diário Online",
    category: "Contrato · Full Stack",
    period: { pt: "Abr/2026 – Atual", en: "Apr/2026 – Present" },
    description:
      "Sistema de gestão educacional com módulos em Next.js, TypeScript e Chakra UI, com fidelidade aos protótipos do Figma. Processamento migrado para o servidor, dashboards dinâmicos e contratos de API com Nest.js e Prisma ORM.",
    src: ideedutec,
    demoLink: "https://dev-app.ideedutec.com/",
    codeLink: "",
    technologies: [
      { name: "Next.js", icon: SiNextdotjs, color: "text-ink" },
      { name: "TypeScript", icon: SiTypescript, color: "text-blue-600" },
      { name: "Chakra UI", icon: SiChakraui, color: "text-teal" },
      { name: "Nest.js", icon: SiNestjs, color: "text-red-600" },
      { name: "Prisma", icon: SiPrisma, color: "text-muted" },
    ],
  },
  {
    id: 2,
    title: "Guesto · Gestão Hoteleira",
    category: "JIT · Estágio",
    period: { pt: "Mar/2026 – Atual", en: "Mar/2026 – Present" },
    description:
      "PMS para redes hoteleiras com reservas, check-in/check-out, UHs e controle financeiro. Rotas críticas em Node.js e TypeScript com SOLID em ambiente multi-tenant, além de code reviews, GitFlow e Scrum.",
    src: guesto,
    demoLink: "https://comercial.guesto.com.br/",
    codeLink: "",
    technologies: [
      { name: "Node.js", icon: FaNodeJs, color: "text-green-600" },
      { name: "TypeScript", icon: SiTypescript, color: "text-blue-600" },
      { name: "APIs REST", icon: FaServer, color: "text-muted" },
      { name: "Multi-tenant", icon: FaBuilding, color: "text-teal" },
      { name: "SOLID", icon: FaLayerGroup, color: "text-accentDark" },
    ],
  },
  {
    id: 3,
    title: "PetWalk Pay",
    category: "Back end",
    period: { pt: "Jul/2023 – Set/2023", en: "Jul/2023 – Sep/2023" },
    description:
      "Gateway de pagamentos para um aplicativo de passeio com pets: rotas REST em Node.js/Express com integração Stripe e foco em confiabilidade.",
    src: PetWalk,
    demoLink: "https://app.petwalk.com.br",
    codeLink: "https://github.com/hyarlei/petwalk-pay.git",
    technologies: [
      { name: "React", icon: FaReact, color: "text-blue-600" },
      { name: "Node.js", icon: FaNodeJs, color: "text-green-600" },
      { name: "TypeScript", icon: SiTypescript, color: "text-blue-700" },
    ],
  },
];
