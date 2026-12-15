import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link, matchPath, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import PageTransition from './components/PageTransition';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FourthSection from './components/FourthSection';

import Home from './components/Home';
import About from './components/About';
import Experiences from './components/Experiences';
import Protocol from './components/Protocol';
import Gallery from './components/Gallery';
import Guides from './components/Guides';
import Application from './components/Application';
import ApplicationSuccess from './components/ApplicationSuccess';
import Rates from './components/Rates';

import AgeWarning from './components/AgeWarning';
import Underage from './components/Underage';

function NotFound() {
  return (
    <>
      <title>Page Not Found | Tabitha Thorne</title>
      <meta name="robots" content="noindex, follow" />
      <style>{`
        .tt-not-found {
          min-height: 100vh;
          min-height: 100svh;
          padding: clamp(24px, 6vh, 60px) 24px;
          box-sizing: border-box;
          display: grid;
          place-items: center;
          text-align: center;
          color: #f1ece8;
          background: radial-gradient(ellipse at 50% 42%, #281219 0%, #0a0a0a 62%);
          overflow: hidden;
        }
        .tt-not-found__content { width: min(100%, 680px); }
        .tt-not-found__eyebrow {
          margin: 0 0 22px;
          font: 500 0.72rem/1.5 'Inter', sans-serif;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: #c29a9f;
        }
        .tt-not-found__code {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 0.035em;
          font: 500 clamp(5.2rem, 19vw, 11rem)/0.95 'Cinzel', serif;
          margin: 0 auto 30px;
          color: #f1ece8;
          letter-spacing: -0.035em;
        }
        .tt-not-found__digit {
          display: block;
          animation: tt-404-drift 1.8s 1.4s ease-in-out 2;
        }
        .tt-not-found__digit:last-child { animation-delay: 1.65s; }
        .tt-not-found__lock {
          display: block;
          width: 0.78em;
          height: 0.86em;
          flex: 0 0 auto;
          overflow: visible;
          color: #ae6677;
          filter: drop-shadow(0 0 14px rgba(145, 52, 77, 0.25));
          animation: tt-404-lock-settle 2.8s 1.35s ease-in-out 2;
        }
        .tt-not-found__shackle {
          transform-box: view-box;
          transform-origin: 70px 47px;
          animation: tt-404-lock-click 2.8s 1.35s ease-in-out 2;
          transition: transform 0.45s cubic-bezier(.2,.8,.2,1);
        }
        .tt-not-found__code:hover .tt-not-found__shackle {
          transform: translateY(-9px) rotate(12deg);
        }
        .tt-not-found__keyhole {
          animation: tt-404-keyhole 2.8s 1.35s ease-in-out 2;
        }
        .tt-not-found h1 {
          margin: 0 0 14px;
          font: 500 clamp(1.6rem, 4vw, 2.5rem)/1.25 'Cinzel', serif;
          color: #f1ece8;
        }
        .tt-not-found__description {
          margin: 0 auto 30px;
          max-width: 430px;
          color: #c0b5b4;
          font: 400 0.98rem/1.8 'Inter', sans-serif;
        }
        .tt-not-found__home {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 14px;
          padding: 15px 25px;
          border: 1px solid #976372;
          background: transparent;
          color: #f1ece8;
          text-decoration: none;
          text-transform: uppercase;
          font: 500 0.72rem/1.5 'Inter', sans-serif;
          letter-spacing: 0.15em;
          transition: background 0.3s ease, color 0.3s ease;
        }
        .tt-not-found__home:hover,
        .tt-not-found__home:focus-visible {
          background: #f1ece8;
          color: #281219;
        }
        .tt-not-found__home:focus-visible {
          outline: 2px solid #d6abb6;
          outline-offset: 4px;
        }
        .tt-not-found__home span {
          transition: transform 0.3s ease;
        }
        .tt-not-found__home:hover span { transform: translateX(-4px); }
        @keyframes tt-404-drift {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-7px); }
        }
        @keyframes tt-404-lock-click {
          0%, 12%, 100% { transform: translateY(0) rotate(0); }
          32%, 53% { transform: translateY(-10px) rotate(12deg); }
          67% { transform: translateY(0) rotate(0); }
        }
        @keyframes tt-404-lock-settle {
          0%, 58%, 82%, 100% { transform: rotate(0); }
          65% { transform: rotate(-4deg); }
          73% { transform: rotate(3deg); }
        }
        @keyframes tt-404-keyhole {
          0%, 35%, 100% { opacity: 0.8; }
          63%, 76% { opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .tt-not-found__digit,
          .tt-not-found__lock,
          .tt-not-found__shackle,
          .tt-not-found__keyhole {
            animation: none;
            transition: none;
          }
          .tt-not-found__home,
          .tt-not-found__home span { transition: none; }
          .tt-not-found__code:hover .tt-not-found__shackle { transform: none; }
          .tt-not-found__home:hover span { transform: none; }
        }
      `}</style>
      <main className="tt-not-found">
        <div className="tt-not-found__content">
          <p className="tt-not-found__eyebrow">Error 404 · Page not found</p>
          <div className="tt-not-found__code" aria-hidden="true">
            <span className="tt-not-found__digit">4</span>
            <svg className="tt-not-found__lock" viewBox="0 0 100 110" fill="none" focusable="false">
              <g className="tt-not-found__shackle">
                <path d="M30 48V31a20 20 0 0 1 40 0v17" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
                <path d="M28 34v-4a22 22 0 0 1 44 0" stroke="#e1bdc5" strokeWidth="1.2" strokeLinecap="round" />
              </g>
              <rect x="14" y="46" width="72" height="56" rx="8" fill="#39141f" stroke="#ae6677" strokeWidth="1.8" />
              <rect x="19" y="51" width="62" height="46" rx="5" stroke="#c89aa6" strokeOpacity="0.55" />
              <path d="M24 59h12m28 0h12M24 90h12m28 0h12" stroke="#ae6677" strokeWidth="1" strokeLinecap="round" />
              <path className="tt-not-found__keyhole" d="M50 63a7 7 0 0 0-3.5 13l-2.5 11h12l-2.5-11A7 7 0 0 0 50 63Z" fill="#e1bdc5" />
            </svg>
            <span className="tt-not-found__digit">4</span>
          </div>
          <h1>Wrong door, darling.</h1>
          <p className="tt-not-found__description">
            Not every door is yours to open. This page is missing, but Mistress Tabitha Thorne's world awaits back at the beginning.
          </p>
          <Link to="/" className="tt-not-found__home">
            <span aria-hidden="true">←</span> Return to Home
          </Link>
        </div>
      </main>
    </>
  );
}

