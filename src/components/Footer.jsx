import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { Link } from "react-scroll";
import { useTranslation } from "react-i18next";
import { AppConfig } from "../config/appConfig";

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  const quickLinks = ["home", "about", "experience", "stack", "portfolio", "contact"];

  const socialLinks = [
    {
      name: "GitHub",
      icon: FaGithub,
      url: AppConfig.socialLinks.github,
    },
    {
      name: "LinkedIn",
      icon: FaLinkedin,
      url: AppConfig.socialLinks.linkedin,
    },
    {
      name: "Email",
      icon: FaEnvelope,
      url: `mailto:${AppConfig.email}`,
    },
  ];

  return (
    <footer className="dark-section border-t border-paper/10">
      <div className="container-shell py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.8fr_0.8fr]">
          <div>
            <p className="font-display text-2xl font-bold text-paper">
              &lt;Hyarlei<span className="text-accent">/</span>&gt;
            </p>
            <p className="mt-4 max-w-sm leading-relaxed text-paper/50">
              {t("footerLine")}
            </p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-paper/30">
              {t("footerNote")}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              {t("navigation")}
            </h4>
            <ul className="mt-5 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link}>
                  <Link
                    to={link}
                    smooth
                    duration={500}
                    className="cursor-pointer text-sm text-paper/55 transition-colors hover:text-accent"
                  >
                    {t(link)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              {t("socialMedia")}
            </h4>
            <div className="mt-5 flex gap-3">
              {socialLinks.map(({ name, icon: Icon, url }) => (
                <a
                  key={name}
                  href={url}
                  target={url.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-paper/10 text-paper/60 transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
            <a
              href="/resume.pdf"
              download
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-accent/40 px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-accent transition-colors hover:bg-accent hover:text-white"
            >
              {t("downloadCv")}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-paper/10 pt-6 text-xs text-paper/35">
          <span>© {currentYear} {AppConfig.name}.</span>
          <span className="font-mono">
            {t("builtWith")} React + Tailwind
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
