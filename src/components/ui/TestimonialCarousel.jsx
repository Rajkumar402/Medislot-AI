import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import styles from './TestimonialCarousel.module.css';

/**
 * Auto-advancing testimonial carousel with manual navigation controls.
 */
export default function TestimonialCarousel({ testimonials }) {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  const prev = () => {
    setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);
  };

  /* Auto-advance every 5 seconds unless paused */
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [isPaused, next]);

  const item = testimonials[current];

  return (
    <div
      className={styles.carousel}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      role="region"
      aria-label="Patient testimonials"
      aria-live="polite"
    >
      <div className={styles.slide}>
        <Quote className={styles.quoteIcon} aria-hidden="true" />
        <blockquote className={styles.quote}>&ldquo;{item.quote}&rdquo;</blockquote>

        <div className={styles.rating} aria-label={`${item.rating} out of 5 stars`}>
          {Array.from({ length: item.rating }).map((_, i) => (
            <Star key={i} size={16} fill="currentColor" aria-hidden="true" />
          ))}
        </div>

        <div className={styles.author}>
          <img src={item.image} alt="" className={styles.avatar} width={56} height={56} loading="lazy" />
          <div>
            <cite className={styles.name}>{item.name}</cite>
            <span className={styles.role}>{item.role}</span>
          </div>
        </div>
      </div>

      <div className={styles.controls}>
        <button onClick={prev} className={styles.navBtn} aria-label="Previous testimonial">
          <ChevronLeft size={20} />
        </button>
        <div className={styles.dots} role="tablist" aria-label="Testimonial slides">
          {testimonials.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === current}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`${styles.dot} ${i === current ? styles.activeDot : ''}`}
              onClick={() => setCurrent(i)}
            />
          ))}
        </div>
        <button onClick={next} className={styles.navBtn} aria-label="Next testimonial">
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
