import React, { useEffect, useRef } from 'react';
import './secondSection.css';
import { Link } from 'react-router-dom';

function SecondSection() {
  const experienceListRef = useRef(null);

  useEffect(() => {
    const list = experienceListRef.current;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!list || reducedMotion.matches) return;

    const pending = new Set(
      Array.from(list.querySelectorAll('h3')).filter(
        (title) => !title.classList.contains('experience-revealed')
      )
    );
    let frame = 0;
    let lastY = window.scrollY;

    const revealOnScroll = () => {
      frame = 0;
      const currentY = window.scrollY;
      const movingDown = currentY > lastY;
      lastY = currentY;

      // Never consume an animation while the loader or age gate is covering it.
      if (!movingDown || reducedMotion.matches ||
          document.visibilityState === 'hidden' ||
          document.querySelector('.age-warning-overlay, [aria-label="Preparing page"]')) return;

      const viewportHeight = window.visualViewport?.height || window.innerHeight;
      const viewportTop = window.visualViewport?.offsetTop || 0;
      const triggerLine = viewportTop + viewportHeight * 0.78;
      const visibleTop = viewportTop + viewportHeight * 0.15;
      let index = 0;

      for (const title of pending) {
        const rect = title.getBoundingClientRect();
        // Wait until the whole line has entered the central viewing area.
        if (rect.height > 0 && rect.bottom <= triggerLine && rect.top >= visibleTop) {
          title.style.setProperty('--experience-reveal-delay', `${Math.min(index++, 2) * 90}ms`);
          title.classList.add('experience-revealed');
          pending.delete(title);
        }
      }

      if (!pending.size) window.removeEventListener('scroll', onScroll);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(revealOnScroll);
    };

    // Do not run on mount: only actual scrolling can trigger a reveal.
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="second-section">
      <h2 className="section-title">
        <span>D</span>esigned for those seeking <span>control</span>,{' '}
        <span>intensity</span>, and <span>immersion</span>
      </h2>

      {/* EXPERIENCE TITLES */}
      <div className="experience-list" ref={experienceListRef}>
        <h3>Psychological Domination</h3>
        <h3>Ritual & Discipline</h3>
        <h3>Luxury Submission</h3>
        <h3>Controlled Atmosphere</h3>
        <h3>Feminine Authority</h3>
        <h3>Power Exchange</h3>
        <h3>Subliminal Surrender Trance Breath</h3>
        <h3>Dinner With Your Mistress</h3>
      </div>

      {/* CTA */}
      <div className="section-cta">
        <h3>
          <span>E</span>xplore the <span>F</span>ull <span>E</span>xperience
        </h3>

        <Link to="/experiences" className="cta-button">
          Discover More
        </Link>
      </div>
    </section>
  );
}

export default SecondSection;
