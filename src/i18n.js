import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";

const pt = {
  home: "Início",
  about: "Sobre",
  portfolio: "Projetos",
  experience: "Trajetória",
  stack: "Stack",
  contact: "Contato",
  language: "Idioma",

  available: "Disponível para remoto",
  downloadCv: "Baixar currículo",
  viewProjects: "Ver projetos",

  heroEyebrow: "DESENVOLVEDOR FULL STACK · NODE.JS · NEST.JS · REACT · NEXT.JS",
  fullStackDeveloper: "Desenvolvedor Full Stack",
  heroLead:
    "Mais de 3 anos construindo e modernizando aplicações web. Especialista em JavaScript/TypeScript, com atuação em Node.js, C#, Nest.js, React e Next.js.",
  yearsExp: "anos de experiência",
  companies: "empresas no currículo",
  betterDecisions: "melhoria na decisão",
  savedWeekly: "horas/semana economizadas",
  profileCard: "Ficha profissional",
  focus: "Foco",

  summaryEyebrow: "01 / RESUMO",
  aboutTitle1: "Sobre",
  aboutTitle2: "mim",
  aboutLead:
    "Desenvolvedor Full Stack com mais de 3 anos de experiência na construção e modernização de aplicações web. Atuo em APIs, sistemas multi-tenant, dashboards, automações com Python, PostgreSQL e MongoDB.",
  aboutNote:
    "Do backend ao frontend, passando por dados e infraestrutura: gosto de construir sistemas claros, testáveis e que entregam valor real para o negócio.",
  skillBackend: "Backend",
  skillFrontend: "Frontend",
  skillData: "Dados & infraestrutura",
  skillPractices: "Práticas",
  quickFacts: "Em resumo",
  location: "Itapiúna, CE · Remoto",

  careerEyebrow: "02 / TRAJETÓRIA",
  careerTitle1: "Experiência",
  careerTitle2: "profissional",
  careerLead:
    "Da primeira API acadêmica aos módulos financeiros multi-tenant: uma trajetória feita de código, revisão e colaboração.",
  careerSide: "2023 — 2026",
  careerSideText: "Cinco experiências em produtos web, dados e pagamentos.",

  educationEyebrow: "03 / FORMAÇÃO & IDIOMAS",
  educationTitle: "Formação e idiomas",
  degree: "Bacharelado em Sistemas de Informação",
  university: "Universidade Federal do Ceará",
  degreePeriod: "jan/2022 – dez/2027 (previsão)",
  languagesTitle: "Idiomas",
  languagesValue:
    "Português nativo · Inglês básico/intermediário em desenvolvimento",

  stackEyebrow: "04 / STACK",
  stackTitle1: "Competências",
  stackTitle2: "técnicas",
  stackLead:
    "As ferramentas e práticas que uso no dia a dia, organizadas exatamente como no currículo.",

  portfolioEyebrow: "05 / PROJETOS",
  portfolioTitle1: "Projetos",
  portfolioTitle2: "selecionados",
  checkOutWork:
    "Alguns trabalhos recentes onde a arquitetura encontrou produto.",
  viewDemo: "Ver demo",
  viewCode: "Ver código",
  demo: "Demo",
  code: "Código",

  contactEyebrow: "06 / CONTATO",
  contactTitle: "Vamos trabalhar",
  contactTitle1: "juntos?",
  contactDescription:
    "Estou disponível para conversar sobre desafios em Node.js, Nest.js, React e Next.js — remotamente, de Itapiúna para o mundo.",
  contactChannels: "Canais de contato",
  availabilityTitle: "Disponibilidade",
  availabilityText:
    "Disponível para entrevistas técnicas e início imediato, de forma remota.",
  enterName: "Nome / Empresa",
  yourEmail: "Email profissional",
  yourMessage: "Mensagem",
  message: "Gostaríamos de agendar uma conversa...",
  sendMessage: "Enviar proposta",
  sendMessage1: "Enviar mensagem",
  sending: "Enviando...",
  formErrorName: "Por favor, preencha todos os campos.",
  formErrorEmail: "Por favor, insira um email válido.",
  formSuccess: "Mensagem enviada com sucesso! 🚀",
  formErrorGeneric: "Não foi possível enviar. Tente novamente ou use o email.",
  responseNote: "Respondo rapidamente mensagens de recrutadores e times de produto.",

  navigation: "Navegação",
  socialMedia: "Redes sociais",
  builtWith: "Feito com",
  footerLine: "Código, café e atenção aos detalhes.",
  footerNote: "Itapiúna, CE · Trabalhando remotamente.",
};

