import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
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
          min-height: 65vh;
          padding: 135px 24px 80px;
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
        .tt-not-found__compass {
          display: block;
          width: 0.74em;
          height: 0.74em;
          flex: 0 0 auto;
          overflow: visible;
          color: #ae6677;
          transform: rotate(-18deg);
          animation: tt-404-search 3.2s 1.35s ease-in-out 1;
          transition: transform 0.55s cubic-bezier(.2,.8,.2,1);
        }
        .tt-not-found__code:hover .tt-not-found__compass {
          transform: rotate(38deg);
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
        @keyframes tt-404-search {
          0%, 100% { transform: rotate(-18deg); }
          30% { transform: rotate(105deg); }
          60% { transform: rotate(-65deg); }
          80% { transform: rotate(22deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .tt-not-found__digit,
          .tt-not-found__compass {
            animation: none;
            transition: none;
          }
          .tt-not-found__home,
          .tt-not-found__home span { transition: none; }
          .tt-not-found__code:hover .tt-not-found__compass { transform: rotate(-18deg); }
          .tt-not-found__home:hover span { transform: none; }
        }
      `}</style>
      <main className="tt-not-found">
        <div className="tt-not-found__content">
          <p className="tt-not-found__eyebrow">Error 404 · Page not found</p>
          <div className="tt-not-found__code" aria-hidden="true">
            <span className="tt-not-found__digit">4</span>
            <svg className="tt-not-found__compass" viewBox="0 0 100 100" fill="none" focusable="false">
              <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="50" cy="50" r="36" stroke="currentColor" strokeWidth="0.6" strokeDasharray="1 5" />
              <path d="M50 9v8M50 83v8M9 50h8M83 50h8" stroke="currentColor" strokeWidth="1.5" />
              <path d="M50 20 61 51 50 80 39 49Z" fill="#6f2538" stroke="currentColor" strokeWidth="1.1" />
              <path d="M50 20 61 51 50 50 39 49Z" fill="#e1bdc5" />
              <circle cx="50" cy="50" r="3" fill="#f1ece8" />
            </svg>
            <span className="tt-not-found__digit">4</span>
          </div>
          <h1>Wrong turn. Right website.</h1>
          <p className="tt-not-found__description">
            Even the best explorers lose their way sometimes. The page you were looking for has wandered off.
          </p>
          <Link to="/" className="tt-not-found__home">
            <span aria-hidden="true">←</span> Back to Home
          </Link>
        </div>
      </main>
    </>
  );
}

export function AppContent() {
  const location = useLocation();
  const isUnderagePage = location.pathname.replace(/\/+$/, '') === '/underage';
  const [ageVerified, setAgeVerified] = useState(false);

  useEffect(() => {
    try {
      setAgeVerified(sessionStorage.getItem('tabitha-age-verified') === 'true');
    } catch {
      setAgeVerified(false);
    }
  }, []);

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
      {!isUnderagePage && <Navbar />}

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
            path="/rates"
            element={
              <PageTransition>
                <Rates />
              </PageTransition>
            }
          />

          <Route
            path="/underage"
            element={
              <PageTransition>
                <Underage />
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

      {!isUnderagePage && <FourthSection />}
      {!isUnderagePage && <Footer />}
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
