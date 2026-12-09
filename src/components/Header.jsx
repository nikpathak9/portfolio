import { ArrowUpRight } from "lucide-react";
import { motion as Motion, useReducedMotion } from "framer-motion";
import Magnetic from "./Magnetic";

/* Each line is masked and slides up from below — the mask is why the words
   appear to rise out of nothing rather than just fading in. */
const lineVariants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.95, ease: [0.16, 1, 0.3, 1] } },
};

export default function Header({ profile }) {
  const reduceMotion = useReducedMotion();
  return (
    <section id="top" className="hero section-band">
      <div className="page-shell hero-content">
        <Motion.div
          className="hero-copy"
          initial={reduceMotion ? false : "hidden"}
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } } }}
        >
          <Motion.p
            className="eyebrow"
            variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
          >
            <span className="hero-eyebrow-line" aria-hidden="true" /> Frontend engineer
          </Motion.p>

          <h1>
            {profile.headline.map((line, index) => (
              <span className={`headline-line ${index === profile.headline.length - 1 ? "headline-accent" : ""}`} key={line}>
                <Motion.span className="headline-inner" variants={lineVariants}>
                  {line}
                </Motion.span>
              </span>
            ))}
          </h1>

          <Motion.p
            className="hero-description"
            variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
          >
            {profile.description}
          </Motion.p>

          <Motion.div
            className="hero-actions"
            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
          >
            <Magnetic>
              <a className="button button-primary" href="#projects">
                View my work <ArrowUpRight size={14} />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                className="button button-secondary"
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                Résumé <ArrowUpRight size={14} />
              </a>
            </Magnetic>
          </Motion.div>
        </Motion.div>

        <Motion.figure
          className="hero-visual"
          initial={reduceMotion ? false : { opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="hero-portrait">
            <img src={profile.image} alt={profile.name} loading="eager" />
            <span className="hero-portrait-sheen" aria-hidden="true" />
          </div>
          <figcaption className="hero-photo-caption">
            <span>{profile.name}</span>
            <span>Frontend engineer · Bengaluru</span>
          </figcaption>
        </Motion.figure>
      </div>

      <div className="hero-scroll-hint" aria-hidden="true">
        <span className="hero-scroll-mouse">
          <i />
        </span>
        <span>Scroll</span>
      </div>
    </section>
  );
}