// Match the existing React routes; unknown paths render the standalone 404.
const SITE_ROUTES = [
  '/', '/about', '/experiences', '/protocol', '/gallery',
  '/guides', '/application', '/rates',
];

export function AppContent() {
  const location = useLocation();
  const isUnderagePage = location.pathname.replace(/\/+$/, '') === '/underage';
  const showSiteChrome = !isUnderagePage && SITE_ROUTES.some((path) =>
    matchPath({ path, end: true }, location.pathname)
  );
  const [ageVerified, setAgeVerified] = useState(false);

  useEffect(() => {
    try {
      setAgeVerified(sessionStorage.getItem('tabitha-age-verified') === 'true');
    } catch {
      setAgeVerified(false);
    }
  }, []);

  // Render the restricted screen independently of page transitions and site chrome.
  // This also prevents the outgoing page from lingering during an age refusal.
  if (isUnderagePage) return <Underage />;

  return (
    <>
      {!isUnderagePage && !ageVerified && (
        <AgeWarning onVerified={() => setAgeVerified(true)} />
      )}

      <div
        aria-hidden={!isUnderagePage && !ageVerified}
        inert={!isUnderagePage && !ageVerified}
        style={!isUnderagePage && !ageVerified
          ? { visibility: 'hidden', pointerEvents: 'none' }
          : undefined}
      >
      {showSiteChrome && <Navbar />}

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageTransition>
                <Home />
              </PageTransition>
            }
          />

          <Route
            path="/about"
            element={
              <PageTransition>
                <About />
              </PageTransition>
            }
          />

          <Route
            path="/experiences"
            element={
              <PageTransition>
                <Experiences />
              </PageTransition>
            }
          />

          <Route
            path="/protocol"
            element={
              <PageTransition>
                <Protocol />
              </PageTransition>
            }
          />

          <Route
            path="/gallery"
            element={
              <PageTransition>
                <Gallery />
              </PageTransition>
            }
          />

          <Route
            path="/guides"
            element={
              <PageTransition>
                <Guides />
              </PageTransition>
            }
          />

          <Route
            path="/application"
            element={
              <PageTransition>
                <Application />
              </PageTransition>
            }
          />

          <Route
            path="/application-success"
            element={
              <PageTransition>
                <ApplicationSuccess />
              </PageTransition>
            }
          />

          <Route
            path="/rates"
            element={
              <PageTransition>
                <Rates />
              </PageTransition>
            }
          />

          <Route
            path="*"
            element={
              <PageTransition>
                <NotFound />
              </PageTransition>
            }
          />
        </Routes>
      </AnimatePresence>

      {showSiteChrome && <FourthSection />}
      {showSiteChrome && <Footer />}
      </div>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
