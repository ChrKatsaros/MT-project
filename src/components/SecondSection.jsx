import React, { useEffect, useRef } from 'react';
import './secondSection.css';
import { Link } from 'react-router-dom';

function SecondSection() {
  const experienceListRef = useRef(null);

  useEffect(() => {
    const list = experienceListRef.current;
    if (!list || typeof IntersectionObserver === 'undefined' ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const titles = Array.from(list.querySelectorAll('h3'));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => titles.indexOf(a.target) - titles.indexOf(b.target));

      visible.forEach(({ target }, index) => {
        target.style.setProperty('--experience-reveal-delay', `${index * 100}ms`);
        target.classList.add('experience-revealed');
        observer.unobserve(target);
      });
    }, { threshold: 0.2 });

    titles.forEach((title) => observer.observe(title));
    return () => observer.disconnect();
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
