import React, { useEffect, useRef } from 'react';
import './protocol.css';

import gallery17 from '../assets/gallery17.webp';

function Protocol() {
  const pageRef = useRef(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page || typeof Element.prototype.animate !== 'function') return;

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sections = Array.from(page.querySelectorAll('[data-protocol-reveal]'));
    const revealed = new Set();
    const active = new Map();
    let frame = 0;
    let previousY = window.scrollY;
    let previousTime = performance.now();

    function cancelActive() {
      active.forEach((animation) => animation.cancel());
      active.clear();
    }

    function reveal(element, x, y, duration, delay = 0) {
      const animation = element.animate(
        [
          { transform: `translate3d(${x}px, ${y}px, 0)`, opacity: 0.3 },
          { transform: 'translate3d(0, 0, 0)', opacity: 1 },
        ],
        { duration, delay, easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)', fill: 'backwards' }
      );
      active.set(element, animation);
      const clear = () => {
        if (active.get(element) === animation) active.delete(element);
      };
      animation.onfinish = clear;
      animation.oncancel = clear;
    }

    function update() {
      frame = 0;
      const y = window.scrollY;
      const now = performance.now();
      const elapsed = Math.max(16, Math.min(120, now - previousTime));
      const distance = Math.abs(y - previousY);
      const height = Math.max(window.innerHeight, 1);
      const speed = distance / height * 1000 / elapsed;
      previousY = y;
      previousTime = now;

      if (motionPreference.matches) {
        cancelActive();
        return;
      }

      // Never consume a reveal underneath the age gate or page loader.
      if (page.closest('[inert]') ||
          document.querySelector('[aria-label="Preparing page"]')) return;
      if (distance < 1) return;

      // A quick swipe must leave text immediately readable.
      if (speed >= 1.8) cancelActive();

      const travel = window.innerWidth <= 768 ? 22 : 48;
      const duration = speed >= 0.85 ? 620 : 1150;
      const offset = speed >= 0.85 ? travel * 0.55 : travel;

      sections.forEach((element) => {
        if (revealed.has(element)) return;
        const rect = element.getBoundingClientRect();
        // Observe the text itself, rather than its tall section or number.
        if (rect.top >= height * 0.88 || rect.bottom <= height * 0.12) return;
        revealed.add(element);
        if (speed >= 1.8) return;

        const direction = element.dataset.protocolReveal;
        const x = direction === 'right' ? offset : direction === 'left' ? -offset : 0;
        reveal(element, x, x ? 5 : 16, duration);

        if (x) {
          const number = element.parentElement.querySelector('.protocol-number');
          if (number) reveal(number, -x * 0.38, 0, duration, 0);
        }
      });
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function onMotionChange() {
      if (motionPreference.matches) cancelActive();
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    motionPreference.addEventListener?.('change', onMotionChange);

    return () => {
      window.removeEventListener('scroll', onScroll);
      motionPreference.removeEventListener?.('change', onMotionChange);
      if (frame) cancelAnimationFrame(frame);
      cancelActive();
    };
  }, []);

  return (
    <>
      {/* =========================
          SEO METADATA
      ========================= */}

      <title>Protocol & Expectations | Mistress Tabitha Thorne</title>

      <meta
        name="description"
        content="Read Mistress Tabitha Thorne's appointment protocol, covering discretion, conduct, preparation, punctuality and respectful communication."
      />

      <meta name="robots" content="index, follow" />

      <link rel="canonical" href="https://www.tabithathorne.co.uk/protocol" />

      {/* OPEN GRAPH */}

      <meta
        property="og:title"
        content="Protocol & Expectations | Mistress Tabitha Thorne"
      />

      <meta
        property="og:description"
        content="Understand the standards of discretion, preparation, conduct and communication expected before a private appointment with Mistress Tabitha Thorne."
      />

      <meta
        property="og:url"
        content="https://www.tabithathorne.co.uk/protocol"
      />

      <meta property="og:type" content="website" />

      <meta property="og:site_name" content="Mistress Tabitha Thorne" />

      <meta property="og:locale" content="en_GB" />

      <meta
        property="og:image"
        content="https://www.tabithathorne.co.uk/preview.jpg"
      />

      {/* TWITTER / X */}

      <meta name="twitter:card" content="summary_large_image" />

      <meta
        name="twitter:title"
        content="Protocol & Expectations | Mistress Tabitha Thorne"
      />

      <meta
        name="twitter:description"
        content="Read the expectations for discretion, preparation, conduct and respectful communication before a private appointment."
      />

      <meta
        name="twitter:image"
        content="https://www.tabithathorne.co.uk/preview.jpg"
      />

      <meta name="twitter:creator" content="@TabithaThorne" />

      {/* =========================
          PAGE
      ========================= */}

      <div className="protocol-page" ref={pageRef}>
        {/* =========================
            HERO
        ========================= */}

        <section
          className="protocol-hero"
          style={{
            backgroundImage: `url(${gallery17})`,
          }}
        >
          <div className="protocol-hero-overlay" />

          <div className="protocol-hero-content">
            <p className="protocol-eyebrow">Private Standards</p>

            <h1>
              <span>P</span>rotocol &amp; <span>E</span>xpectations
            </h1>

            <p className="protocol-hero-quote">
              “Discipline begins with how you choose to arrive.”
            </p>
          </div>
        </section>

        {/* =========================
            INTRO
        ========================= */}

        <section className="protocol-intro" data-protocol-reveal="up">
          <p className="protocol-section-eyebrow">The Standard</p>

          <h2>Before The Door Opens</h2>

          <p className="protocol-intro-copy">
            A private appointment begins long before the moment we meet.
            Conduct, communication, preparation and self-awareness shape the
            experience from the first enquiry.
          </p>

          <p className="protocol-intro-copy">
            The standard is simple: arrive with respect, clarity and intention.
          </p>
        </section>

        {/* =========================
            EXPECTATIONS
        ========================= */}

        <section className="protocol-editorial-section">
          <div className="protocol-number">01</div>

          <div className="protocol-editorial-content" data-protocol-reveal="right">
            <p className="protocol-section-eyebrow">Expectations</p>

            <h2>Precision Before Presence</h2>

            <p>
              Discretion is not optional. Communication must remain precise,
              respectful, and controlled. Emotional clarity and personal
              discipline are the baseline.
            </p>

            <p>
              Reliability, hygiene, punctuality, and awareness are not
              preferences — they are prerequisites.
            </p>

            <p className="protocol-accent">
              The standard is established before you arrive.
            </p>
          </div>
        </section>

        {/* =========================
            PRESENCE
        ========================= */}

        <section className="protocol-editorial-section reverse">
          <div className="protocol-number">02</div>

          <div className="protocol-editorial-content" data-protocol-reveal="left">
            <p className="protocol-section-eyebrow">Presence</p>

            <h2>Arrive Composed</h2>

            <p>
              You do not arrive casually. You arrive composed, prepared, and
              aware of the space you enter.
            </p>

            <p>
              Presence is not created through performance. It is reflected in
              awareness, restraint and how you carry yourself.
            </p>

            <p className="protocol-accent">
              Energy is never announced. It is always already felt.
            </p>
          </div>
        </section>

        {/* =========================
            CONDUCT
        ========================= */}

        <section className="protocol-editorial-section">
          <div className="protocol-number">03</div>

          <div className="protocol-editorial-content" data-protocol-reveal="right">
            <p className="protocol-section-eyebrow">Conduct</p>

            <h2>Restraint Over Entitlement</h2>

            <p>
              Entitlement has no place here. Neither does chaos, urgency, or
              performative behaviour.
            </p>

            <p>
              Every interaction is defined by structure, restraint, and
              intentional pacing.
            </p>

            <p className="protocol-accent">
              Quality of presence outweighs frequency of contact.
            </p>
          </div>
        </section>

        {/* =========================
            NON-NEGOTIABLES
        ========================= */}

        <section className="protocol-standards">
          <div className="protocol-standards-heading" data-protocol-reveal="up">
            <p className="protocol-section-eyebrow">Non-Negotiables</p>

            <h2>The Foundation</h2>
          </div>

          <div className="protocol-standards-grid" data-protocol-reveal="up">
            <div className="protocol-standard-item">
              <span className="protocol-standard-number">01</span>

              <h3>Discretion</h3>

              <p>Non-negotiable.</p>
            </div>

            <div className="protocol-standard-item">
              <span className="protocol-standard-number">02</span>

              <h3>Hygiene</h3>

              <p>Expected.</p>
            </div>

            <div className="protocol-standard-item">
              <span className="protocol-standard-number">03</span>

              <h3>Punctuality</h3>

              <p>Essential.</p>
            </div>

            <div className="protocol-standard-item">
              <span className="protocol-standard-number">04</span>

              <h3>Respect</h3>

              <p>Always.</p>
            </div>
          </div>
        </section>

        {/* =========================
            CLOSING
        ========================= */}

        <section className="protocol-closing">
          <div className="protocol-closing-line" />

          <p data-protocol-reveal="up">
            “Discipline begins
            <br />
            long before the door opens.”
          </p>

          <div className="protocol-closing-line" />
        </section>
      </div>
    </>
  );
}

export default Protocol;
