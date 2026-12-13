import React, { useLayoutEffect, useRef } from 'react';
import './experiences.css';

import gallery2 from '../assets/gallery15.webp';
import gallery3 from '../assets/gallery11.webp';

function Experiences() {
  const philosophyRef = useRef(null);
  const closingRef = useRef(null);

  useLayoutEffect(() => {
    const section = philosophyRef.current;
    if (!section || typeof Element.prototype.animate !== 'function') return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let played = false;
    let animation = null;
    let frame = 0;
    let readinessObserver = null;

    function cancel() {
      if (animation) {
        animation.cancel();
        animation = null;
      }
    }

    function show() {
      section.removeAttribute('data-exp-philosophy-pending');
    }

    function hide() {
      section.setAttribute('data-exp-philosophy-pending', '');
      cancel();
    }

    function stopWaiting() {
      readinessObserver?.disconnect();
      readinessObserver = null;
    }

    function update() {
      frame = 0;
      if (motion.matches) {
        cancel();
        show();
        played = false;
        stopWaiting();
        return;
      }

      // Do not play the scene while the age gate or loader covers the page.
      if (section.closest('[inert]') ||
          document.querySelector('[aria-label="Preparing page"]')) {
        if (!readinessObserver && typeof MutationObserver === 'function') {
          readinessObserver = new MutationObserver(schedule);
          readinessObserver.observe(document.body, {
            subtree: true, childList: true, attributes: true,
            attributeFilter: ['inert', 'aria-label']
          });
        }
        return;
      }
      stopWaiting();

      const height = Math.max(window.visualViewport?.height || window.innerHeight, 1);
      const top = window.visualViewport?.offsetTop || 0;
      const bottom = top + height;
      const rect = section.getBoundingClientRect();

      if (rect.bottom <= top - 32 || rect.top >= bottom + 32) {
        played = false;
        hide();
        return;
      }

      const depth = Math.min(height * 0.30, rect.height * 0.45);
      if (played || rect.top >= bottom - depth || rect.bottom <= top + depth) return;

      played = true;
      show();

      // One cinematic reveal of the entire scene: image, overlay and copy.
      // No separate text animation, no scroll speed dependency.
      try {
        animation = section.animate([
          { opacity: 0, transform: 'scale(0.985)' },
          { opacity: 1, transform: 'scale(1)' }
        ], {
          duration: 1500,
          easing: 'cubic-bezier(.25,.46,.45,.94)',
          fill: 'backwards'
        });
      } catch (_) {
        // Keep the content visible if the browser rejects the animation.
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function onMotionChange() {
      played = false;
      if (motion.matches) {
        cancel();
        show();
      } else {
        hide();
      }
      schedule();
    }

    if (!motion.matches) hide();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    window.visualViewport?.addEventListener('resize', schedule, { passive: true });
    window.visualViewport?.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('pageshow', schedule);
    motion.addEventListener?.('change', onMotionChange);
    schedule();

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.visualViewport?.removeEventListener('resize', schedule);
      window.visualViewport?.removeEventListener('scroll', schedule);
      window.removeEventListener('pageshow', schedule);
      motion.removeEventListener?.('change', onMotionChange);
      if (frame) cancelAnimationFrame(frame);
      stopWaiting();
      cancel();
      show();
    };
  }, []);

  useLayoutEffect(() => {
    const section = closingRef.current;
    const quote = section?.querySelector('.closing-quote');
    if (!section || !quote) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let played = false;
    let frame = 0;
    let readinessObserver = null;

    function reset() {
      played = false;
      section.dataset.expClosingMotion = motion.matches ? 'visible' : 'pending';
    }

    function stopWaiting() {
      readinessObserver?.disconnect();
      readinessObserver = null;
    }

    function update() {
      frame = 0;
      if (motion.matches) {
        reset();
        stopWaiting();
        return;
      }

      if (section.closest('[inert]') ||
          document.querySelector('[aria-label="Preparing page"]')) {
        if (!readinessObserver && typeof MutationObserver === 'function') {
          readinessObserver = new MutationObserver(schedule);
          readinessObserver.observe(document.body, {
            subtree: true, childList: true, attributes: true,
            attributeFilter: ['inert', 'aria-label']
          });
        }
        return;
      }
      stopWaiting();

      const height = Math.max(window.visualViewport?.height || window.innerHeight, 1);
      const top = window.visualViewport?.offsetTop || 0;
      const bottom = top + height;
      const bounds = section.getBoundingClientRect();

      // Rearm only after the complete closing section leaves the screen.
      if (bounds.bottom <= top - 32 || bounds.top >= bottom + 32) {
        reset();
        return;
      }
      if (played) return;

      // Wait until the actual quotation reaches the inner viewport, not
      // merely the surrounding empty padding. Scroll speed is irrelevant.
      const rect = quote.getBoundingClientRect();
      const depth = height * (window.innerWidth <= 768 ? .30 : .25);
      if (rect.top >= bottom - depth || rect.bottom <= top + depth) return;

      played = true;
      section.dataset.expClosingMotion = 'playing';
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function onMotionChange() {
      reset();
      schedule();
    }

    reset();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    window.visualViewport?.addEventListener('resize', schedule, { passive: true });
    window.visualViewport?.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('pageshow', schedule);
    motion.addEventListener?.('change', onMotionChange);
    schedule();

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.visualViewport?.removeEventListener('resize', schedule);
      window.visualViewport?.removeEventListener('scroll', schedule);
      window.removeEventListener('pageshow', schedule);
      motion.removeEventListener?.('change', onMotionChange);
      if (frame) cancelAnimationFrame(frame);
      stopWaiting();
      section.removeAttribute('data-exp-closing-motion');
    };
  }, []);

  return (
    <>
      {/* SEO METADATA */}

      <title>BDSM Experiences | Mistress Tabitha Thorne</title>

      <meta
        name="description"
        content="Explore private BDSM experiences with Mistress Tabitha Thorne, including psychological domination, power exchange, ritual and obedience."
      />

      <meta name="robots" content="index, follow" />

      <link
        rel="canonical"
        href="https://www.tabithathorne.co.uk/experiences"
      />

      {/* OPEN GRAPH */}

      <meta
        property="og:title"
        content="BDSM Experiences | Mistress Tabitha Thorne"
      />

      <meta
        property="og:description"
        content="Explore psychological domination, ritual, obedience, power exchange and carefully curated private BDSM experiences with Mistress Tabitha Thorne."
      />

      <meta
        property="og:url"
        content="https://www.tabithathorne.co.uk/experiences"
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
        content="BDSM Experiences | Mistress Tabitha Thorne"
      />

      <meta
        name="twitter:description"
        content="Explore psychological domination, ritual, obedience, power exchange and immersive private experiences with Mistress Tabitha Thorne."
      />

      <meta
        name="twitter:image"
        content="https://www.tabithathorne.co.uk/preview.jpg"
      />

      <meta name="twitter:creator" content="@TabithaThorne" />

      {/* PAGE */}

      <div className="experiences-page">
        {/* HERO */}

        <section
          className="exp-hero"
          style={{
            backgroundImage: `url(${gallery2})`,
          }}
        >
          <div className="exp-hero-overlay" />

          <div className="exp-hero-content">
            <p className="exp-hero-eyebrow">Private Experiences</p>

            <h1>
              <span>E</span>xperiences
            </h1>

            <p className="exp-hero-quote">
              “Power is rarely taken. More often, it is quietly surrendered.”
            </p>

            <div className="exp-scroll-line">
              <span />
            </div>
          </div>
        </section>

        {/* INTRO */}

        <section className="exp-intro">
          <p className="exp-section-eyebrow">The Experience</p>

          <h2>Designed Around Atmosphere</h2>

          <p>
            Each experience is designed as a psychological atmosphere rather
            than a service. Nothing is transactional. Everything is intentional.
          </p>
        </section>

        {/* EXPERIENCE PILLARS */}

        <section className="exp-pillars">
          <div className="exp-pillars-heading">
            <p className="exp-section-eyebrow">Foundations</p>

            <h2>The Dynamics</h2>

            <p>
              Every encounter is shaped by a different balance of psychology,
              ritual, control and surrender.
            </p>
          </div>

          <div className="exp-grid">
            <article className="exp-card exp-card-featured">
              <span className="exp-card-number">01</span>

              <h3>Psychological Domination</h3>

              <p>
                Control, anticipation, obedience, denial, ritual, correction,
                behavioural guidance and emotional tension within structured
                authority.
              </p>
            </article>

            <article className="exp-card">
              <span className="exp-card-number">02</span>

              <h3>Ritual &amp; Obedience</h3>

              <p>
                Structure, posture, language, etiquette, eye contact, patience
                and disciplined submission forming the foundation of
                interaction.
              </p>
            </article>

            <article className="exp-card">
              <span className="exp-card-number">03</span>

              <h3>Luxury Submission</h3>

              <p>
                Elevated environments where surrender becomes refined, curated,
                and guided through controlled atmosphere and presence.
              </p>
            </article>

            <article className="exp-card">
              <span className="exp-card-number">04</span>

              <h3>Controlled Atmosphere</h3>

              <p>
                Carefully designed settings where pacing, silence, and presence
                shape emotional and psychological immersion.
              </p>
            </article>

            <article className="exp-card">
              <span className="exp-card-number">05</span>

              <h3>Feminine Authority</h3>

              <p>
                Composed dominance expressed through observation, restraint,
                emotional intelligence and structured control.
              </p>
            </article>

            <article className="exp-card">
              <span className="exp-card-number">06</span>

              <h3>Power Exchange</h3>

              <p>
                Hierarchical dynamics where control is gradually surrendered
                through trust, structure and guided anticipation.
              </p>
            </article>
          </div>
        </section>

        {/* SECOND IMAGE — PHILOSOPHY */}

        <section
          className="exp-image-section"
          ref={philosophyRef}
          style={{
            backgroundImage: `url(${gallery3})`,
          }}
        >
          <div className="exp-image-overlay" />

          <div className="exp-image-content">
            <p className="exp-section-eyebrow">Philosophy</p>

            <h2>Experience Philosophy</h2>

            <div className="exp-image-line" />

            <p>
              Anticipation, restraint and quiet authority shape every
              experience. Nothing is rushed.
            </p>
          </div>
        </section>

        {/* INTERESTS */}

        <section className="exp-interests">
          <div className="exp-interests-heading">
            <p className="exp-section-eyebrow">Interests &amp; Specialities</p>

            <h2>Areas of Exploration</h2>

            <p>
              Experiences are curated around compatibility, atmosphere and
              mutually understood boundaries.
            </p>
          </div>

          <ul className="exp-list">
            <li>
              <span>01</span>
              Body-based devotion &amp; service
            </li>

            <li>
              <span>02</span>
              Foot &amp; footwear worship
            </li>

            <li>
              <span>03</span>
              Feminisation &amp; transformation dynamics
            </li>

            <li>
              <span>04</span>
              Bondage &amp; restraint
            </li>

            <li>
              <span>05</span>
              Tease &amp; denial scenarios
            </li>

            <li>
              <span>06</span>
              Structured impact play
            </li>

            <li>
              <span>07</span>
              Strap-on dynamics
            </li>

            <li>
              <span>08</span>
              Sensory ritual &amp; behavioural conditioning
            </li>

            <li>
              <span>09</span>
              Sensual tantric &amp; body-to-body massage
            </li>

            <li className="exp-list-feature">
              <span>10</span>
              Subliminal surrender trance breath
            </li>

            <li className="exp-list-feature">
              <span>11</span>
              Dinner with your Mistress
            </li>
          </ul>
        </section>

        {/* FEATURED EXPERIENCES */}

        <section className="exp-featured-experiences">
          <div className="exp-featured-heading">
            <p className="exp-featured-eyebrow">Signature Experiences</p>

            <h2>Explore Something Deeper</h2>

            <p>
              Two distinctive experiences created to extend the world of
              Mistress Tabitha beyond conventional domination.
            </p>
          </div>

          <div className="exp-featured-grid">
            {/* SUBLIMINAL SURRENDER */}

            <article className="exp-featured-card">
              <span className="exp-feature-number">01</span>

              <div className="exp-featured-card-content">
                <p className="exp-feature-label">
                  Breath · Hypnosis · Surrender
                </p>

                <h3>Subliminal Surrender Trance Breath</h3>

                <div className="exp-feature-line" />

                <p>
                  Go beyond traditional domination with an immersive fusion of
                  conscious connected breathwork, hypnotic suggestion and
                  acupressure.
                </p>

                <p>
                  Designed to quieten the conscious mind and deepen surrender,
                  this experience can intensify sensation, psychological control
                  and erotic exploration.
                </p>

                <p className="exp-feature-note">
                  Available as a private experience with Mistress Tabitha.
                </p>
              </div>
            </article>

            {/* DINNER */}

            <article className="exp-featured-card burgundy-feature">
              <span className="exp-feature-number">02</span>

              <div className="exp-featured-card-content">
                <p className="exp-feature-label">
                  Elegance · Intimacy · Companionship
                </p>

                <h3>Dinner With Your Mistress</h3>

                <div className="exp-feature-line" />

                <p>
                  Step beyond the dungeon and enjoy the pleasure of your
                  Mistress&apos;s company over dinner.
                </p>

                <p>An elegant, intimate experience with Mistress Tabitha.</p>

                <p className="exp-feature-note">
                  Enjoy as a standalone encounter or combine your evening with a
                  private domination session before or afterwards.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* CLOSING */}

        <section className="exp-close" ref={closingRef}>
          <div className="exp-close-line" />

          <p className="closing-quote">“Obedience is learned slowly.”</p>

          <div className="exp-close-line" />
        </section>
      </div>
    </>
  );
}

export default Experiences;
