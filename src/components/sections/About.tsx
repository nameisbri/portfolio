import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "../../context/LanguageContext";
import "./About.scss";

const About = () => {
  const { t } = useLang();
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.1, once: true });

  return (
    <section className="about" id="about" ref={ref} aria-labelledby="about-heading">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5 }}
      >
        <h2 id="about-heading" className="section__heading">
          {t.tech.aboutHeading}
        </h2>

        <div className="about__blocks">
          <div className="about__block">
            <span className="about__index" aria-hidden="true">
              01
            </span>
            <h3 className="about__title">{t.tech.whatTitle}</h3>
            <p>{t.tech.whatBody}</p>
          </div>

          <div className="about__block">
            <span className="about__index" aria-hidden="true">
              02
            </span>
            <h3 className="about__title">{t.tech.howTitle}</h3>
            <p>{t.tech.howBody}</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
