import { motion } from 'framer-motion';
import { Heart, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import Button from '../ui/Button';
import './PhilosophySection.css';

export default function PhilosophySection() {
  const { t } = useLanguage();

  return (
    <section className="section section-ivory philosophy" id="philosophy">
      <div className="container">
        <div className="philosophy__grid">
          <motion.div
            className="philosophy__visual"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="philosophy__frame">
              <img
                src="/assets/images/philosophy-couple.jpg"
                alt="Bride and groom walking together along a sunlit sandstone colonnade"
                className="philosophy__image"
                loading="lazy"
              />
            </div>

            <div className="philosophy__quote-card">
              <Heart size={18} className="philosophy__quote-icon" aria-hidden="true" />
              <p>&ldquo;{t.philosophy.quote}&rdquo;</p>
            </div>
          </motion.div>

          <motion.div
            className="philosophy__content"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow eyebrow-left">{t.philosophy.eyebrow}</span>
            <h2 className="philosophy__title">{t.philosophy.title}</h2>
            <p className="philosophy__lead">{t.philosophy.lead}</p>

            <div className="philosophy__pillars">
              {t.philosophy.pillars.map((pillar, idx) => (
                <div key={pillar.title} className="philosophy__pillar">
                  <span className="philosophy__pillar-num">0{idx + 1}</span>
                  <div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="philosophy__cta">
              <Button to="/about" variant="outline" icon={ArrowRight}>
                {t.philosophy.cta}
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="philosophy__pathway"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55 }}
        >
          <p className="philosophy__pathway-label">{t.philosophy.pathwayLabel}</p>
          <div className="philosophy__pathway-track">
            {t.philosophy.stages.map((stage, index) => (
              <div key={stage} className="philosophy__stage">
                <span className="philosophy__stage-pill">{stage}</span>
                {index < t.philosophy.stages.length - 1 && (
                  <span className="philosophy__stage-arrow" aria-hidden="true">
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
