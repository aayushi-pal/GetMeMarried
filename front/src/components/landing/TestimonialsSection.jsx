import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import SectionHeader from '../ui/SectionHeader';
import './TestimonialsSection.css';

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { t } = useLanguage();
  const items = t.testimonials.items;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  const current = items[activeIndex] || items[0];

  return (
    <section className="section section-ivory testimonials-section" id="testimonials">
      <div className="container-narrow">
        <SectionHeader
          eyebrow={t.testimonials.eyebrow}
          title={t.testimonials.title}
          subtitle={t.testimonials.subtitle}
        />

        <div className="testimonial-carousel" role="region" aria-label={t.testimonials.eyebrow}>
          <div className="testimonial-carousel__card">
            <Quote size={34} className="testimonial-carousel__quote-icon" aria-hidden="true" />

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                className="testimonial-carousel__slide"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <div
                  className="testimonial-carousel__stars"
                  aria-label="Rated 5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} size={17} fill="currentColor" aria-hidden="true" />
                  ))}
                </div>

                <blockquote className="testimonial-carousel__quote">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                <div className="testimonial-carousel__author">
                  <p className="testimonial-carousel__name">{current.name}</p>
                  <p className="testimonial-carousel__role">{current.role}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="testimonial-carousel__controls">
              <button
                type="button"
                className="testimonial-carousel__arrow"
                onClick={handlePrev}
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={20} />
              </button>

              <div className="testimonial-carousel__dots" role="tablist" aria-label="Select testimonial">
                {items.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`Testimonial ${idx + 1} by ${item.name}`}
                    className={`testimonial-carousel__dot ${
                      idx === activeIndex ? 'testimonial-carousel__dot--active' : ''
                    }`}
                    onClick={() => setActiveIndex(idx)}
                  />
                ))}
              </div>

              <button
                type="button"
                className="testimonial-carousel__arrow"
                onClick={handleNext}
                aria-label="Next testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
