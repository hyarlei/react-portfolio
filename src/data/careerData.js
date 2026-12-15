/**
 * Trajetória profissional transcrita do currículo em PDF.
 * Cada texto tem versão PT/EN para acompanhar o seletor de idioma do site.
 */
export const careerData = [
  {
    id: "jit",
    company: "JIT Technology",
    badge: "Multi-tenant",
    period: { pt: "Mar/2026 – Atual", en: "Mar/2026 – Present" },
    role: {
      pt: "Desenvolvedor Backend · Estágio Curricular",
      en: "Backend Developer · Curricular Internship",
    },
    location: { pt: "Remoto", en: "Remote" },
    highlights: {
      pt: [
        "Rotas críticas para módulos financeiros e de gestão hoteleira com Node.js e TypeScript, aplicando SOLID em ambiente multi-tenant.",
        "Participação em code reviews, GitFlow e cerimônias Scrum, garantindo consistência de dados e qualidade nas entregas.",
      ],
      en: [
        "Critical routes for financial and hotel-management modules with Node.js and TypeScript, applying SOLID in a multi-tenant environment.",
        "Code reviews, GitFlow and Scrum ceremonies to keep data consistent and deliveries reliable.",
      ],
    },
  },
  {
    id: "ideedutec",
    company: "iDEEDUTEC",
    badge: "Next.js",
    period: { pt: "Abr/2026 – Atual", en: "Apr/2026 – Present" },
    role: {
      pt: "Desenvolvedor Full Stack · Contrato",
      en: "Full Stack Developer · Contract",
    },
    location: { pt: "Remoto", en: "Remote" },
    highlights: {
      pt: [
        "Módulos de gestão educacional com Next.js, TypeScript e Chakra UI, com fidelidade aos protótipos do Figma.",
        "Migração do processamento do cliente para o servidor e criação de dashboards e relatórios dinâmicos.",
        "Definição de contratos de API e arquitetura de dados com Nest.js e Prisma ORM.",
      ],
      en: [
        "Educational management modules with Next.js, TypeScript and Chakra UI, matching Figma prototypes.",
        "Moved processing from the client to the server and built dynamic dashboards and reports.",
        "Defined API contracts and data architecture with Nest.js and Prisma ORM.",
      ],
    },
  },
  {
    id: "topshop",
    company: "TopShop",
    badge: "+20% decisões",
    period: { pt: "Fev/2024 – Jul/2025", en: "Feb/2024 – Jul/2025" },
    role: {
      pt: "Analista de Dados e Desenvolvedor de Software",
      en: "Data Analyst & Software Developer",
    },
    location: { pt: "Remoto", en: "Remote" },
    highlights: {
      pt: [
        "Dashboards interativos que contribuíram para melhorar em 20% a tomada de decisão.",
        "Automação da coleta e análise de dados com Python e Pandas, eliminando 10 horas de trabalho manual por semana.",
      ],
      en: [
        "Interactive dashboards that improved decision-making by 20%.",
        "Automated data collection and analysis with Python and Pandas, saving 10 hours of manual work per week.",
      ],
    },
  },
  {
    id: "petwalk",
    company: "PetWalk",
    badge: "Stripe",
    period: { pt: "Jul/2023 – Set/2023", en: "Jul/2023 – Sep/2023" },
    role: {
      pt: "Desenvolvedor Backend",
      en: "Backend Developer",
    },
    location: { pt: "Remoto", en: "Remote" },
    highlights: {
      pt: [
        "Rotas REST com Node.js e Express e integração do gateway de pagamentos Stripe.",
        "Redução de 15% dos bugs em produção por meio de refatoração, Clean Code e testes.",
      ],
      en: [
        "REST routes with Node.js and Express, integrated with the Stripe payment gateway.",
        "Reduced production bugs by 15% through refactoring, Clean Code and tests.",
      ],
    },
  },
  {
    id: "inove",
    company: "INOVE · UFC Quixadá",
    badge: "100+ usuários",
    period: { pt: "Fev/2023 – Jun/2023", en: "Feb/2023 – Jun/2023" },
    role: {
      pt: "Desenvolvedor Backend",
      en: "Backend Developer",
    },
    location: { pt: "Quixadá, CE", en: "Quixadá, CE" },
    highlights: {
      pt: [
        "Projeto e implementação de API escalável e segura, com foco em estabilidade, acessibilidade e experiência de mais de 100 usuários ativos.",
      ],
      en: [
        "Designed and implemented a scalable, secure API focused on stability, accessibility and the experience of 100+ active users.",
      ],
    },
  },
];

export const localize = (value, language) =>
  typeof value === "string" ? value : value?.[language.startsWith("pt") ? "pt" : "en"] ?? value?.pt ?? "";
