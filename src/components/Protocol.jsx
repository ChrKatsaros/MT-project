import React, { useLayoutEffect, useRef } from 'react';
import './protocol.css';

import gallery17 from '../assets/gallery17.webp';

function Protocol() {
  const pageRef = useRef(null);

  useLayoutEffect(() => {
    const page = pageRef.current;
    if (!page || typeof Element.prototype.animate !== 'function') return;

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sections = Array.from(page.querySelectorAll('[data-protocol-reveal]'));
    const visible = new Set();
    const active = new Map();
    let frame = 0;
    let readinessObserver = null;

    function cancel(element) {
      const animation = active.get(element);
      if (animation) {
        active.delete(element);
        animation.cancel();
      }
    }

    function cancelActive() {
      Array.from(active.keys()).forEach(cancel);
    }

    function companion(element) {
      return element.closest('.protocol-editorial-section')?.querySelector('.protocol-number');
    }

    function hide(element) {
      element.setAttribute('data-protocol-pending', '');
      cancel(element);
    }

    function show(element) {
      element.removeAttribute('data-protocol-pending');
    }

    const targets = [...new Set(sections.flatMap(element => {
      const number = companion(element);
      return number ? [element, number] : [element];
    }))];

    function reveal(element, x, y, duration) {
      cancel(element);
      // Clear the pending state and start the animation in the same frame.
      // No flash of the final position before the reveal.
      show(element);
      const animation = element.animate(
        [
          { transform: `translate3d(${x}px, ${y}px, 0)`, opacity: 0 },
          { transform: 'translate3d(0, 0, 0)', opacity: 1 },
        ],
        {
          duration,
          easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          fill: 'backwards'
        }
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
      if (motionPreference.matches) {
        cancelActive();
        targets.forEach(show);
        visible.clear();
        return;
      }

      // Never consume a reveal underneath the age gate or page loader.
      if (page.closest('[inert]') ||
          document.querySelector('[aria-label="Preparing page"]')) {
        if (!readinessObserver && typeof MutationObserver === 'function') {
          readinessObserver = new MutationObserver(onScroll);
          readinessObserver.observe(document.body, {
            subtree: true, childList: true, attributes: true, attributeFilter: ['inert']
          });
        }
        return;
      }
      readinessObserver?.disconnect();
      readinessObserver = null;

      const height = Math.max(window.visualViewport?.height || window.innerHeight, 1);
      const top = window.visualViewport?.offsetTop || 0;
      const bottom = top + height;
      const mobile = window.innerWidth <= 768;
      const travel = mobile ? 64 : 120;
      const duration = mobile ? 1200 : 1400;

      sections.forEach((element) => {
        // Horizontal animation does not affect the vertical intersection.
        // For vertical accents, allow a little hysteresis to avoid edge flicker.
        const rect = element.getBoundingClientRect();

        if (rect.bottom <= top - 32 || rect.top >= bottom + 32) {
          visible.delete(element);
          hide(element);
          const number = companion(element);
          if (number) hide(number);
          return;
        }

        // Wait until the text reaches the inner viewport, rather than starting
        // while the preceding section's empty padding still fills the screen.
        // Symmetric thresholds also work when scrolling back upwards.
        // Do not skip, shorten, or cancel reveals based on scroll velocity.
        // On narrow screens the stacked number and generous section spacing
        // need a deeper entry before the editorial text begins its reveal.
        const entryDepth = mobile && element.matches('.protocol-editorial-content')
          ? height * 0.40
          : Math.min(height * 0.30, Math.max(height * 0.18, rect.height * 0.45));
        if (visible.has(element) ||
            rect.top >= bottom - entryDepth ||
            rect.bottom <= top + entryDepth) return;
        visible.add(element);

        const direction = element.dataset.protocolReveal;
        const x = direction === 'right' ? travel : direction === 'left' ? -travel : 0;
        reveal(element, x, x ? 0 : (mobile ? 24 : 36), duration);

        if (x) {
          const number = companion(element);
          if (number) reveal(number, -x * 0.48, 0, duration);
        }
      });
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function onMotionChange() {
      cancelActive();
      visible.clear();
      if (motionPreference.matches) {
        targets.forEach(show);
      } else {
        targets.forEach(hide);
      }
      onScroll();
    }

    // Only hide with JavaScript and supported animation, before browser paint.
    // Prerendered text remains available to search engines and no-JS visitors.
    if (!motionPreference.matches) targets.forEach(hide);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.visualViewport?.addEventListener('resize', onScroll, { passive: true });
    window.visualViewport?.addEventListener('scroll', onScroll, { passive: true });
    motionPreference.addEventListener?.('change', onMotionChange);
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.visualViewport?.removeEventListener('resize', onScroll);
      window.visualViewport?.removeEventListener('scroll', onScroll);
      motionPreference.removeEventListener?.('change', onMotionChange);
      readinessObserver?.disconnect();
      if (frame) cancelAnimationFrame(frame);
      cancelActive();
      targets.forEach(show);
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
