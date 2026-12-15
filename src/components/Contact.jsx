import { motion } from "framer-motion";
import { useState } from "react";
import { toast, Toaster } from "react-hot-toast";
import { useTranslation } from "react-i18next";
import { FaArrowRight, FaEnvelope, FaPaperPlane } from "react-icons/fa";
import { AppConfig } from "../config/appConfig";
import { contactInfo } from "../data/contactData";
import SectionHeader from "./ui/SectionHeader";

const Contact = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const { name, email, message } = formData;

    if (!name || !email || !message) {
      toast.error(t("formErrorName"));
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      toast.error(t("formErrorEmail"));
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(AppConfig.api.formSubmissionUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Request failed");

      toast.success(t("formSuccess"));
      setFormData({ name: "", email: "", message: "" });
    } catch {
      toast.error(t("formErrorGeneric"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldClass =
    "w-full rounded-xl border border-paper/10 bg-paper/[0.04] px-4 py-3.5 text-sm text-paper outline-none transition-colors placeholder:text-paper/30 focus:border-accent";

  return (
    <section name="contact" className="dark-section section-spacing">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#12161c",
            color: "#fffdf8",
            border: "1px solid rgba(255,253,248,0.12)",
          },
        }}
      />

      <div className="container-shell">
        <SectionHeader
          light
          eyebrow={t("contactEyebrow")}
          title={t("contactTitle")}
          highlightedText={t("contactTitle1")}
          description={t("contactDescription")}
          centered={false}
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3">
              <FaEnvelope className="text-accent" size={19} />
              <h3 className="font-display text-xl font-semibold text-paper">
                {t("contactChannels")}
              </h3>
            </div>

            <p className="mt-4 max-w-lg leading-relaxed text-paper/55">
              {t("availabilityText")}
            </p>

            <div className="mt-8 space-y-3">
              {contactInfo.map((contact) => (
                <a
                  key={contact.id}
                  href={contact.link}
                  target={contact.link.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="card-dark group flex items-center gap-4 p-4 transition-colors hover:border-accent/40"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <contact.icon size={18} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-paper/40">
                      {contact.title}
                    </span>
                    <span className="block truncate text-sm text-paper/85 transition-colors group-hover:text-accent">
                      {contact.value}
                    </span>
                  </span>
                  <FaArrowRight
                    size={14}
                    className="ml-auto shrink-0 text-paper/25 transition-all group-hover:translate-x-1 group-hover:text-accent"
                  />
                </a>
              ))}
            </div>

            <p className="mt-6 font-mono text-[11px] uppercase tracking-wider text-paper/35">
              {t("responseNote")}
            </p>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            className="card-dark p-6 sm:p-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="font-display text-xl font-semibold text-paper">
              {t("sendMessage")}
            </h3>

            <div className="mt-7 space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block text-xs text-paper/50">
                  {t("enterName")}
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Ex: PagBank"
                  className={fieldClass}
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-xs text-paper/50">
                  {t("yourEmail")}
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="voce@empresa.com"
                  className={fieldClass}
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-xs text-paper/50">
                  {t("yourMessage")}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  placeholder={t("message")}
                  className={`${fieldClass} resize-none`}
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full disabled:cursor-wait disabled:opacity-60"
              >
                <FaPaperPlane size={15} />
                {isSubmitting ? t("sending") : t("sendMessage1")}
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
