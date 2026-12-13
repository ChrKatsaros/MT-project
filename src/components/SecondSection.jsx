import React, { useEffect, useRef } from 'react';
import './secondSection.css';
import { Link } from 'react-router-dom';

function SecondSection() {
  const experienceListRef = useRef(null);

  useEffect(() => {
    const list = experienceListRef.current;
    if (!list || typeof IntersectionObserver !== 'function') return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const titles = Array.from(list.querySelectorAll('h3'));
    const inView = new Set();
    const played = new Set();
    let readinessObserver = null;

    function clearReveal(title) {
      title.classList.remove('experience-revealed');
      played.delete(title);
    }

    function stopWaiting() {
      readinessObserver?.disconnect();
      readinessObserver = null;
    }

    function revealVisible() {
      if (motion.matches) {
        titles.forEach(clearReveal);
        stopWaiting();
        return;
      }

      const pending = titles.filter(title => inView.has(title) && !played.has(title));
      if (!pending.length) {
        stopWaiting();
        return;
      }

      // An intersecting title may still be covered by the age gate or loader.
      // Wait for those overlays to leave, even if the visitor never scrolls.
      if (list.closest('[inert]') ||
          document.querySelector('.age-warning-overlay, [aria-label="Preparing page"]')) {
        if (!readinessObserver) {
          readinessObserver = new MutationObserver(revealVisible);
          readinessObserver.observe(document.body, {
            subtree: true, childList: true, attributes: true, attributeFilter: ['inert']
          });
        }
        return;
      }
      stopWaiting();

      pending.forEach(title => {
        played.add(title);
        title.classList.add('experience-revealed');
      });
    }

    // Observe the stationary heading; its inner span is the only moving part.
    // No scroll event, velocity test, or direction requirement.
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) {
          inView.delete(entry.target);
          clearReveal(entry.target);
        } else if (entry.intersectionRatio >= 0.12) {
          inView.add(entry.target);
        }
      });
      revealVisible();
    }, { threshold: [0, 0.12] });

    titles.forEach(title => observer.observe(title));
    motion.addEventListener?.('change', revealVisible);

    return () => {
      observer.disconnect();
      stopWaiting();
      motion.removeEventListener?.('change', revealVisible);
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
        <h3><span>Psychological Domination</span></h3>
        <h3><span>Ritual & Discipline</span></h3>
        <h3><span>Luxury Submission</span></h3>
        <h3><span>Controlled Atmosphere</span></h3>
        <h3><span>Feminine Authority</span></h3>
        <h3><span>Power Exchange</span></h3>
        <h3><span>Subliminal Surrender Trance Breath</span></h3>
        <h3><span>Dinner With Your Mistress</span></h3>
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
