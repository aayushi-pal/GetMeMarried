import { motion } from 'framer-motion';
import { CheckCircle2, Shield } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import './GuardianSupportSection.css';

export default function GuardianSupportSection() {
  const { t } = useLanguage();

  return (
    <section className="section section-ivory guardian-section" id="guardian-support">
      <div className="container">
        <div className="guardian-section__grid">
          <motion.div
            className="guardian-section__content"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.6 }}
          >
            <span className="eyebrow eyebrow-left">{t.guardian.eyebrow}</span>
            <h2 className="guardian-section__title">{t.guardian.title}</h2>
            <p className="guardian-section__lead">
              {t.guardian.leadPrefix}
              <strong>{t.guardian.leadStrong}</strong>
              {t.guardian.leadSuffix}
            </p>

            <div className="guardian-section__features">
              {t.guardian.features.map((item) => (
                <div key={item.title} className="guardian-feature">
                  <CheckCircle2 size={20} className="guardian-feature__icon" aria-hidden="true" />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="guardian-section__note">
              <Shield size={18} aria-hidden="true" />
              <p>{t.guardian.note}</p>
            </div>
          </motion.div>

          <motion.div
            className="guardian-section__media"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.6 }}
          >
            <div className="guardian-section__image-wrap">
              <img
                src="/assets/images/guardian-guidance.jpg"
                alt="Couple in a thoughtful conversation with an experienced Guardian mentor"
                className="guardian-section__image"
                loading="lazy"
              />
            </div>

            <div className="guardian-section__badge-card">
              <span className="guardian-section__badge-label">{t.guardian.badgeLabel}</span>
              <p className="guardian-section__badge-text">{t.guardian.badgeText}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
