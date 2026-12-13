import React, { useLayoutEffect, useRef } from 'react';
import './about.css';
import { Link } from 'react-router-dom';

import backgroundAbout from '../assets/backgroundAbout.webp';

import PortraitLookbook from './PortraitLookbook';
import { setupAboutMotion } from './aboutMotion';

function About() {
  const pageRef = useRef(null);
  useLayoutEffect(() => setupAboutMotion(pageRef.current), []);

  return (
    <>
      {/* =========================
          SEO METADATA
      ========================= */}

      <title>About Mistress Tabitha Thorne | Professional Dominatrix UK</title>

      <meta
        name="description"
        content="Discover Mistress Tabitha Thorne, an experienced professional Dominatrix offering private BDSM experiences in London, Bournemouth, Southampton and Portsmouth."
      />

      <meta name="robots" content="index, follow" />

      <link rel="canonical" href="https://www.tabithathorne.co.uk/about" />

      {/* OPEN GRAPH */}

      <meta
        property="og:title"
        content="About Mistress Tabitha Thorne | Professional Dominatrix UK"
      />

      <meta
        property="og:description"
        content="Discover the approach, presence and philosophy of Mistress Tabitha Thorne, offering private professional domination experiences across London and the South Coast."
      />

      <meta property="og:url" content="https://www.tabithathorne.co.uk/about" />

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
        content="About Mistress Tabitha Thorne | Professional Dominatrix UK"
      />

      <meta
        name="twitter:description"
        content="Discover the approach, presence and philosophy of Mistress Tabitha Thorne and her private professional domination experiences."
      />

      <meta
        name="twitter:image"
        content="https://www.tabithathorne.co.uk/preview.jpg"
      />

      <meta name="twitter:creator" content="@TabithaThorne" />

      {/* =========================
          PAGE
      ========================= */}

      <div className="about-page" ref={pageRef}>
        {/* =========================
            HERO
        ========================= */}

        <section
          className="about-hero"
          style={{
            backgroundImage: `url(${backgroundAbout})`,
          }}
        >
          <div className="about-overlay" />

          <div className="about-hero-content">
            <p className="eyebrow">About Mistress Tabitha</p>

            <h1>TABITHA THORNE</h1>

            <p className="subtext">
              Refined private experiences across London and the South Coast.
            </p>

            <Link to="/application" className="cta">
              Submit Application
            </Link>
          </div>
        </section>

        {/* =========================
            OVERVIEW
        ========================= */}

        <section className="about-section">
          <h2>Overview</h2>

          <div className="text-block">
            <p>
              Mistress Tabitha Thorne is an experienced professional Dominatrix
              available for private BDSM sessions in London, Bournemouth,
              Southampton and Portsmouth. Sessions take place at carefully
              selected private venues, providing discretion, comfort and an
              immersive luxury experience.
            </p>

            <p>
              Convent school educated and counsellor trained, her approach
              combines discipline, emotional intelligence, sensuality, and
              structured control within carefully curated luxury environments.
            </p>

            <p>
              She offers a distinctive fusion of psychological depth, feminine
              authority, ritual-led control, and immersive power exchange.
            </p>

            <p>
              Her approach combines structure, atmosphere, behavioural
              understanding, and carefully guided psychological immersion.
            </p>

            <p className="highlight">Elegant. Observant. Demanding.</p>

            <p>
              Her presence is composed yet quietly commanding — not chaotic, not
              performative, not driven by attention.
            </p>
          </div>
        </section>

        {/* =========================
            PORTRAIT LOOKBOOK
        ========================= */}

        <PortraitLookbook />

        {/* =========================
            INTENTIONS
        ========================= */}

        <section className="about-section dark">
          <h2>Intentions</h2>

          <p>
            Those drawn to Tabitha are rarely seeking simple intimacy. They are
            often seeking something far more consuming:
          </p>

          <ul className="list">
            <li>emotional surrender</li>
            <li>psychological tension</li>
            <li>authority</li>
            <li>ritualized attention</li>
            <li>refined escapism</li>
            <li>behavioural guidance</li>
            <li>immersive power exchange</li>
            <li>relinquishing control completely</li>
          </ul>
        </section>

        {/* =========================
            METHOD
        ========================= */}

        <section className="about-section">
          <h2>Method</h2>

          <div className="text-block">
            <p>
              With training in sensual tantric and body-to-body massage,
              alongside a background in counselling and emotional guidance, she
              understands the subtle language of energy, anticipation, touch,
              pacing, and surrender.
            </p>

            <p>
              Experiences are tailored carefully to the individual dynamic and
              are available across London, Bournemouth, Southampton and
              Portsmouth, with carefully selected private venues arranged
              according to the experience required.
            </p>

            <p>
              Her style is a balance of elegance and control. Every word
              deliberate. Every gesture intentional.
            </p>

            <p>
              Through atmosphere, behavioural understanding, structure, pacing,
              and emotional awareness, she guides individuals into heightened
              states of presence, surrender, and psychological immersion.
            </p>
          </div>
        </section>

        {/* =========================
            ARCHETYPES
        ========================= */}

        <section className="about-section dark">
          <h2>Archetypes</h2>

          <div className="grid">
            <div className="card">
              <h3>The Schoolmistress</h3>

              <p>Structured discipline shaped by convent education.</p>
            </div>

            <div className="card burgundy-card">
              <h3>The Ice Queen</h3>

              <p>Composed, selective, emotionally controlled presence.</p>
            </div>

            <div className="card">
              <h3>The Seductress</h3>

              <p>
                Controlled tension, denied gratification, restrained allure.
              </p>
            </div>

            <div className="card burgundy-card">
              <h3>Structured Care</h3>

              <p>
                Ritual-led guidance informed by emotional intelligence and
                training.
              </p>
            </div>
          </div>
        </section>

        {/* =========================
            PRESENCE
        ========================= */}

        <section className="about-presence">
          <h2>Presence</h2>

          <div className="table">
            <div className="row">
              <span>Origin</span>
              <span>English-born</span>
            </div>

            <div className="row">
              <span>Height</span>
              <span>5’8”</span>
            </div>

            <div className="row">
              <span>Size</span>
              <span>UK 10</span>
            </div>

            <div className="row">
              <span>Measurements</span>
              <span>32F</span>
            </div>

            <div className="row">
              <span>Appearance</span>
              <span>Black Hair · Green eyes</span>
            </div>

            <div className="row">
              <span>Energy</span>
              <span>Composed · Feminine · Controlled</span>
            </div>
          </div>
        </section>

        {/* =========================
            SIGNATURE
        ========================= */}

        <section className="signature">
          <p>
            “Some seek indulgence. Others seek the rare luxury of surrendering
            control completely.”
          </p>
        </section>
      </div>
    </>
  );
}

export default About;
