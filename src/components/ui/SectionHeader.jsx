import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const SectionHeader = ({
  eyebrow,
  title,
  highlightedText,
  description,
  centered = true,
  light = false,
  className = "",
}) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      className={`${centered ? "text-center" : "text-left"} ${className}`}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {eyebrow && (
        <p className={light ? "eyebrow-light" : "eyebrow"}>{eyebrow}</p>
      )}

      <h2
        className={`section-title mt-4 ${light ? "text-paper" : "text-ink"}`}
      >
        {title}{" "}
        {highlightedText && (
          <span className="text-accent">{highlightedText}</span>
        )}
      </h2>

      {description && (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${
            light ? "text-paper/60" : "text-muted"
          } ${centered ? "mx-auto max-w-2xl" : "max-w-2xl"}`}
        >
          {description}
        </p>
      )}

      <div
        className={`mt-7 h-px w-16 bg-accent ${centered ? "mx-auto" : ""}`}
      />
    </motion.div>
  );
};

export default SectionHeader;
