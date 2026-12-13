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
    const played = new Set();
    const active = new Map();
    let frame = 0;
    let lastY = window.scrollY;
    let lastTime = performance.now();

    const clearReveal = (title) => {
      title.classList.remove('experience-revealed');
      title.style.removeProperty('--experience-reveal-delay');
      title.style.removeProperty('--experience-reveal-duration');
      title.style.removeProperty('--experience-reveal-distance');
      title.style.removeProperty('--experience-reveal-opacity');
      active.delete(title);
    };

    const revealOnScroll = (now) => {
      frame = 0;
      const currentY = window.scrollY;
      const delta = currentY - lastY;
      // Cap the sample interval so the first rapid swipe after a pause
      // does not appear artificially slow.
      const elapsed = Math.max(8, Math.min(80, now - lastTime));
      lastY = currentY;
      lastTime = now;

      if (reducedMotion.matches) {
        titles.forEach(clearReveal);
        return;
      }
      if (!delta || document.visibilityState === 'hidden' ||
          document.querySelector('.age-warning-overlay, [aria-label="Preparing page"]')) return;

      const viewportHeight = window.visualViewport?.height || window.innerHeight;
      if (!viewportHeight) return;
      const viewportTop = window.visualViewport?.offsetTop || 0;
      const viewportBottom = viewportTop + viewportHeight;
      // Express velocity in viewport heights per second for mobile and desktop.
      const speed = Math.abs(delta) / elapsed * 1000 / viewportHeight;
      const mode = speed >= 3 ? 3 : speed >= 1.5 ? 2 : speed >= .65 ? 1 : 0;
      const settings = [
        { duration: 1400, distance: 22, opacity: .22, delay: 120 },
        { duration: 1000, distance: 16, opacity: .48, delay: 60 },
        { duration: 500, distance: 9, opacity: .78, delay: 0 },
        { duration: 0, distance: 0, opacity: 1, delay: 0 }
      ][mode];
      const visibleTop = viewportTop + viewportHeight * (mode >= 2 ? .04 : .13);
      const visibleBottom = viewportTop + viewportHeight * (mode >= 2 ? .96 : .85);
      let index = 0;

      for (const title of (delta > 0 ? titles : [...titles].reverse())) {
        const rect = title.getBoundingClientRect();
        // Keep the text readable by default. Rearm only outside the viewport.
        if (rect.bottom < viewportTop - 8 || rect.top > viewportBottom + 8) {
          if (played.has(title)) {
            clearReveal(title);
            played.delete(title);
          }
          continue;
        }

        // If a slow reveal is already running and the user accelerates,
        // finish it immediately rather than leaving faint text behind.
        const running = active.get(title);
        if (running && (now >= running.endsAt || mode >= 3 ||
            (mode >= 2 && running.mode < 2))) {
          clearReveal(title);
        }

        if (played.has(title) || rect.height <= 0 ||
            rect.bottom > visibleBottom || rect.top < visibleTop) continue;

        played.add(title);
        if (mode === 3) continue; // Fast swipe: fully visible, no delay.

        const delay = Math.min(index++, 2) * settings.delay;
        title.style.setProperty('--experience-reveal-delay', `${delay}ms`);
        title.style.setProperty('--experience-reveal-duration', `${settings.duration}ms`);
        title.style.setProperty('--experience-reveal-distance', `${settings.distance}px`);
        title.style.setProperty('--experience-reveal-opacity', String(settings.opacity));
        title.classList.add('experience-revealed');
        active.set(title, { mode, endsAt: now + delay + settings.duration });
      }
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(revealOnScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      titles.forEach(clearReveal);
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
