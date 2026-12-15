import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { FaGraduationCap, FaLanguage } from "react-icons/fa";
import { careerData, localize } from "../data/careerData";
import SectionHeader from "./ui/SectionHeader";

const Career = () => {
  const { t, i18n } = useTranslation();
  const language = i18n.language;

  return (
    <section
      name="experience"
      className="paper-section section-spacing border-t border-line"
    >
      <div className="container-shell">
        <SectionHeader
          eyebrow={t("careerEyebrow")}
          title={t("careerTitle1")}
          highlightedText={t("careerTitle2")}
          description={t("careerLead")}
          centered={false}
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-[180px_1fr] lg:gap-16">
          <div className="self-start lg:sticky lg:top-28">
            <p className="font-display text-2xl font-bold text-accent">
              {t("careerSide")}
            </p>
            <p className="mt-3 max-w-[200px] text-sm leading-relaxed text-muted">
              {t("careerSideText")}
            </p>
          </div>

          <ol className="relative border-l border-line pl-8 sm:pl-10">
            {careerData.map((job, index) => (
              <li key={job.id} className="relative pb-12 last:pb-0">
                <span className="absolute -left-[38px] top-1.5 h-3 w-3 rounded-full border-[3px] border-paper bg-accent sm:-left-[46px]" />

                <motion.article
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="hover-lift rounded-2xl border border-line bg-surface p-6 sm:p-7"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-ink">
                        {job.company}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-accentDark">
                        {localize(job.role, language)}
                      </p>
                    </div>
                    <span className="tag tag-accent">{job.badge}</span>
                  </div>

                  <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-muted">
                    {localize(job.period, language)} · {localize(job.location, language)}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {localize(job.highlights, language).map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-3 text-sm leading-relaxed text-ink/75"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          <article className="card-paper p-7">
            <div className="flex items-center gap-3">
              <FaGraduationCap className="text-accent" size={20} />
              <p className="eyebrow">{t("educationEyebrow")}</p>
            </div>
            <h3 className="mt-5 font-display text-xl font-semibold text-ink">
              {t("educationTitle")}
            </h3>
            <p className="mt-5 font-medium text-ink/85">{t("degree")}</p>
            <p className="mt-1 text-sm text-muted">{t("university")}</p>
            <p className="mt-4 font-mono text-xs text-accentDark">
              {t("degreePeriod")}
            </p>
          </article>

          <article className="card-paper p-7">
            <div className="flex items-center gap-3">
              <FaLanguage className="text-accent" size={20} />
              <p className="eyebrow">{t("languagesTitle")}</p>
            </div>
            <p className="mt-5 leading-relaxed text-ink/80">
              {t("languagesValue")}
            </p>
            <div className="mt-6 space-y-3">
              <div>
                <div className="flex justify-between text-xs text-muted">
                  <span>Português</span>
                  <span>Nativo</span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-line">
                  <div className="h-full w-full rounded-full bg-accent" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs text-muted">
                  <span>English</span>
                  <span>Basic / Intermediate</span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-line">
                  <div className="h-full w-1/2 rounded-full bg-teal" />
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Career;
