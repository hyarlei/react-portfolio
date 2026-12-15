import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { skillGroups } from "../data/skillsData";
import SectionHeader from "./ui/SectionHeader";

const Experience = () => {
  const { t } = useTranslation();

  return (
    <section name="stack" className="dark-section section-spacing">
      <div className="container-shell">
        <SectionHeader
          light
          eyebrow={t("stackEyebrow")}
          title={t("stackTitle1")}
          highlightedText={t("stackTitle2")}
          description={t("stackLead")}
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.article
                key={group.id}
                className="card-dark p-6"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <div className="flex items-center gap-3 border-b border-paper/10 pb-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/15 text-accent">
                    <Icon size={17} />
                  </span>
                  <h3 className="font-display text-base font-semibold text-paper">
                    {t(group.labelKey)}
                  </h3>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-paper/10 bg-paper/[0.04] px-2.5 py-1.5 font-mono text-[11px] leading-none text-paper/70"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-10 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-paper/35">
          Clean Code · Testes · Code Review · Scrum · Modelagem de Dados
        </p>
      </div>
    </section>
  );
};

export default Experience;
