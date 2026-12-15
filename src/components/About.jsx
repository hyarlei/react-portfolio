import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { AppConfig } from "../config/appConfig";
import { skillGroups } from "../data/skillsData";

const About = () => {
  const { t } = useTranslation();

  const facts = [
    { icon: FaMapMarkerAlt, label: "Base", value: AppConfig.location },
    { icon: FaEnvelope, label: "Email", value: AppConfig.email },
    { icon: FaPhoneAlt, label: "Telefone", value: AppConfig.phone },
  ];

  return (
    <section name="about" className="paper-section section-spacing">
      <div className="container-shell grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="eyebrow">{t("summaryEyebrow")}</p>
          <h2 className="section-title mt-4">
            {t("aboutTitle1")} <span className="text-accent">{t("aboutTitle2")}</span>
          </h2>

          <p className="mt-7 text-lg leading-relaxed text-ink/80">{t("aboutLead")}</p>
          <p className="mt-4 leading-relaxed text-muted">{t("aboutNote")}</p>

          <div className="mt-10 border-t border-line pt-6">
            <p className="eyebrow">{t("quickFacts")}</p>
            <dl className="mt-4 space-y-3">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-3 text-sm">
                  <Icon className="shrink-0 text-accent" size={15} />
                  <dt className="w-16 shrink-0 text-muted">{label}</dt>
                  <dd className="text-ink/80">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.article
                key={group.id}
                className="card-paper hover-lift p-5"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <div className="flex items-center gap-3 border-b border-line pb-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accentDark">
                    <Icon size={17} />
                  </span>
                  <h3 className="font-display text-base font-semibold text-ink">
                    {t(group.labelKey)}
                  </h3>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
