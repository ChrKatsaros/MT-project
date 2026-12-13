import React, { useEffect, useRef } from 'react';
import './secondSection.css';
import { Link } from 'react-router-dom';

function SecondSection() {
  const experienceListRef = useRef(null);

  useEffect(() => {
    const list = experienceListRef.current;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!list || reducedMotion.matches) return;

    const titles = Array.from(list.querySelectorAll('h3'));
    let frame = 0;
    let lastY = window.scrollY;

    const revealOnScroll = () => {
      frame = 0;
      const currentY = window.scrollY;
      const moving = currentY !== lastY;
      const movingDown = currentY > lastY;
      lastY = currentY;

      // Only animate during real scrolling, never behind the age gate or loader.
      if (!moving || reducedMotion.matches ||
          document.visibilityState === 'hidden' ||
          document.querySelector('.age-warning-overlay, [aria-label="Preparing page"]')) return;

      const viewportHeight = window.visualViewport?.height || window.innerHeight;
      const viewportTop = window.visualViewport?.offsetTop || 0;
      const viewportBottom = viewportTop + viewportHeight;
      const visibleTop = viewportTop + viewportHeight * 0.13;
      const visibleBottom = viewportTop + viewportHeight * 0.85;
      let index = 0;

      for (const title of (movingDown ? titles : [...titles].reverse())) {
        const rect = title.getBoundingClientRect();

        // Rearm only after the line has completely left the viewport.
        // This avoids flicker and repeated animation during small scroll movements.
        if (rect.bottom < viewportTop - 8 || rect.top > viewportBottom + 8) {
          title.classList.remove('experience-revealed');
          title.style.removeProperty('--experience-reveal-delay');
          continue;
        }

        if (!title.classList.contains('experience-revealed') &&
            rect.height > 0 && rect.bottom <= visibleBottom && rect.top >= visibleTop) {
          title.style.setProperty('--experience-reveal-delay', `${Math.min(index++, 2) * 120}ms`);
          title.classList.add('experience-revealed');
        }
      }
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(revealOnScroll);
    };

    // Keep listening so titles can replay when the visitor scrolls back.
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
