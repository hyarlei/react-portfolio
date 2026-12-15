import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { localize } from "../data/careerData";
import { portfolioProjects } from "../data/portfolioData";
import SectionHeader from "./ui/SectionHeader";

const Portfolio = () => {
  const { t, i18n } = useTranslation();

  return (
    <section name="portfolio" className="paper-section section-spacing">
      <div className="container-shell">
        <SectionHeader
          eyebrow={t("portfolioEyebrow")}
          title={t("portfolioTitle1")}
          highlightedText={t("portfolioTitle2")}
          description={t("checkOutWork")}
          centered={false}
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {portfolioProjects.map((project, index) => (
            <motion.article
              key={project.id}
              className="card-paper hover-lift flex flex-col overflow-hidden"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <div className="relative h-52 overflow-hidden bg-ink">
                <img
                  src={project.src}
                  alt={project.title}
                  className="h-full w-full object-cover opacity-90 transition-transform duration-500 hover:scale-105"
                />
                <span className="tag tag-accent absolute left-4 top-4 bg-surface/95">
                  {project.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-semibold text-ink">
                  {project.title}
                </h3>
                {project.period && (
                  <p className="mt-1.5 font-mono text-[11px] uppercase tracking-wider text-accentDark">
                    {localize(project.period, i18n.language)}
                  </p>
                )}
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech.name} className="tag">
                      <tech.icon className={`mr-1.5 ${tech.color}`} size={12} />
                      {tech.name}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex gap-2 border-t border-line pt-6">
                  {project.demoLink && (
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary flex-1 !py-2.5 text-xs"
                    >
                      <FaExternalLinkAlt size={12} />
                      {t("viewDemo")}
                    </a>
                  )}
                  {project.codeLink && (
                    <a
                      href={project.codeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost flex-1 !py-2.5 text-xs"
                    >
                      <FaGithub size={13} />
                      {t("viewCode")}
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <p className="text-sm text-muted">{t("checkOutWork")}</p>
          <a
            href="https://github.com/hyarlei"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accentDark transition-colors hover:text-accent"
          >
            github.com/hyarlei
            <FaExternalLinkAlt size={12} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
