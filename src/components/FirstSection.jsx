import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';

import firstSectionIMG1 from '../assets/firstSectionIMG1.webp';
import firstSectionIMG2 from '../assets/firstSectionIMG2.webp';

import './firstSection.css';

function FirstSection() {
  const sectionRef = useRef(null);

  // The animation follows this section's position in the viewport,
  // on desktop, tablet and mobile alike.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Zoom in as the images enter, then gently ease back out as they leave.
  const targetScale = useTransform(
    scrollYProgress,
    [0, 0.45, 1],
    [1, 1.17, 1.04]
  );

  // Smooth sudden touch-scroll jumps without losing scroll responsiveness.
  const scale = useSpring(targetScale, {
    stiffness: 95,
    damping: 32,
    mass: 0.65,
    restDelta: 0.0001,
  });

  return (
    <section ref={sectionRef} className="first-section-container">
      {/* LEFT IMAGE */}
      <div className="first-image-wrapper first-image-left">
        <motion.img
          src={firstSectionIMG1}
          alt="Mistress Tabitha Thorne"
          className="first-side-image"
          style={{ scale }}
        />
      </div>

      {/* CENTER CONTENT */}
      <div className="first-middle-content">
        <span className="first-small-title">Exclusive Experiences</span>

        <h2 className="first-main-title">
          Every Session is uniquely crafted to create an atmosphere of
          intensity, elegance and unforgettable connection.
        </h2>

        <Link to="/about" className="first-shop-button">
          Enter My World
        </Link>
      </div>

      {/* RIGHT IMAGE */}
      <div className="first-image-wrapper first-image-right">
        <motion.img
          src={firstSectionIMG2}
          alt="Mistress Tabitha Thorne"
          className="first-side-image"
          style={{ scale }}
        />
      </div>
    </section>
  );
}

export default FirstSection;
