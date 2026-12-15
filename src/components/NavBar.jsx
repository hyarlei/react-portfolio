import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FaBars, FaGlobe, FaTimes } from "react-icons/fa";
import { Link } from "react-scroll";

const NavBar = () => {
  const [navOpen, setNavOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const changeLanguage = (language) => {
    i18n.changeLanguage(language);
    setDropdownOpen(false);
    setNavOpen(false);
  };

  const links = ["home", "about", "experience", "stack", "portfolio", "contact"];
  const linkColor = scrolled
    ? "text-ink/65 hover:text-accent"
    : "text-paper/70 hover:text-accent";

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-line bg-paper/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container-shell flex h-20 items-center justify-between">
        <Link
          to="home"
          smooth
          duration={500}
          className={`cursor-pointer font-display text-xl font-bold tracking-tight sm:text-2xl ${
            scrolled ? "text-ink" : "text-paper"
          }`}
        >
          &lt;Hyarlei<span className="text-accent">/</span>&gt;
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link}
              to={link}
              smooth
              duration={500}
              className={`cursor-pointer rounded-full px-3 py-2 text-sm font-medium transition-colors ${linkColor}`}
            >
              {t(link)}
            </Link>
          ))}

          <div className="relative ml-3">
            <button
              type="button"
              onClick={() => setDropdownOpen((open) => !open)}
              aria-expanded={dropdownOpen}
              aria-label={t("language")}
              className={`flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-medium transition-colors ${
                scrolled
                  ? "border-line text-ink/70 hover:border-accent hover:text-accent"
                  : "border-paper/20 text-paper/70 hover:border-accent hover:text-accent"
              }`}
            >
              <FaGlobe size={14} />
              {i18n.language.toUpperCase()}
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 top-full mt-2 w-36 overflow-hidden rounded-xl border border-line bg-surface p-1 shadow-card">
                <button
                  type="button"
                  onClick={() => changeLanguage("pt")}
                  className="block w-full rounded-lg px-3 py-2 text-left text-sm text-ink/75 transition-colors hover:bg-accent/10 hover:text-accentDark"
                >
                  🇧🇷 Português
                </button>
                <button
                  type="button"
                  onClick={() => changeLanguage("en")}
                  className="block w-full rounded-lg px-3 py-2 text-left text-sm text-ink/75 transition-colors hover:bg-accent/10 hover:text-accentDark"
                >
                  🇺🇸 English
                </button>
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setNavOpen((open) => !open)}
          aria-expanded={navOpen}
          aria-label="Abrir menu"
          className={`p-2 transition-colors lg:hidden ${
            scrolled ? "text-ink" : "text-paper"
          }`}
        >
          {navOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>

      <div
        className={`absolute inset-x-0 top-full border-b border-line bg-paper shadow-card transition-all duration-300 lg:hidden ${
          navOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <div className="container-shell space-y-1 py-5">
          {links.map((link) => (
            <Link
              key={link}
              to={link}
              smooth
              duration={500}
              onClick={() => setNavOpen(false)}
              className="block cursor-pointer rounded-lg px-3 py-3 font-medium text-ink/70 transition-colors hover:bg-accent/10 hover:text-accentDark"
            >
              {t(link)}
            </Link>
          ))}
          <div className="flex gap-2 border-t border-line pt-4">
            <button
              type="button"
              onClick={() => changeLanguage("pt")}
              className="flex-1 rounded-lg border border-line px-3 py-2 text-sm text-ink/70"
            >
              🇧🇷 PT
            </button>
            <button
              type="button"
              onClick={() => changeLanguage("en")}
              className="flex-1 rounded-lg border border-line px-3 py-2 text-sm text-ink/70"
            >
              🇺🇸 EN
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
