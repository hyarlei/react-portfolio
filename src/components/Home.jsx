import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FaArrowDown, FaGithub, FaLinkedin } from "react-icons/fa";
import { MdDownload } from "react-icons/md";
import { Link } from "react-scroll";
import { AppConfig } from "../config/appConfig";

const Home = () => {
  const { t } = useTranslation();
  const [displayText, setDisplayText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const fullText = t("fullStackDeveloper");

  useEffect(() => {
    setDisplayText("");
    setCurrentIndex(0);
  }, [fullText]);

  useEffect(() => {
    if (currentIndex > fullText.length) return undefined;

    const timer = setTimeout(() => {
      setDisplayText(fullText.slice(0, currentIndex));
      setCurrentIndex((index) => index + 1);
    }, 70);

    return () => clearTimeout(timer);
  }, [currentIndex, fullText]);

  const facts = [
    { value: "3+", label: t("yearsExp") },
    { value: "05", label: t("companies") },
    { value: "20%", label: t("betterDecisions") },
    { value: "10h", label: t("savedWeekly") },
  ];

  return (
    <section
      name="home"
      className="dark-section relative min-h-screen overflow-hidden"
    >
      <div className="hero-grid absolute inset-0" aria-hidden="true" />
      <motion.div
        className="absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-accent/20 blur-[120px]"
        animate={{ scale: [1, 1.2, 1], opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-teal/20 blur-[140px]"
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.25, 0.5, 0.25] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />

      <div className="container-shell relative z-10 grid min-h-screen items-center gap-14 pb-24 pt-28 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_#ff5a36]" />
            <p className="eyebrow-light">{t("available")}</p>
          </div>

          <h1 className="display mt-7 text-[3.4rem] leading-[0.95] sm:text-7xl lg:text-[5.5rem]">
            Hyarlei
            <br />
            <span className="text-accent">Silva</span>{" "}
            <span className="ml-3 align-top font-mono text-sm font-normal tracking-normal text-paper/40 sm:text-base">
              Freitas
            </span>
          </h1>

          <div className="mt-7 flex min-h-[2rem] items-center font-mono text-sm text-paper/70 sm:text-base">
            <span className="mr-2 text-accent">&gt;</span>
            <span>{displayText}</span>
            <motion.span
              className="ml-1 inline-block h-5 w-2 bg-accent"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/60 sm:text-lg">
            {t("heroLead")}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              to="portfolio"
              smooth
              duration={500}
              className="btn-primary cursor-pointer"
            >
              {t("viewProjects")}
              <FaArrowDown size={14} />
            </Link>
            <a href="/resume.pdf" download className="btn-ghost-light">
              <MdDownload size={17} />
              {t("downloadCv")}
            </a>
          </div>

          <div className="mt-10 flex items-center gap-5 text-paper/45">
            <a
              href={AppConfig.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="transition-colors hover:text-accent"
            >
              <FaGithub size={20} />
            </a>
            <a
              href={AppConfig.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="transition-colors hover:text-accent"
            >
              <FaLinkedin size={20} />
            </a>
            <span className="font-mono text-[11px] uppercase tracking-widest">
              {t("location")}
            </span>
          </div>
        </motion.div>

        <motion.aside
          className="card-dark p-6 sm:p-8"
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
        >
          <div className="flex items-start justify-between border-b border-paper/10 pb-5">
            <div>
              <p className="eyebrow-light">{t("profileCard")}</p>
              <p className="mt-2 font-display text-xl font-semibold text-paper">
                {AppConfig.name}
              </p>
            </div>
            <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[10px] text-accent">
              PDF / 2026
            </span>
          </div>

          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-paper/10 sm:mt-6 mt-5">
            {facts.map((fact) => (
              <div key={fact.label} className="bg-ink/95 p-4 sm:p-5">
                <p className="font-display text-2xl font-bold text-accent sm:text-3xl">
                  {fact.value}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-paper/45">
                  {fact.label}
                </p>
              </div>
            ))}
          </div>

          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between gap-4 border-b border-paper/10 pb-3">
              <dt className="text-paper/40">{t("focus")}</dt>
              <dd className="text-right text-paper/80">
                Node.js · Nest.js · React
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-paper/10 pb-3">
              <dt className="text-paper/40">Email</dt>
              <dd className="text-right text-paper/80">{AppConfig.email}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-paper/40">Base</dt>
              <dd className="text-right text-paper/80">{AppConfig.location}</dd>
            </div>
          </dl>
        </motion.aside>
      </div>

      <Link
        to="about"
        smooth
        duration={500}
        aria-label="Ir para a próxima seção"
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 cursor-pointer text-paper/40 transition-colors hover:text-accent"
      >
        <FaArrowDown size={20} />
      </Link>
    </section>
  );
};

export default Home;