const en = {
  home: "Home",
  about: "About",
  portfolio: "Projects",
  experience: "Career",
  stack: "Stack",
  contact: "Contact",
  language: "Language",

  available: "Open to remote",
  downloadCv: "Download CV",
  viewProjects: "View projects",

  heroEyebrow: "FULL STACK DEVELOPER · NODE.JS · NEST.JS · REACT · NEXT.JS",
  fullStackDeveloper: "Full Stack Developer",
  heroLead:
    "Over 3 years building and modernizing web applications. Specialist in JavaScript/TypeScript, working with Node.js, C#, Nest.js, React and Next.js.",
  yearsExp: "years of experience",
  companies: "companies on my CV",
  betterDecisions: "better decision-making",
  savedWeekly: "hours/week saved",
  profileCard: "Profile sheet",
  focus: "Focus",

  summaryEyebrow: "01 / SUMMARY",
  aboutTitle1: "About",
  aboutTitle2: "me",
  aboutLead:
    "Full Stack Developer with over 3 years building and modernizing web applications. Experienced in APIs, multi-tenant systems, dashboards, Python automations, PostgreSQL and MongoDB.",
  aboutNote:
    "From backend to frontend, through data and infrastructure: I like building clear, testable systems that deliver real business value.",
  skillBackend: "Backend",
  skillFrontend: "Frontend",
  skillData: "Data & infrastructure",
  skillPractices: "Practices",
  quickFacts: "At a glance",
  location: "Itapiúna, CE · Remote",

  careerEyebrow: "02 / CAREER",
  careerTitle1: "Professional",
  careerTitle2: "experience",
  careerLead:
    "From the first academic API to multi-tenant financial modules: a career built with code, reviews and collaboration.",
  careerSide: "2023 — 2026",
  careerSideText: "Five experiences across web products, data and payments.",

  educationEyebrow: "03 / EDUCATION & LANGUAGES",
  educationTitle: "Education & languages",
  degree: "B.Sc. in Information Systems",
  university: "Federal University of Ceará",
  degreePeriod: "Jan/2022 – Dec/2027 (expected)",
  languagesTitle: "Languages",
  languagesValue: "Native Portuguese · Basic/intermediate English in progress",

  stackEyebrow: "04 / STACK",
  stackTitle1: "Technical",
  stackTitle2: "skills",
  stackLead:
    "The tools and practices I use every day, organized exactly like on my CV.",

  portfolioEyebrow: "05 / PROJECTS",
  portfolioTitle1: "Selected",
  portfolioTitle2: "projects",
  checkOutWork: "Recent work where architecture met product.",
  viewDemo: "View demo",
  viewCode: "View code",
  demo: "Demo",
  code: "Code",

  contactEyebrow: "06 / CONTACT",
  contactTitle: "Let's work",
  contactTitle1: "together?",
  contactDescription:
    "I'm open to talking about Node.js, Nest.js, React and Next.js challenges — remotely, from Itapiúna to anywhere.",
  contactChannels: "Contact channels",
  availabilityTitle: "Availability",
  availabilityText: "Available for technical interviews and immediate onboarding, remotely.",
  enterName: "Name / Company",
  yourEmail: "Professional email",
  yourMessage: "Message",
  message: "We'd like to schedule a conversation...",
  sendMessage: "Send proposal",
  sendMessage1: "Send message",
  sending: "Sending...",
  formErrorName: "Please fill in every field.",
  formErrorEmail: "Please enter a valid email.",
  formSuccess: "Message sent successfully! 🚀",
  formErrorGeneric: "Could not send it. Please try again or use my email.",
  responseNote: "I reply quickly to recruiters and product teams.",

  navigation: "Navigation",
  socialMedia: "Social",
  builtWith: "Built with",
  footerLine: "Code, coffee and attention to detail.",
  footerNote: "Itapiúna, CE · Working remotely.",
};

i18n.use(LanguageDetector).use(initReactI18next).init({
  resources: { pt: { translation: pt }, en: { translation: en } },
  fallbackLng: "pt",
  load: "languageOnly",
  debug: false,
  interpolation: { escapeValue: false },
});

export default i18n;
